import { ZoomIn, ZoomOut, Home, Compass, Cloud, Moon } from 'lucide-react';

type BottomControlsProps = {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  showClouds: boolean;
  onToggleClouds: () => void;
  dayNight: boolean;
  onToggleDayNight: () => void;
  showAtmosphere: boolean;
  onToggleAtmosphere: () => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
};

function ControlButton({ onClick, active, label, children }: {
  onClick: () => void;
  active?: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${
        active
          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
          : 'border-emerald-500/15 bg-carbon-900/60 text-gray-400 hover:text-emerald-300 hover:border-emerald-500/30'
      }`}
    >
      {children}
    </button>
  );
}

export function BottomControls({
  onZoomIn,
  onZoomOut,
  onReset,
  showClouds,
  onToggleClouds,
  dayNight,
  onToggleDayNight,
  showAtmosphere,
  onToggleAtmosphere,
  autoRotate,
  onToggleAutoRotate,
}: BottomControlsProps) {
  return (
    <div className="absolute bottom-4 right-4 z-20 pointer-events-auto">
      <div className="flex flex-col items-end gap-2">
        {/* Visual toggles */}
        <div className="flex items-center gap-2 px-2.5 py-2 rounded-2xl glass border border-emerald-500/15">
          <ControlButton onClick={onToggleClouds} active={showClouds} label="Nubes">
            <Cloud className="w-5 h-5" />
          </ControlButton>
          <ControlButton onClick={onToggleAtmosphere} active={showAtmosphere} label="Atmósfera">
            <div className="w-5 h-5 rounded-full border-2 border-current" />
          </ControlButton>
          <ControlButton onClick={onToggleDayNight} active={dayNight} label="Día/Noche">
            <Moon className="w-5 h-5" />
          </ControlButton>
          <ControlButton onClick={onToggleAutoRotate} active={autoRotate} label="Rotación automática">
            <Compass className={`w-5 h-5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }} />
          </ControlButton>
        </div>

        {/* Navigation controls */}
        <div className="flex items-center gap-2 px-2.5 py-2 rounded-2xl glass border border-emerald-500/15">
          <ControlButton onClick={onZoomIn} label="Acercar">
            <ZoomIn className="w-5 h-5" />
          </ControlButton>
          <ControlButton onClick={onZoomOut} label="Alejar">
            <ZoomOut className="w-5 h-5" />
          </ControlButton>
          <div className="w-px h-6 bg-emerald-500/10" />
          <ControlButton onClick={onReset} label="Resetear cámara">
            <Home className="w-5 h-5" />
          </ControlButton>
        </div>
      </div>
    </div>
  );
}
