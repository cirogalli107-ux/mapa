import { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MineralMuseum from './components/MineralMuseum';
import RockTypes from './components/RockTypes';
import EarthTimeline from './components/EarthTimeline';
import VocationalTest from './components/VocationalTest';
import MiniGames from './components/MiniGames';
import CareerMotivation from './components/CareerMotivation';
import Footer from './components/Footer';
import Mapeo from './components/mapeo/Mapeo';

const EarthExplorer = lazy(() => import('./components/EarthExplorer'));

function ExplorerFallback() {
  return (
    <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-emerald-500/20 border-t-emerald-400 animate-spin" style={{ animationDuration: '1.2s' }} />
        <p className="text-gray-600 text-sm">Cargando explorador 3D...</p>
      </div>
    </div>
  );
}

export default function App() {
  const [explorerOpen, setExplorerOpen] = useState(false);

  const openExplorer = useCallback(() => setExplorerOpen(true), []);
  const closeExplorer = useCallback(() => setExplorerOpen(false), []);

  const scrollToTest = useCallback(() => {
    document.getElementById('test-vocacional')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (explorerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [explorerOpen]);

  return (
    <>
      <div className="min-h-screen bg-carbon-500 text-gray-200 font-sans antialiased overflow-x-hidden">
        <Navbar onOpenExplorer={openExplorer} />
        <main>
          <Hero onExplore={scrollToTest} onOpenExplorer={openExplorer} />
          <MineralMuseum />
          <RockTypes />
          <EarthTimeline />
          <Mapeo />
          <VocationalTest />
          <MiniGames />
          <CareerMotivation />
        </main>
        <Footer onOpenExplorer={openExplorer} />
      </div>

      {explorerOpen && (
        <Suspense fallback={<ExplorerFallback />}>
          <EarthExplorer onExit={closeExplorer} />
        </Suspense>
      )}
    </>
  );
}
