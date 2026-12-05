import { useState } from 'react';
import { Mountain, Flame, Layers3, Waves, ChevronDown } from 'lucide-react';

type RockType = {
  id: string;
  name: string;
  eyebrow: string;
  icon: typeof Mountain;
  accent: string;
  image: string;
  description: string;
  details: string[];
};

const ROCK_TYPES: RockType[] = [
  {
    id: 'igneas', name: 'Rocas ígneas', eyebrow: 'Nacen del fuego', icon: Flame, accent: '#f59e0b',
    image: 'https://images.pexels.com/photos/7718565/pexels-photo-7718565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Se forman cuando el magma o la lava se enfrían y solidifican. Son el registro directo de la energía interna de la Tierra.',
    details: ['Plutónicas: se enfrían lentamente en el interior, formando cristales grandes; el granito es un ejemplo.', 'Volcánicas: se enfrían rápidamente en la superficie, con cristales pequeños o textura vítrea; el basalto y la obsidiana son ejemplos.'],
  },
  {
    id: 'metamorficas', name: 'Rocas metamórficas', eyebrow: 'La roca se transforma', icon: Mountain, accent: '#c084fc',
    image: 'https://images.pexels.com/photos/39009030/pexels-photo-39009030.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Se originan cuando una roca preexistente cambia por presión, temperatura y fluidos, sin llegar a fundirse por completo.',
    details: ['El metamorfismo reorganiza los minerales y la textura de la roca.', 'El mármol proviene de calizas transformadas y el gneis puede formarse a partir de rocas ígneas o sedimentarias.'],
  },
  {
    id: 'sedimentarias', name: 'Rocas sedimentarias', eyebrow: 'Historias en capas', icon: Layers3, accent: '#38bdf8',
    image: 'https://images.pexels.com/photos/18346574/pexels-photo-18346574.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    description: 'Se forman por acumulación, compactación y cementación de sedimentos, y conservan señales de ambientes y vidas pasadas.',
    details: ['Piroclásticas: se consolidan con fragmentos expulsados por volcanes, como cenizas y lapilli.', 'Epiclásticas: reúnen fragmentos erosionados y transportados por agua, viento o hielo.', 'Carbonáticas: se componen principalmente de carbonatos, como la caliza y la dolomía, y pueden originarse en mares poco profundos.'],
  },
];

export default function RockTypes() {
  const [activeId, setActiveId] = useState('igneas');
  const active = ROCK_TYPES.find((rock) => rock.id === activeId) ?? ROCK_TYPES[0];

  return (
    <section id="tipos-de-rocas" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/20 text-emerald-300 text-xs font-medium tracking-wider uppercase mb-6"><Mountain className="w-3.5 h-3.5" /> Atlas geológico</div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white">Tres formas de <span className="gradient-emerald-text italic">contar la Tierra</span></h2>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-base md:text-lg">Conoce cómo nacen, se transforman y se conservan las rocas que forman nuestro planeta.</p>
        </div>
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-6 lg:gap-10 items-stretch">
          <div className="space-y-3">
            {ROCK_TYPES.map((rock) => {
              const Icon = rock.icon;
              const isActive = rock.id === active.id;
              return <button key={rock.id} onClick={() => setActiveId(rock.id)} className={`w-full text-left rounded-2xl border p-5 transition-all duration-300 ${isActive ? 'bg-emerald-500/10 border-emerald-400/50 box-glow' : 'bg-carbon-400/60 border-emerald-500/10 hover:border-emerald-500/30'}`}><div className="flex items-center gap-4"><div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${rock.accent}20`, color: rock.accent }}><Icon className="w-6 h-6" /></div><div className="flex-1"><span className="text-xs uppercase tracking-wider text-gray-500">{rock.eyebrow}</span><h3 className="font-serif text-xl text-white">{rock.name}</h3></div><ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${isActive ? 'rotate-[-90deg] text-emerald-300' : ''}`} /></div></button>;
            })}
          </div>
          <div className="rounded-3xl border border-emerald-500/20 bg-carbon-400/60 overflow-hidden box-glow">
            <div className="relative h-52 md:h-64"><img src={active.image} alt={`Formación rocosa representativa de ${active.name}`} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-carbon-400 via-carbon-900/20 to-transparent" /><div className="absolute bottom-5 left-6"><span className="text-xs uppercase tracking-wider" style={{ color: active.accent }}>{active.eyebrow}</span><h3 className="font-serif text-3xl text-white">{active.name}</h3></div></div>
            <div className="p-6 md:p-8"><p className="text-gray-300 leading-relaxed text-base md:text-lg">{active.description}</p><div className="mt-6 space-y-3">{active.details.map((detail) => <div key={detail} className="flex gap-3 p-4 rounded-xl bg-carbon-500/50 border border-emerald-500/10"><Waves className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: active.accent }} /><p className="text-sm text-gray-400 leading-relaxed">{detail}</p></div>)}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
