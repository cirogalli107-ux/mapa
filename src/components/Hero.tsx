import { ArrowRight, ChevronDown, Mountain, Globe2 } from 'lucide-react';
import HeroBackground from './HeroBackground';

type HeroProps = {
  onExplore: () => void;
  onOpenExplorer: () => void;
};

export default function Hero({ onExplore, onOpenExplorer }: HeroProps) {
  const scrollToMinerals = () => {
    document.getElementById('minerales')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center pb-24">
      <div className="absolute inset-0 bg-carbon-500" />
      <HeroBackground />
      <div className="absolute inset-0 topo-bg opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-carbon-500/40 via-transparent to-carbon-500" />

      <div className="absolute top-1/4 left-8 w-72 h-72 rounded-full bg-emerald-500/5 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-8 w-96 h-96 rounded-full bg-emerald-600/5 blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/20 text-emerald-300 text-xs font-medium tracking-wider uppercase animate-fade-in">
          <Mountain className="w-3.5 h-3.5" />
          geotierra · ciencia del planeta
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] text-white animate-fade-in-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
          Descifra el pasado<br />
          <span className="gradient-emerald-text italic">de la Tierra</span><br />
          para construir<br />
          el futuro
        </h1>

        <p className="mt-8 text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s', opacity: 0 }}>
          La Geología es la ciencia definitiva del planeta. Cada roca guarda una historia,
          cada estrato revela un misterio, y cada descubrimiento acerca a la humanidad
          a un futuro sostenible.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.5s', opacity: 0 }}>
          <button
            onClick={onExplore}
            className="group relative px-8 py-4 rounded-full gradient-emerald text-carbon-900 font-bold text-base transition-all hover:scale-105 box-glow-strong flex items-center gap-2"
          >
            Explora tu futuro
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={onOpenExplorer}
            className="px-8 py-4 rounded-full glass border border-emerald-500/30 text-emerald-300 font-medium text-base transition-all hover:border-emerald-500/60 hover:text-emerald-200 flex items-center gap-2 group"
          >
            <Globe2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Explorar la Tierra
          </button>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-8 sm:gap-16 animate-fade-in-up" style={{ animationDelay: '0.7s', opacity: 0 }}>
          <Stat value="4,5" label="mil millones de años" />
          <Stat value="300+" label="Minerales conocidos" />
          <Stat value="∞" label="Oportunidades" />
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 text-emerald-400/60 animate-fade-in" style={{ animationDelay: '1s', opacity: 0 }}>
          <span className="text-xs tracking-widest uppercase">Desliza</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-serif text-3xl sm:text-4xl text-emerald-400 text-glow-sm">{value}</span>
      <span className="text-xs sm:text-sm text-gray-500 mt-1">{label}</span>
    </div>
  );
}
