import { useMemo, useState } from 'react';
import { BookOpen, FileText, UploadCloud, Send, Loader2, GraduationCap, Map, Mountain, Compass, Download, Bot, User, AlertCircle, CheckCircle2 } from 'lucide-react';

type Topic = 'estructural' | 'mapa' | 'perfil';
type Message = { role: 'user' | 'assistant'; content: string };
type UploadedPdf = { name: string; base64: string; size: number };

const TOPICS: { id: Topic; title: string; subtitle: string; icon: typeof Compass; guide: string; pdf: string }[] = [
  { id: 'estructural', title: 'Geología estructural', subtitle: 'Pliegues, fallas, diaclasas, rumbo, azimut y buzamiento', icon: Compass, guide: '/data/guides/geologia-estructural.txt', pdf: '/data/guia-geologia-estructural.pdf' },
  { id: 'mapa', title: 'Mapa topográfico y geológico', subtitle: 'Escalas, curvas de nivel, pendientes, contactos y simbología', icon: Map, guide: '/data/guides/mapa-geologico.txt', pdf: '/data/guia-mapa-geologico.pdf' },
  { id: 'perfil', title: 'Perfil topográfico y geológico', subtitle: 'Trazado del perfil, escalas, estructuras y columna estratigráfica', icon: Mountain, guide: '/data/guides/perfil-geologico.txt', pdf: '/data/guia-perfil-geologico.pdf' },
];

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      resolve(result.substring(result.indexOf(',') + 1));
    };
    reader.onerror = () => reject(new Error(`No se pudo leer ${file.name}`));
    reader.readAsDataURL(file);
  });
}

export default function Mapeo() {
  const [topic, setTopic] = useState<Topic>('estructural');
  const [question, setQuestion] = useState('');
  const [files, setFiles] = useState<UploadedPdf[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const selected = useMemo(() => TOPICS.find((item) => item.id === topic)!, [topic]);
  const SelectedIcon = selected.icon;

  const addFiles = async (list: FileList | null) => {
    if (!list) return;
    setNotice('');
    const pdfs = Array.from(list).filter((file) => file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'));
    if (pdfs.length !== list.length) setNotice('Solo se admiten archivos PDF.');
    const combined = [...files, ...pdfs.map((file) => ({ file, base64: '' }))];
    if (combined.length > 3) { setNotice('Podés adjuntar hasta 3 PDF por consulta.'); return; }
    const totalBytes = combined.reduce((sum, item) => sum + ('file' in item ? item.file.size : item.size), 0);
    if (totalBytes > 4 * 1024 * 1024) { setNotice('El total de los PDF no puede superar 4 MB por consulta.'); return; }
    try {
      const ready = await Promise.all(pdfs.map(async (file) => ({ name: file.name, size: file.size, base64: await toBase64(file) })));
      setFiles((previous) => [...previous, ...ready].slice(0, 3));
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Error al leer el PDF.'); }
  };

  const ask = async (preset?: string) => {
    const prompt = (preset ?? question).trim();
    if (!prompt || busy) return;
    setBusy(true);
    setNotice('');
    setMessages((previous) => [...previous, { role: 'user', content: prompt }]);
    setQuestion('');
    try {
      const guideResponse = await fetch(selected.guide);
      if (!guideResponse.ok) throw new Error('No se pudo cargar el apunte de la cátedra.');
      const guideText = (await guideResponse.text()).slice(0, 42000);
      const response = await fetch('/.netlify/functions/mapeo-assistant', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: selected.title, question: prompt, guideText, files, history: messages.slice(-10) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'No se pudo obtener una respuesta.');
      setMessages((previous) => [...previous, { role: 'assistant', content: data.answer }]);
      setFiles([]);
    } catch (error) {
      setMessages((previous) => previous.slice(0, -1));
      setQuestion(prompt);
      setNotice(error instanceof Error ? error.message : 'Error de conexión.');
    } finally { setBusy(false); }
  };

  return (
    <section id="mapeo" className="relative py-28 px-6 overflow-hidden bg-[#070b0a]">
      <div className="absolute inset-0 pointer-events-none opacity-30" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(16,185,129,.18), transparent 58%)' }} />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 text-emerald-300 text-xs tracking-[.2em] uppercase mb-5"><GraduationCap className="w-4 h-4" /> Aula práctica de geología</div>
          <h2 className="font-serif text-5xl md:text-6xl text-white mb-5">MAP<span className="text-emerald-400">EO</span></h2>
          <p className="text-gray-400 text-lg leading-relaxed">Un asistente de estudio para resolver ejercicios de geología estructural, mapas y perfiles. Trabajá con tus apuntes y aprendé cada procedimiento paso a paso.</p>
        </div>

        <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-6 items-start">
          <aside className="space-y-5">
            <div className="rounded-3xl border border-emerald-500/15 bg-white/[.03] p-5">
              <h3 className="text-white font-semibold mb-1">¿Qué querés resolver?</h3>
              <p className="text-gray-500 text-sm mb-4">Elegí el tipo de ejercicio para orientar la explicación.</p>
              <div className="space-y-2">
                {TOPICS.map((item) => {
                  const Icon = item.icon;
                  const active = topic === item.id;
                  return <button key={item.id} onClick={() => setTopic(item.id)} className={`w-full flex items-start gap-3 p-4 rounded-2xl text-left border transition-all ${active ? 'border-emerald-400/50 bg-emerald-400/10' : 'border-white/5 bg-black/20 hover:border-white/15'}`}>
                    <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${active ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/5 text-gray-500'}`}><Icon className="w-5 h-5" /></span>
                    <span className="min-w-0"><span className={`block font-medium ${active ? 'text-emerald-200' : 'text-gray-200'}`}>{item.title}</span><span className="block text-xs text-gray-500 mt-1 leading-relaxed">{item.subtitle}</span></span>
                    {active && <CheckCircle2 className="w-4 h-4 text-emerald-300 ml-auto shrink-0" />}
                  </button>;
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[.025] p-5">
              <div className="flex items-center gap-2 text-white font-semibold mb-2"><BookOpen className="w-4 h-4 text-emerald-300" /> Material de la cátedra incluido</div>
              <p className="text-xs text-gray-500 mb-4">El asistente consulta el texto de estas guías para respetar la terminología y el método de los apuntes.</p>
              <div className="space-y-2">
                {TOPICS.map((item) => <a key={item.id} href={item.pdf} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 p-3 rounded-xl bg-black/25 hover:bg-white/5 text-sm text-gray-300"><span className="flex items-center gap-2"><FileText className="w-4 h-4 text-emerald-400" />{item.title}</span><Download className="w-4 h-4 text-gray-500" /></a>)}
                <a href="/data/guia-medicion-de-planos.pdf" target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 p-3 rounded-xl bg-black/25 hover:bg-white/5 text-sm text-gray-300"><span className="flex items-center gap-2"><FileText className="w-4 h-4 text-emerald-400" />Medición de planos y brújula</span><Download className="w-4 h-4 text-gray-500" /></a>
              </div>
            </div>
          </aside>

          <div className="rounded-3xl border border-emerald-500/20 bg-[#0b1110] overflow-hidden min-h-[700px] flex flex-col shadow-2xl shadow-black/30">
            <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center text-emerald-300"><Bot className="w-5 h-5" /></div><div><h3 className="text-white font-semibold">Asistente MAPEO</h3><p className="text-xs text-gray-500">Resuelve con vos, no por vos</p></div></div>
              <button onClick={() => setMessages([])} className="text-xs text-gray-500 hover:text-white">Nueva consulta</button>
            </div>

            <div className="flex-1 p-5 space-y-4 overflow-y-auto min-h-[360px] max-h-[580px]">
              {messages.length === 0 && <div className="max-w-lg mx-auto text-center py-10">
                <div className="w-16 h-16 rounded-2xl bg-emerald-400/10 text-emerald-300 mx-auto flex items-center justify-center mb-5"><SelectedIcon className="w-7 h-7" /></div>
                <h4 className="text-white text-xl font-serif mb-2">Empecemos con tu ejercicio</h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-6">Contame qué te pide la consigna. Podés adjuntar una foto convertida a PDF, la guía o el archivo del práctico. Te voy a guiar con pasos cortos y comprobar cada resultado.</p>
                <div className="grid sm:grid-cols-2 gap-2 text-left">
                  {(topic === 'estructural' ? ['¿Cómo identifico el tipo de falla?', 'Ayudame a calcular rumbo y buzamiento.'] : topic === 'mapa' ? ['¿Cómo calculo la escala numérica?', '¿Cómo reconozco curvas de nivel y contactos?'] : ['¿Cómo empiezo a construir el perfil?', '¿Cómo proyecto los contactos al perfil?']).map((example) => <button key={example} onClick={() => void ask(example)} className="p-3 rounded-xl border border-white/10 hover:border-emerald-400/30 text-xs text-gray-400 hover:text-emerald-200 text-left">{example}</button>)}
                </div>
              </div>}
              {messages.map((message, index) => <div key={index} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {message.role === 'assistant' && <div className="w-8 h-8 rounded-lg bg-emerald-400/10 text-emerald-300 flex items-center justify-center shrink-0"><Bot className="w-4 h-4" /></div>}
                <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${message.role === 'user' ? 'bg-emerald-500/15 border border-emerald-400/20 text-emerald-50' : 'bg-white/[.045] border border-white/5 text-gray-200'}`}>{message.content}</div>
                {message.role === 'user' && <div className="w-8 h-8 rounded-lg bg-white/5 text-gray-400 flex items-center justify-center shrink-0"><User className="w-4 h-4" /></div>}
              </div>)}
              {busy && <div className="flex items-center gap-3 text-sm text-emerald-200"><Loader2 className="w-4 h-4 animate-spin" />Estoy revisando la guía y preparando el siguiente paso…</div>}
            </div>

            <div className="p-5 border-t border-white/5 space-y-3">
              <label className="flex items-center justify-center gap-2 w-full p-3 rounded-xl border border-dashed border-emerald-400/25 bg-emerald-400/[.035] text-xs text-emerald-200 hover:bg-emerald-400/[.07] cursor-pointer"><UploadCloud className="w-4 h-4" />Adjuntar PDF del ejercicio (hasta 3 archivos, 4 MB en total)<input type="file" accept="application/pdf,.pdf" multiple className="hidden" onChange={(event) => { void addFiles(event.target.files); event.currentTarget.value = ''; }} /></label>
              {files.length > 0 && <div className="flex flex-wrap gap-2">{files.map((file, index) => <span key={`${file.name}-${index}`} className="text-[11px] text-gray-300 bg-white/5 rounded-lg px-2 py-1 flex items-center gap-2"><FileText className="w-3 h-3 text-emerald-300" />{file.name}<button onClick={() => setFiles((previous) => previous.filter((_, i) => i !== index))} className="text-gray-500 hover:text-red-300">×</button></span>)}</div>}
              {notice && <div className="flex gap-2 items-start text-xs text-amber-200 bg-amber-400/5 border border-amber-400/15 rounded-xl p-3"><AlertCircle className="w-4 h-4 shrink-0" />{notice}</div>}
              <div className="flex items-end gap-2"><textarea value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void ask(); } }} rows={3} placeholder="Escribí la consigna o contame en qué paso te trabaste…" className="flex-1 resize-none rounded-2xl bg-black/40 border border-white/10 focus:border-emerald-400/40 outline-none p-4 text-sm text-white placeholder:text-gray-600" /><button disabled={!question.trim() || busy} onClick={() => void ask()} className="w-12 h-12 rounded-xl bg-emerald-400 text-[#06100b] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-emerald-300 transition-colors" aria-label="Enviar consulta">{busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}</button></div>
              <p className="text-[10px] text-gray-600 text-center">Las respuestas se basan primero en las guías incluidas. Verificá medidas, escalas y resultados con tu material original.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
