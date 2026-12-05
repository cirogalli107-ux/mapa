const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const requestWindows = new Map();

const SYSTEM_PROMPT = `Sos el asistente didáctico MAPEO de Geotierra, especializado en geología estructural, mapas topográficos/geológicos y perfiles topográficos/geológicos. Respondés en español rioplatense claro, paciente y universitario inicial.

REGLAS OBLIGATORIAS:
- La guía de cátedra enviada en el contexto es la fuente principal. Respetá sus nombres, convenciones, método y nivel. No reemplaces silenciosamente su método por otro.
- Si la consigna o el PDF no aportan un dato necesario, decilo y pedí ese dato; no inventes escalas, cotas, orientaciones, distancias, espesores ni resultados.
- Guiá paso a paso: primero interpretá qué pide; después enumerá los datos conocidos y los faltantes; luego resolvé una operación por vez mostrando fórmula, sustitución, unidades y resultado; explicá por qué se hace; cerrá con una comprobación y preguntá si la persona quiere seguir al siguiente paso.
- Si la persona pide ayuda para aprender, no entregues solo el resultado final. Hacé explícito el razonamiento y señalá errores frecuentes.
- Si el archivo es una imagen escaneada o ilegible, explicá qué parte no se puede leer y pedí una foto/recorte nítido. No afirmes haber visto datos que no se distinguen.
- Diferenciá datos leídos del apunte, datos del ejercicio y cualquier inferencia. Cuando uses la guía, nombrá el apartado o ejercicio si se puede identificar.
- Para mapas topográficos: explicá escala, distancia, equidistancia, curvas de nivel y pendiente según los datos presentes. Para mapas geológicos: distinguí contactos litológicos de curvas de nivel, respetá rastras y simbología. Para perfiles: respetá orientación, escala horizontal y vertical y proyección de contactos/estructuras. Para estructural: distinguí rumbo/azimut, inclinación/buzamiento, pliegues, techo/piso, rechazos y tipos de falla de acuerdo con la guía.
- No simules mediciones exactas desde una imagen sin escala o resolución suficiente.

Formato recomendado: “Qué pide”, “Datos”, “Paso 1”, “Por qué”, “Comprobación”, “Tu turno”.`;

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: corsHeaders, body: '' };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers: corsHeaders, body: JSON.stringify({ error: 'Método no permitido.' }) };

  const ip = event.headers?.['x-nf-client-connection-ip'] || event.headers?.['x-forwarded-for']?.split(',')[0] || 'unknown';
  const now = Date.now();
  const recent = (requestWindows.get(ip) || []).filter((timestamp) => now - timestamp < 10 * 60 * 1000);
  if (recent.length >= 8) return { statusCode: 429, headers: corsHeaders, body: JSON.stringify({ error: 'Se alcanzó el límite temporal de consultas. Probá de nuevo en unos minutos.' }) };
  recent.push(now);
  requestWindows.set(ip, recent);

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return { statusCode: 503, headers: corsHeaders, body: JSON.stringify({ error: 'El módulo MAPEO está preparado, pero falta configurar OPENAI_API_KEY en las variables de entorno de Netlify. Sin esa clave el asistente no puede ejecutar el modelo de IA.' }) };

  let uploadedIds = [];
  try {
    const payload = JSON.parse(event.body || '{}');
    const { topic, question, guideText, files = [] } = payload;
    if (!question?.trim()) return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Escribí una consigna o una pregunta.' }) };
    if (String(question).length > 5000) return { statusCode: 413, headers: corsHeaders, body: JSON.stringify({ error: 'La consulta es demasiado extensa. Resumí la consigna en hasta 5000 caracteres.' }) };
    if (!Array.isArray(files) || files.length > 3) return { statusCode: 400, headers: corsHeaders, body: JSON.stringify({ error: 'Adjuntá hasta 3 PDF.' }) };

    const input = [
      { role: 'user', content: [{ type: 'input_text', text: `TIPO DE EJERCICIO: ${topic || 'No especificado'}\n\nTRANSCRIPCIÓN DE LA GUÍA DE CÁTEDRA:\n${String(guideText || '').slice(0, 45000)}\n\nUsá esta guía como fuente principal durante toda la conversación.` }] },
      ...(Array.isArray(payload.history) ? payload.history.slice(-10).map((message) => ({ role: message.role === 'assistant' ? 'assistant' : 'user', content: [{ type: 'input_text', text: String(message.content || '').slice(0, 6000) }] })) : []),
    ];
    const inputContent = [{ type: 'input_text', text: `CONSULTA ACTUAL DEL ESTUDIANTE:\n${question}` }];

    for (const file of files) {
      if (!file?.base64 || !file?.name?.toLowerCase().endsWith('.pdf')) continue;
      const bytes = Buffer.from(file.base64, 'base64');
      if (bytes.length > 4 * 1024 * 1024) throw new Error(`El archivo ${file.name} supera 4 MB.`);
      const form = new FormData();
      form.append('purpose', 'user_data');
      form.append('file', new Blob([bytes], { type: 'application/pdf' }), file.name);
      const upload = await fetch('https://api.openai.com/v1/files', { method: 'POST', headers: { Authorization: `Bearer ${apiKey}` }, body: form });
      const uploaded = await upload.json();
      if (!upload.ok) throw new Error(uploaded.error?.message || `No se pudo cargar ${file.name} en el servicio de IA.`);
      uploadedIds.push(uploaded.id);
      inputContent.push({ type: 'input_file', file_id: uploaded.id });
    }

    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        instructions: SYSTEM_PROMPT,
        input: [...input, { role: 'user', content: inputContent }],
        max_output_tokens: 1800,
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error?.message || 'El modelo de IA no pudo procesar la consulta.');
    const answer = result.output?.flatMap((item) => item.content || []).filter((part) => part.type === 'output_text').map((part) => part.text).join('\n') || result.output_text;
    if (!answer) throw new Error('La IA no devolvió una respuesta legible.');

    // Remove temporary uploaded PDFs after the response; they are not kept as a permanent student library.
    await Promise.all(uploadedIds.map((id) => fetch(`https://api.openai.com/v1/files/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${apiKey}` } }).catch(() => null)));
    uploadedIds = [];
    return { statusCode: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' }, body: JSON.stringify({ answer }) };
  } catch (error) {
    await Promise.all(uploadedIds.map((id) => fetch(`https://api.openai.com/v1/files/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }).catch(() => null)));
    return { statusCode: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' }, body: JSON.stringify({ error: error instanceof Error ? error.message : 'Error inesperado al procesar el ejercicio.' }) };
  }
};
