import { Globe2, Flame, Waves, Mountain, Layers3, ChevronLeft, ChevronRight, X } from 'lucide-react';

export type LayerKey = 'plates' | 'volcano' | 'earthquake' | 'mountain' | 'formation';

type SidebarItem = {
  key: LayerKey;
  label: string;
  icon: typeof Globe2;
  color: string;
  active: boolean;
};

type SidebarProps = {
  layers: Record<string, boolean>;
  onLayerToggle: (key: LayerKey) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
};

export function Sidebar({ layers, onLayerToggle, collapsed, onToggleCollapse }: SidebarProps) {
  const items: SidebarItem[] = [
    { key: 'plates', label: 'Placas tectónicas', icon: Layers3, color: 'text-red-400', active: layers.plates },
    { key: 'volcano', label: 'Volcanes', icon: Flame, color: 'text-orange-400', active: layers.volcano },
    { key: 'earthquake', label: 'Terremotos', icon: Waves, color: 'text-amber-400', active: layers.earthquake },
    { key: 'mountain', label: 'Montañas', icon: Mountain, color: 'text-green-400', active: layers.mountain },
    { key: 'formation', label: 'Formaciones', icon: Layers3, color: 'text-blue-400', active: layers.formation },
  ];

  return (
    <div className={`absolute top-20 left-4 z-20 transition-all duration-300 ${collapsed ? 'w-12' : 'w-56'}`}>
      <div className="glass border border-emerald-500/15 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-emerald-500/10">
          {!collapsed && <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">Capas</span>}
          <button
            onClick={onToggleCollapse}
            className="w-6 h-6 rounded-lg hover:bg-white/5 flex items-center justify-center text-emerald-400 transition-colors ml-auto"
            aria-label={collapsed ? 'Expandir' : 'Contraer'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
        <div className="p-2 space-y-1">
          {items.map((item) => (
            <button
              key={item.key}
              onClick={() => onLayerToggle(item.key)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all w-full ${
                item.active
                  ? 'bg-emerald-500/10 border border-emerald-500/30'
                  : 'border border-transparent hover:bg-white/5'
              } ${collapsed ? 'justify-center' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className={`w-5 h-5 flex-shrink-0 ${item.active ? item.color : 'text-gray-500'}`} />
              {!collapsed && (
                <span className={`text-sm ${item.active ? 'text-white' : 'text-gray-400'}`}>
                  {item.label}
                </span>
              )}
              {!collapsed && (
                <span className={`ml-auto w-2 h-2 rounded-full ${item.active ? 'bg-emerald-400' : 'bg-gray-700'}`} />
              )}
            </button>
          ))}
        </div>
        {!collapsed && (
          <div className="px-3 py-2.5 border-t border-emerald-500/10">
            <p className="text-[10px] text-gray-600 leading-relaxed">
              Datos: USGS, NOAA, Smithsonian GVP
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
