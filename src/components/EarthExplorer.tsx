import { useState, useCallback, useEffect, useMemo, Suspense } from 'react';
import { GlobeCanvas } from './three/GlobeCanvas';
import { TopBar } from './explorer/TopBar';
import { Sidebar, type LayerKey } from './explorer/Sidebar';
import { InfoPanel } from './explorer/InfoPanel';
import { BottomControls } from './explorer/BottomControls';
import { LoadingScreen } from './explorer/LoadingScreen';
import { GeoFeature, VOLCANOES, MOUNTAINS, FORMATIONS } from '../data/geoData';
import { useUSGSEarthquakes } from '../hooks/useUSGSEarthquakes';

type EarthExplorerProps = {
  onExit: () => void;
};

export default function EarthExplorer({ onExit }: EarthExplorerProps) {
  const [layers, setLayers] = useState<Record<string, boolean>>({
    plates: false,
    volcano: true,
    earthquake: true,
    mountain: false,
    formation: false,
  });
  const [autoRotate, setAutoRotate] = useState(true);
  const [showClouds, setShowClouds] = useState(true);
  const [showAtmosphere, setShowAtmosphere] = useState(true);
  const [dayNight, setDayNight] = useState(true);
  const [selectedFeature, setSelectedFeature] = useState<GeoFeature | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [zoomSignal, setZoomSignal] = useState(0);
  const [zoomDirection, setZoomDirection] = useState<'in' | 'out'>('in');
  const [focusTarget, setFocusTarget] = useState<{ lat: number; lon: number } | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [cameraData, setCameraData] = useState({ distance: 6, lat: 0, lon: 0 });
  const { earthquakes: liveEarthquakes, loading: earthquakesLoading, lastUpdated: earthquakesUpdated, error: earthquakesError, refetch: refreshEarthquakes } = useUSGSEarthquakes();

  const handleLayerToggle = useCallback((key: LayerKey) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleMarkerClick = useCallback((feature: GeoFeature) => {
    setSelectedFeature(feature);
    setAutoRotate(false);
    setFocusTarget({ lat: feature.lat, lon: feature.lon });
  }, []);

  const handleReset = useCallback(() => {
    setResetSignal((s) => s + 1);
    setSelectedFeature(null);
    setFocusTarget(null);
    setAutoRotate(true);
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoomDirection('in');
    setZoomSignal((s) => s + 1);
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoomDirection('out');
    setZoomSignal((s) => s + 1);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onExit();
      } else if (e.key === '+' || e.key === '=') {
        handleZoomIn();
      } else if (e.key === '-') {
        handleZoomOut();
      } else if (e.key === 'r' || e.key === 'R') {
        handleReset();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onExit, handleZoomIn, handleZoomOut, handleReset]);

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 7;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => setLoaded(true), 400);
      }
      setProgress(Math.min(p, 100));
    }, 220);
    return () => clearInterval(interval);
  }, []);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const all = [...VOLCANOES, ...liveEarthquakes, ...MOUNTAINS, ...FORMATIONS];
    return all.filter(
      (f) => f.name.toLowerCase().includes(q) || f.classification.toLowerCase().includes(q)
    );
  }, [searchQuery, liveEarthquakes]);

  const handleSearchResultClick = useCallback((f: GeoFeature) => {
    setSelectedFeature(f);
    setLayers((prev) => ({ ...prev, [f.type]: true }));
    setAutoRotate(false);
    setFocusTarget({ lat: f.lat, lon: f.lon });
    setSearchQuery('');
  }, []);

  const handleCameraUpdate = useCallback((distance: number, lat: number, lon: number) => {
    setCameraData({ distance, lat, lon });
  }, []);

  const altitudeKm = Math.round((cameraData.distance - 2) * 3200);

  return (
    <div className="fixed inset-0 z-[200] bg-black overflow-hidden">
      {!loaded && <LoadingScreen progress={progress} />}

      {/* 3D Globe */}
      <div className="absolute inset-0">
        <Suspense fallback={<LoadingScreen progress={progress} />}>
          <GlobeCanvas
            layers={layers}
            autoRotate={autoRotate}
            showClouds={showClouds}
            showAtmosphere={showAtmosphere}
            dayNight={dayNight}
            onMarkerClick={handleMarkerClick}
            selectedId={selectedFeature?.id ?? null}
            liveEarthquakes={liveEarthquakes}
            resetSignal={resetSignal}
            focusTarget={focusTarget}
            zoomSignal={zoomSignal}
            zoomDirection={zoomDirection}
            onCameraUpdate={handleCameraUpdate}
          />
        </Suspense>
      </div>

      {/* Top bar */}
      <TopBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onExit={onExit}
      />

      {/* Search results dropdown */}
      {searchResults.length > 0 && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-40 w-full max-w-md px-4 pointer-events-auto">
          <div className="glass border border-emerald-500/15 rounded-2xl overflow-hidden max-h-64 overflow-y-auto hide-scrollbar">
            {searchResults.map((f) => (
              <button
                key={f.id}
                onClick={() => handleSearchResultClick(f)}
                className="w-full text-left px-4 py-3 hover:bg-emerald-500/10 border-b border-white/5 last:border-0 transition-colors"
              >
                <p className="text-sm text-white">{f.name}</p>
                <p className="text-xs text-gray-500">{f.classification}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Left sidebar */}
      <Sidebar
        layers={layers}
        onLayerToggle={handleLayerToggle}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />

      {/* Right info panel */}
      <InfoPanel feature={selectedFeature} onClose={() => { setSelectedFeature(null); setFocusTarget(null); }} />

      {/* Bottom-right controls */}
      <BottomControls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onReset={handleReset}
        showClouds={showClouds}
        onToggleClouds={() => setShowClouds((c) => !c)}
        dayNight={dayNight}
        onToggleDayNight={() => setDayNight((d) => !d)}
        showAtmosphere={showAtmosphere}
        onToggleAtmosphere={() => setShowAtmosphere((a) => !a)}
        autoRotate={autoRotate}
        onToggleAutoRotate={() => setAutoRotate((r) => !r)}
      />

      {/* Live seismic data status */}
      {layers.earthquake && (
        <div className="absolute top-[4.6rem] right-4 z-20 pointer-events-auto">
          <div className="glass border border-amber-400/20 rounded-xl px-3 py-2 flex items-center gap-2 text-[11px]">
            <span className={`w-2 h-2 rounded-full ${earthquakesError ? 'bg-red-400' : 'bg-emerald-400 animate-pulse'}`} />
            <span className="text-gray-300">{earthquakesLoading ? 'Conectando con USGS…' : `${liveEarthquakes.length.toLocaleString()} sismos reportados · últimos 7 días`}</span>
            <button onClick={() => void refreshEarthquakes()} className="ml-1 text-amber-300 hover:text-white" title="Actualizar ahora">↻</button>
          </div>
          <p className="text-[9px] text-gray-500 text-right mt-1">{earthquakesError ? 'Sin conexión: se conservan los últimos datos cargados' : earthquakesUpdated ? `Actualizado ${earthquakesUpdated.toLocaleTimeString()}` : 'Feed USGS'}</p>
        </div>
      )}

      {/* Bottom-left: coordinates and altitude */}
      <div className="absolute bottom-4 left-4 z-20 pointer-events-none">
        <div className="glass border border-emerald-500/15 rounded-xl px-4 py-2.5 space-y-1">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-600 w-10">Lat</span>
            <span className="font-mono text-emerald-300">
              {cameraData.lat >= 0 ? '+' : ''}{cameraData.lat.toFixed(2)}°
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-600 w-10">Lon</span>
            <span className="font-mono text-emerald-300">
              {cameraData.lon >= 0 ? '+' : ''}{cameraData.lon.toFixed(2)}°
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs pt-1 border-t border-emerald-500/10">
            <span className="text-gray-600 w-10">Alt</span>
            <span className="font-mono text-gray-400">
              {altitudeKm.toLocaleString()} km
            </span>
          </div>
        </div>
      </div>

      {/* Layer legend */}
      {(layers.volcano || layers.earthquake || layers.mountain || layers.formation || layers.plates) && !sidebarCollapsed && (
        <div className="absolute bottom-24 left-4 z-10 pointer-events-none hidden sm:block">
          <div className="glass border border-emerald-500/15 rounded-xl px-3 py-2 space-y-1.5">
            {layers.plates && (
              <div className="flex items-center gap-2 text-xs">
                <span className="w-3 h-0.5 bg-red-400" />
                <span className="text-gray-400">Placas tectónicas</span>
              </div>
            )}
            {layers.volcano && (
              <div className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-gray-400">Volcanes</span>
              </div>
            )}
            {layers.earthquake && (
              <div className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-gray-400">Terremotos</span>
              </div>
            )}
            {layers.mountain && (
              <div className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-gray-400">Montañas</span>
              </div>
            )}
            {layers.formation && (
              <div className="flex items-center gap-2 text-xs">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span className="text-gray-400">Formaciones</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Keyboard hints */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none hidden md:block">
        <div className="flex items-center gap-3 text-[10px] text-gray-700">
          <span><kbd className="px-1.5 py-0.5 rounded bg-carbon-900/60 border border-emerald-500/10">ESC</kbd> Salir</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-carbon-900/60 border border-emerald-500/10">R</kbd> Reset</span>
          <span><kbd className="px-1.5 py-0.5 rounded bg-carbon-900/60 border border-emerald-500/10">+/-</kbd> Zoom</span>
        </div>
      </div>
    </div>
  );
}
