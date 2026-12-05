import { X, MapPin, Tag, Info, Lightbulb, BookOpen, Link2 } from 'lucide-react';
import type { GeoFeature } from '../../data/geoData';

const TYPE_LABELS: Record<string, string> = {
  volcano: 'Volcán',
  earthquake: 'Terremoto',
  mountain: 'Montaña',
  formation: 'Formación geológica',
  plate: 'Placa tectónica',
};

const TYPE_COLORS: Record<string, string> = {
  volcano: 'text-orange-400 border-orange-500/30 bg-orange-500/10',
  earthquake: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  mountain: 'text-green-400 border-green-500/30 bg-green-500/10',
  formation: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
};

type InfoPanelProps = {
  feature: GeoFeature | null;
  onClose: () => void;
};

export function InfoPanel({ feature, onClose }: InfoPanelProps) {
  if (!feature) return null;

  const colorClass = TYPE_COLORS[feature.type] || 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';

  return (
    <div className="absolute top-20 right-4 bottom-20 z-20 w-[calc(100%-2rem)] sm:w-80 md:w-96 max-w-md pointer-events-auto animate-fade-in">
      <div className="h-full glass border border-emerald-500/15 rounded-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-emerald-500/10">
          <span className={`text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${colorClass}`}>
            {TYPE_LABELS[feature.type]}
          </span>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-white/5 flex items-center justify-center text-gray-500 hover:text-gray-300 transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto hide-scrollbar px-5 py-5 space-y-5">
          <div>
            <h2 className="font-serif text-2xl text-white">{feature.name}</h2>
            <div className="flex items-center gap-1.5 mt-2 text-gray-500 text-sm">
              <MapPin className="w-3.5 h-3.5" />
              <span className="font-mono text-xs">
                {Math.abs(feature.lat).toFixed(2)}° {feature.lat >= 0 ? 'N' : 'S'},{' '}
                {Math.abs(feature.lon).toFixed(2)}° {feature.lon >= 0 ? 'E' : 'W'}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider">
              <Tag className="w-3.5 h-3.5" />
              <span>Clasificación</span>
            </div>
            <p className="text-sm text-gray-300">{feature.classification}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider">
              <Info className="w-3.5 h-3.5" />
              <span>Descripción</span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">{feature.description}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Cómo se formó</span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">{feature.formation}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Datos científicos</span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">{feature.facts}</p>
          </div>

          <div className="pt-3 border-t border-emerald-500/10">
            <div className="flex items-center gap-2 text-gray-600 text-xs">
              <Link2 className="w-3.5 h-3.5" />
              <span>Fuente: {feature.source}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
