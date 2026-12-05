import { useEffect, useState } from 'react';
import { Gem, X, Sparkles, Ruler, FlaskConical, Zap } from 'lucide-react';

type Mineral = {
  id: string;
  name: string;
  formula: string;
  hardness: string;
  luster: string;
  color: string;
  image: string;
  imageAlt: string;
  description: string;
  fact: string;
};

const MINERALS: Mineral[] = [
  {
    id: 'cuarzo', name: 'Cuarzo', formula: 'SiO₂', hardness: '7', luster: 'Vítreo', color: 'Incoloro a variado',
    image: 'https://images.pexels.com/photos/10545696/pexels-photo-10545696.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Cristales naturales de cuarzo transparente',
    description: 'El mineral más abundante de la corteza terrestre. Cristaliza en prismas hexagonales y es famoso por su durabilidad y belleza.',
    fact: 'El cuarzo piezoeléctrico genera electricidad bajo presión, usado en relojes y electrónica.',
  },
  {
    id: 'malaquita', name: 'Malaquita', formula: 'Cu₂(CO₃)(OH)₂', hardness: '3.5–4', luster: 'Seda a vítreo', color: 'Verde esmeralda',
    image: 'https://images.pexels.com/photos/2894952/pexels-photo-2894952.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Piedras de malaquita pulida con patrones verdes',
    description: 'Carbonato de cobre de un verde intenso y bandeados concéntricos. Usado desde la antigüedad como ornamento y pigmento.',
    fact: 'Los antiguos egipcios la usaban como amuleto y pigmento para maquillaje hace más de 5000 años.',
  },
  {
    id: 'pirita', name: 'Pirita', formula: 'FeS₂', hardness: '6–6.5', luster: 'Metálico', color: 'Latón dorado',
    image: 'https://images.pexels.com/photos/56030/pyrite-pyrites-mineral-sulfide-56030.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Cristales dorados de pirita con brillo metálico',
    description: 'Apodada “el oro de los tontos” por su brillo dorado. Forma cristales cúbicos perfectos y es un indicador de ambientes reductores.',
    fact: 'La pirita produce chispas al golpearse contra el acero, por eso se usaba en pistolas antiguas.',
  },
  {
    id: 'diamante', name: 'Diamante', formula: 'C', hardness: '10', luster: 'Adamantino', color: 'Incoloro a variado',
    image: 'https://images.pexels.com/photos/8395024/pexels-photo-8395024.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Diamantes reales sobre una superficie oscura',
    description: 'El mineral más duro conocido, formado a profundidades de más de 150 km bajo presión y temperatura extremas.',
    fact: 'Algunos diamantes contienen inclusiones de minerales que son más antiguos que la corteza terrestre.',
  },
  {
    id: 'azufre', name: 'Azufre', formula: 'S', hardness: '1.5–2.5', luster: 'Resinoso', color: 'Amarillo brillante',
    image: 'https://images.pexels.com/photos/12258550/pexels-photo-12258550.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Formaciones naturales amarillas de azufre',
    description: 'Cristales ortorrómbicos de un amarillo intenso. Asociado a actividad volcánica y fuentes termales.',
    fact: 'El azufre nativo se deposita alrededor de fumarolas volcánicas a temperaturas superiores a 100°C.',
  },
  {
    id: 'fluorita', name: 'Fluorita', formula: 'CaF₂', hardness: '4', luster: 'Vítreo', color: 'Púrpura a verde',
    image: 'https://images.pexels.com/photos/3725752/pexels-photo-3725752.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    imageAlt: 'Cristales verdes y púrpuras de fluorita',
    description: 'Famosa por su fluorescencia bajo luz UV. Cristaliza en octaedros y presenta una enorme variedad cromática.',
    fact: 'El término “fluorescencia” deriva del nombre de la fluorita, el primer mineral descrito con esta propiedad.',
  },
];

export default function MineralMuseum() {
  const [selected, setSelected] = useState<Mineral | null>(null);

  return (
    <section id="minerales" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 topo-bg opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/5 blur-3xl rounded-full" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/20 text-emerald-300 text-xs font-medium tracking-wider uppercase mb-6">
            <Gem className="w-3.5 h-3.5" /> Museo Táctil
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white">El Museo de <span className="gradient-emerald-text italic">Minerales</span></h2>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-base md:text-lg">Explora fotografías reales de los minerales que definen la historia de nuestro planeta. Selecciona una tarjeta para descubrir sus secretos.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {MINERALS.map((mineral) => <MineralCard key={mineral.id} mineral={mineral} onClick={() => setSelected(mineral)} />)}
        </div>
      </div>
      {selected && <MineralDetail mineral={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function MineralCard({ mineral, onClick }: { mineral: Mineral; onClick: () => void }) {
  return (
    <button onClick={onClick} className="group relative rounded-2xl overflow-hidden border border-emerald-500/15 bg-carbon-400/60 p-px transition-all duration-300 hover:border-emerald-500/50 hover:scale-[1.03] hover:box-glow text-left">
      <div className="relative h-40 md:h-48 overflow-hidden">
        <img src={mineral.image} alt={mineral.imageAlt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-900 via-carbon-900/20 to-transparent" />
        <div className="absolute inset-0 topo-bg opacity-30" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <span className="font-mono text-xs text-emerald-200/80">Fotografía real</span>
          <Sparkles className="w-4 h-4 text-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
      <div className="p-4 md:p-5">
        <h3 className="font-serif text-lg md:text-xl text-white group-hover:text-emerald-200 transition-colors">{mineral.name}</h3>
        <p className="text-xs md:text-sm text-gray-500 mt-1 font-mono">{mineral.formula}</p>
        <div className="mt-3 flex items-center gap-2 text-emerald-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">Ver propiedades <span aria-hidden="true">→</span></div>
      </div>
    </button>
  );
}

function MineralDetail({ mineral, onClose }: { mineral: Mineral; onClose: () => void }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center overflow-y-auto overscroll-contain touch-pan-y p-4 md:p-8 animate-fade-in" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Información sobre ${mineral.name}`}>
      <div className="absolute inset-0 bg-carbon-900/80 backdrop-blur-md" />
      <div className="relative z-10 my-auto w-full max-w-3xl max-h-[calc(100dvh-2rem)] overflow-y-auto touch-pan-y rounded-3xl border border-emerald-500/30 bg-carbon-300 box-glow animate-fade-in-up" onClick={(event) => event.stopPropagation()}>
        <div className="relative h-56 md:h-64 overflow-hidden">
          <img src={mineral.image} alt={mineral.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-300 via-carbon-900/20 to-carbon-900/10" />
          <button onClick={onClose} aria-label="Cerrar detalles" className="absolute top-4 right-4 w-10 h-10 rounded-full glass border border-emerald-500/20 flex items-center justify-center text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 md:p-8">
          <h3 className="font-serif text-3xl md:text-4xl text-white">{mineral.name}</h3>
          <p className="text-emerald-400 font-mono text-sm mt-1">{mineral.formula}</p>
          <p className="mt-4 text-gray-300 leading-relaxed">{mineral.description}</p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Property icon={<Ruler className="w-4 h-4" />} label="Dureza Mohs" value={mineral.hardness} />
            <Property icon={<Zap className="w-4 h-4" />} label="Brillo" value={mineral.luster} />
            <Property icon={<FlaskConical className="w-4 h-4" />} label="Color" value={mineral.color} />
          </div>
          <div className="mt-6 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/15"><div className="flex items-start gap-3"><Sparkles className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" /><p className="text-sm text-gray-400 leading-relaxed"><span className="text-emerald-300 font-semibold">¿Sabías que? </span>{mineral.fact}</p></div></div>
        </div>
      </div>
    </div>
  );
}

function Property({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <div className="p-4 rounded-xl bg-carbon-500/60 border border-emerald-500/10"><div className="flex items-center gap-2 text-emerald-400 mb-2">{icon}<span className="text-xs uppercase tracking-wider text-gray-500">{label}</span></div><p className="text-white font-medium text-sm">{value}</p></div>;
}
