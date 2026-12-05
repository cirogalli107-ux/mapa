import { Globe2 } from 'lucide-react';

export function LoadingScreen({ progress }: { progress: number }) {
  return (
    <div className="absolute inset-0 z-[300] bg-black flex flex-col items-center justify-center">
      <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 rounded-full border-2 border-emerald-500/20" />
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-emerald-400 animate-spin"
          style={{ animationDuration: '1.2s' }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Globe2 className="w-10 h-10 text-emerald-400 animate-pulse" />
        </div>
      </div>
      <div className="text-center">
        <p className="font-serif text-xl text-white mb-2">GEOTIERRA</p>
        <p className="text-sm text-gray-500 mb-6">Cargando datos planetarios...</p>
        <div className="w-48 h-1 rounded-full bg-carbon-900 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-gray-600 mt-3 font-mono">{progress}%</p>
      </div>
    </div>
  );
}
