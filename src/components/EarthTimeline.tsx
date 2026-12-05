import { useState } from 'react';
import { Layers, Bone, Clock, Globe2, ArrowRight } from 'lucide-react';

type Era = {
  id: string;
  name: string;
  period: string;
  age: string;
  description: string;
  fossil: string;
  event: string;
  accent: string;
  accentRgb: string;
  index: string;
};

const ERAS: Era[] = [
  { id: 'precambrico', name: 'Precámbrico', period: 'Hadeico — Proterozoico', age: '4.600 — 541 Ma', description: 'La Tierra se forma. Océanos, atmósfera primitiva y los primeros indicios de vida aparecen en un planeta volcánico.', fossil: 'Estromatolitos', event: 'La vida unicelular comienza a transformar la atmósfera.', accent: '#10b981', accentRgb: '16, 185, 129', index: '01' },
  { id: 'paleozoico', name: 'Paleozoico', period: 'Cámbrico — Pérmico', age: '541 — 252 Ma', description: 'La vida conquista la tierra firme: peces, anfibios, reptiles y los primeros bosques transforman el planeta.', fossil: 'Trilobites', event: 'La explosión cámbrica diversifica la vida animal en los mares.', accent: '#34d399', accentRgb: '52, 211, 153', index: '02' },
  { id: 'mesozoico', name: 'Mesozoico', period: 'Triásico — Cretácico', age: '252 — 66 Ma', description: 'Pangea se fragmenta y los dinosaurios dominan cada nicho ecológico durante millones de años.', fossil: 'Ammonites', event: 'Los dinosaurios dominan la Tierra durante 186 millones de años.', accent: '#00ff66', accentRgb: '0, 255, 102', index: '03' },
  { id: 'cenozoico', name: 'Cenozoico', period: 'Paleógeno — Neógeno', age: '66 — 2.6 Ma', description: 'Los mamíferos se diversifican y los continentes alcanzan posiciones cercanas a las actuales.', fossil: 'Mamuts', event: 'Aparecen los homínidos y evolucionan los grandes mamíferos.', accent: '#22c55e', accentRgb: '34, 197, 94', index: '04' },
  { id: 'cuaternario', name: 'Cuaternario', period: 'Pleistoceno — Holoceno', age: '2.6 Ma — Actualidad', description: 'Glaciaciones, evolución humana y transformación acelerada del planeta definen la era que habitamos.', fossil: 'Homo sapiens', event: 'La humanidad se convierte en una fuerza geológica visible.', accent: '#4ade80', accentRgb: '74, 222, 128', index: '05' },
];

export default function EarthTimeline() {
  const [index, setIndex] = useState(0);
  const era = ERAS[index];

  return (
    <section id="linea-de-tiempo" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 topo-bg opacity-15" />
      <div className="absolute inset-0 transition-all duration-700" style={{ background: `radial-gradient(ellipse 70% 65% at 50% 30%, rgba(${era.accentRgb}, 0.09), transparent 70%)` }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/20 text-emerald-300 text-xs font-medium tracking-wider uppercase mb-6">
            <Layers className="w-3.5 h-3.5" /> Estratigrafía interactiva
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Línea de <span className="gradient-emerald-text italic">Tiempo</span> Terrestre
          </h2>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Deslizá por 4.600 millones de años y observá cómo cada era cambia el planeta.
          </p>
        </div>

        {/* Era selector tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {ERAS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setIndex(i)}
              className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-300 ${i === index ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
              style={{
                borderColor: i === index ? `rgba(${item.accentRgb}, 0.5)` : 'rgba(255,255,255,0.06)',
                background: i === index ? `rgba(${item.accentRgb}, 0.12)` : 'rgba(11,15,12,0.4)',
                boxShadow: i === index ? `0 0 20px rgba(${item.accentRgb}, 0.15)` : 'none',
              }}
            >
              <span className="font-mono text-[10px] mr-1.5 opacity-60">{item.index}</span>
              {item.name}
            </button>
          ))}
        </div>

        {/* Main display card */}
        <div
          className="rounded-3xl border p-6 md:p-10 transition-all duration-500 overflow-hidden"
          style={{
            borderColor: `rgba(${era.accentRgb}, 0.3)`,
            background: `linear-gradient(135deg, rgba(${era.accentRgb}, 0.08), rgba(5, 8, 6, 0.85))`,
            boxShadow: `0 0 50px rgba(${era.accentRgb}, 0.1)`,
          }}
        >
          <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-start">
            {/* Left: era name + age */}
            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gray-500">{era.period}</p>
                <h3
                  className="font-serif text-4xl md:text-5xl font-bold mt-2 transition-all duration-500"
                  style={{ color: era.accent, textShadow: `0 0 30px rgba(${era.accentRgb}, 0.3)` }}
                >
                  {era.name}
                </h3>
              </div>

              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                  color: era.accent,
                  background: `rgba(${era.accentRgb}, 0.1)`,
                  border: `1px solid rgba(${era.accentRgb}, 0.3)`,
                }}
              >
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">{era.age}</span>
              </div>

              <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                {era.description}
              </p>

              <button
                onClick={() => setIndex((index + 1) % ERAS.length)}
                className="group inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                style={{ color: era.accent }}
              >
                Explorar siguiente era
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Right: event + fossil */}
            <div className="space-y-4">
              <div
                className="p-5 rounded-2xl border transition-all duration-500"
                style={{
                  background: `rgba(${era.accentRgb}, 0.06)`,
                  borderColor: `rgba(${era.accentRgb}, 0.2)`,
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Globe2 className="w-5 h-5" style={{ color: era.accent }} />
                  <span className="text-xs uppercase tracking-wider text-gray-500">Evento clave</span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{era.event}</p>
              </div>

              <div
                className="p-5 rounded-2xl border transition-all duration-500"
                style={{
                  background: `rgba(${era.accentRgb}, 0.06)`,
                  borderColor: `rgba(${era.accentRgb}, 0.2)`,
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Bone className="w-5 h-5" style={{ color: era.accent }} />
                  <span className="text-xs uppercase tracking-wider text-gray-500">Fósil guía</span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{era.fossil}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="mt-8 max-w-3xl mx-auto">
          <input
            type="range"
            min={0}
            max={ERAS.length - 1}
            value={index}
            step={1}
            onChange={(e) => setIndex(Number(e.target.value))}
            className="geo-slider"
            aria-label="Era geológica"
            style={{
              background: `linear-gradient(90deg, ${ERAS.map((e) => e.accent).join(', ')})`,
            }}
          />
          <div className="flex justify-between mt-3">
            {ERAS.map((item, i) => (
              <span
                key={item.id}
                className="text-[10px] font-mono transition-colors"
                style={{ color: i === index ? item.accent : '#4b5563' }}
              >
                {item.index}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
