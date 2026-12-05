import { Globe2, Search, Maximize, Minimize, X } from 'lucide-react';

type TopBarProps = {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onExit: () => void;
};

export function TopBar({ searchQuery, onSearchChange, isFullscreen, onToggleFullscreen, onExit }: TopBarProps) {
  return (
    <>
      {/* Top-left: logo + title */}
      <div className="absolute top-4 left-4 z-30 pointer-events-auto">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl glass border border-emerald-500/15">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center">
            <Globe2 className="w-4.5 h-4.5 text-carbon-900" style={{ width: 18, height: 18 }} />
          </div>
          <div className="hidden sm:block">
            <p className="font-serif text-sm text-white leading-none">GEO<span className="text-emerald-400">TIERRA</span></p>
            <p className="text-[10px] text-gray-500 mt-0.5">Explorador de la Tierra</p>
          </div>
        </div>
      </div>

      {/* Top-center: search */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 pointer-events-auto w-full max-w-md px-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar un lugar, volcán, montaña..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-carbon-900/70 border border-emerald-500/15 text-sm text-gray-200 placeholder:text-gray-600 backdrop-blur-md focus:outline-none focus:border-emerald-500/40 transition-colors"
          />
        </div>
      </div>

      {/* Top-right: fullscreen + exit */}
      <div className="absolute top-4 right-4 z-30 pointer-events-auto flex items-center gap-2">
        <button
          onClick={onToggleFullscreen}
          className="w-10 h-10 rounded-xl glass border border-emerald-500/15 flex items-center justify-center text-emerald-300 hover:border-emerald-500/40 transition-colors"
          aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
        >
          {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
        </button>
        <button
          onClick={onExit}
          className="flex items-center gap-2 px-4 h-10 rounded-xl glass border border-red-500/20 text-red-300 hover:border-red-500/50 hover:text-red-200 transition-colors"
          aria-label="Salir del explorador"
        >
          <X className="w-5 h-5" />
          <span className="text-sm font-medium hidden sm:block">Salir</span>
        </button>
      </div>
    </>
  );
}
