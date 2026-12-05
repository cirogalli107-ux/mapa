import { useEffect, useState } from 'react';
import { Menu, X, Globe2 } from 'lucide-react';

const LOGO = '/images/minerals/WhatsApp_Image_2026-10-13_at_10.38.11.jpeg';
const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Minerales', href: '#minerales' },
  { label: 'Tipos de rocas', href: '#tipos-de-rocas' },
  { label: 'Línea de tiempo', href: '#linea-de-tiempo' },
  { label: 'MAPEO', href: '#mapeo' },
  { label: 'Test vocacional', href: '#test-vocacional' },
  { label: 'Minijuegos', href: '#minijuegos' },
  { label: 'Salidas laborales', href: '#salidas-laborales' },
];

type NavbarProps = {
  onOpenExplorer?: () => void;
};

export default function Navbar({ onOpenExplorer }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 60); window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll); }, []);
  const handleClick = (href: string) => { setMenuOpen(false); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); };
  return <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'glass border-b border-emerald-500/10' : ''}`}>
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 group" aria-label="Ir al inicio">
        <img src={LOGO} alt="Logo Geotierra" className="w-11 h-11 rounded-lg object-contain p-0.5 flex-shrink-0" />
        <span className="font-serif text-lg text-white group-hover:text-emerald-200 transition-colors">geotierra</span>
      </button>
      <div className="hidden xl:flex items-center gap-6">{NAV_LINKS.map((link) => <button key={link.href} onClick={() => handleClick(link.href)} className="text-sm text-gray-400 hover:text-emerald-300 transition-colors">{link.label}</button>)}{onOpenExplorer && <button onClick={onOpenExplorer} className="flex items-center gap-2 px-5 py-2 rounded-full gradient-emerald text-carbon-900 font-bold text-sm transition-all hover:scale-105 box-glow"><Globe2 className="w-4 h-4" />Explorar la Tierra</button>}</div>
      <button onClick={() => setMenuOpen(!menuOpen)} className="xl:hidden w-10 h-10 rounded-lg glass border border-emerald-500/15 flex items-center justify-center text-emerald-300" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}>{menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
    </div>
    {menuOpen && <div className="xl:hidden glass border-b border-emerald-500/10 animate-fade-in"><div className="px-6 py-4 space-y-3">{NAV_LINKS.map((link) => <button key={link.href} onClick={() => handleClick(link.href)} className="block w-full text-left py-2 text-gray-300 hover:text-emerald-300 transition-colors">{link.label}</button>)}{onOpenExplorer && <button onClick={() => { setMenuOpen(false); onOpenExplorer(); }} className="flex items-center gap-2 w-full text-left py-2 text-emerald-300 font-medium"><Globe2 className="w-4 h-4" />Explorar la Tierra</button>}</div></div>}
  </nav>;
}
