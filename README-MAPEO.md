# Geotierra — actualización del globo y MAPEO

## Funciones incorporadas
- Globo con textura Blue Marble de NASA a 5400 × 2700, geometría de mayor resolución, atmósfera y nubes.
- Exploración libre después de seleccionar un marcador: el enfoque de cámara se ejecuta una sola vez por selección, no en cada fotograma.
- Feed GeoJSON `all_week` de USGS, actualizado cada 60 segundos, con hasta 2500 eventos recientes. La cobertura depende de los eventos reportados por las redes que contribuyen al catálogo USGS; no equivale a garantizar la detección de absolutamente todos los sismos del planeta.
- Sección MAPEO con tres itinerarios didácticos y guías de la cátedra incluidas, además de carga de hasta tres PDF (4 MB combinados) para analizar ejercicios.

## Activar el asistente IA de MAPEO en Netlify
El diseño y el flujo están incluidos, pero el modelo de IA requiere una clave API propia. No se incluye ni se debe publicar una clave dentro del código del navegador.

1. Descomprimí el proyecto y subí la carpeta `project` a un repositorio privado de GitHub.
2. En Netlify elegí **Add new site → Import an existing project** y conectá ese repositorio. El archivo `netlify.toml` ya define `npm run build`, `dist` y la función.
3. En Netlify abrí **Site configuration → Environment variables**.
4. Agregá `OPENAI_API_KEY` con una clave API válida de OpenAI. La API se factura por separado de ChatGPT y no forma parte de un plan gratuito de Netlify.
5. Volvé a desplegar el sitio.

La función tiene un límite básico por IP (8 consultas cada 10 minutos por instancia) y envía la guía seleccionada y los PDF adjuntos a la API para generar una explicación. La API de OpenAI se cobra por separado y no es gratuita ni está incluida en ChatGPT Plus/Free. Los PDF temporales cargados se eliminan después de procesar la consulta. No agregues la clave API a archivos `.env` que se suban al repositorio ni al frontend.

## Fuentes
- Textura terrestre: NASA Blue Marble: Next Generation, mosaico global de enero, 5400 × 2700 px. https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/
- Sismicidad reciente: USGS GeoJSON Summary Feeds, feed `all_week.geojson`. https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php
- Guías académicas: PDFs incluidos en `public/data/` y sus transcripciones de consulta en `public/data/guides/`.
