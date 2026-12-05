import { useState } from 'react';
import { Droplets, ShieldAlert, Mountain, Leaf, Waves, Atom, TrendingUp, ArrowRight } from 'lucide-react';

type Card = { icon: typeof Droplets; title: string; description: string; accent: string; iconBg: string };
type FieldInfo = { title: string; description: string };

const CARDS: Card[] = [
  { icon: Atom, title: 'Transición Energética', description: 'La geología es clave para la energía limpia: geotermia, litio para baterías, y almacenamiento de hidrógeno en formaciones geológicas.', accent: 'border-emerald-500/30', iconBg: 'from-emerald-500 to-green-700' },
  { icon: Droplets, title: 'Gestión del Agua', description: 'Los hidrogeólogos garantizan el acceso a agua potable, estudiando acuíferos y protegiendo este recurso vital.', accent: 'border-cyan-500/25', iconBg: 'from-cyan-400 to-blue-600' },
  { icon: ShieldAlert, title: 'Mitigación de Desastres', description: 'Predicción de volcanes, tsunamis y deslizamientos de tierra para salvar vidas.', accent: 'border-amber-500/25', iconBg: 'from-amber-400 to-orange-600' },
  { icon: Leaf, title: 'Minería Sostenible', description: 'Extracción responsable de recursos con remediación ambiental y economía circular.', accent: 'border-green-500/25', iconBg: 'from-green-400 to-emerald-600' },
  { icon: Waves, title: 'Cambio Climático', description: 'Estudio de sedimentos y hielos para reconstruir climas del pasado y modelar el futuro del planeta.', accent: 'border-teal-500/25', iconBg: 'from-teal-400 to-cyan-600' },
  { icon: Mountain, title: 'Geología Planetaria', description: 'Exploración de la Luna, Marte y asteroides para entender cómo se forman los mundos y preparar futuras misiones.', accent: 'border-lime-500/25', iconBg: 'from-lime-400 to-green-600' },
];

const FIELD_INFO: FieldInfo[] = [
  { title: 'Geología Estructural', description: 'Estudia la deformación de las rocas, las fallas y los pliegues que construyen la corteza.' },
  { title: 'Sedimentología', description: 'Analiza cómo se transportan, depositan y transforman los sedimentos.' },
  { title: 'Paleontología', description: 'Investiga fósiles para reconstruir la vida y los ambientes del pasado.' },
  { title: 'Geofísica', description: 'Utiliza ondas, campos y mediciones para observar el interior de la Tierra.' },
  { title: 'Geoquímica', description: 'Estudia la composición química de minerales, rocas, aguas y suelos.' },
  { title: 'Petrología', description: 'Investiga el origen, la composición y la evolución de las rocas.' },
  { title: 'Geomorfología', description: 'Explica cómo se forman y cambian los relieves y paisajes terrestres.' },
  { title: 'Geología del Petróleo', description: 'Analiza cuencas y rocas para comprender la generación y acumulación de hidrocarburos.' },
  { title: 'Riesgos Geológicos', description: 'Evalúa terremotos, volcanes, deslizamientos y otros peligros naturales.' },
  { title: 'Geotecnia', description: 'Estudia el comportamiento del terreno para construir obras seguras.' },
  { title: 'Astrogeología', description: 'Compara rocas y procesos geológicos de la Tierra con los de otros cuerpos celestes.' },
  { title: 'Cristalografía', description: 'Describe la estructura interna y la forma en que se ordenan los cristales.' },
];

export default function CareerMotivation() {
  const [selectedField, setSelectedField] = useState<FieldInfo | null>(null);

  return (
    <section id="salidas-laborales" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 topo-bg opacity-15" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-500/3 blur-3xl rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/20 text-emerald-300 text-xs font-medium tracking-wider uppercase mb-6">
            <TrendingUp className="w-3.5 h-3.5" /> Por qué la Geología importa hoy
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Salidas <span className="gradient-emerald-text italic">Laborales</span>
          </h2>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            La geología no es solo rocas: es la ciencia que sostiene el futuro de la humanidad. Estas son las áreas donde tu conocimiento puede cambiar el mundo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CARDS.map((card, i) => (
            <div
              key={i}
              className={`group relative rounded-2xl border ${card.accent} bg-carbon-400/60 p-6 md:p-7 transition-all duration-300 hover:scale-[1.02] hover:box-glow overflow-hidden flex flex-col h-full`}
            >
              <div className="absolute inset-0 topo-bg opacity-10 group-hover:opacity-20 transition-opacity" />
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/5 blur-2xl rounded-full group-hover:bg-emerald-500/10 transition-all" />
              <div className="relative z-10 flex flex-col h-full">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.iconBg} flex items-center justify-center mb-4 flex-shrink-0`}>
                  <card.icon className="w-6 h-6 text-carbon-900" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-white mb-2">{card.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed flex-1">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="font-serif text-2xl text-white text-center mb-3">Otros campos profesionales</h3>
          <p className="text-center text-sm text-gray-500 mb-8">Toca un campo para conocerlo brevemente.</p>
          <div className="flex flex-wrap justify-center gap-3">
            {FIELD_INFO.map((field) => (
              <button
                key={field.title}
                onClick={() => setSelectedField(selectedField?.title === field.title ? null : field)}
                className={`px-5 py-2.5 rounded-full text-sm border transition-all ${selectedField?.title === field.title ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200 box-glow' : 'border-emerald-500/15 bg-carbon-400/40 text-gray-400 hover:text-emerald-200 hover:border-emerald-500/40'}`}
              >
                {field.title}
              </button>
            ))}
          </div>
          {selectedField && (
            <div className="mt-6 max-w-2xl mx-auto p-5 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 text-center animate-fade-in" role="status">
              <h4 className="font-serif text-xl text-emerald-200">{selectedField.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">{selectedField.description}</p>
            </div>
          )}
        </div>

        <div className="mt-16 relative rounded-3xl border border-emerald-500/25 bg-gradient-to-r from-carbon-300/80 to-carbon-400/80 p-8 md:p-12 text-center overflow-hidden box-glow">
          <div className="absolute inset-0 topo-bg opacity-20" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-40 bg-emerald-500/10 blur-3xl rounded-full" />
          <div className="relative z-10">
            <Mountain className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
            <h3 className="font-serif text-3xl md:text-4xl text-white">
              Tu aventura geológica <span className="gradient-emerald-text italic">comienza aquí</span>
            </h3>
            <p className="mt-4 text-gray-400 max-w-xl mx-auto">
              La Tierra tiene 4,5 mil millones de años de historias por contar. ¿Estás listo para aprender a leerlas?
            </p>
            <button
              onClick={() => document.getElementById('minerales')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 group px-8 py-4 rounded-full gradient-emerald text-carbon-900 font-bold transition-all hover:scale-105 box-glow-strong inline-flex items-center gap-2"
            >
              Explora desde el inicio <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
