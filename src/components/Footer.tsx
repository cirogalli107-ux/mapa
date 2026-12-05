import { Instagram, MapPin, Globe2 } from 'lucide-react';

const LOGO = '/images/minerals/WhatsApp_Image_2026-10-13_at_10.38.11.jpeg';
const INSTAGRAM_URL = 'https://instagram.com/geotierra_?srtk=MWRiaG00dHp6ZnpsbQ%3D%3D';

type FooterProps = {
  onOpenExplorer?: () => void;
};

export default function Footer({ onOpenExplorer }: FooterProps) {
  return <footer className="relative border-t border-emerald-500/15 py-16 overflow-hidden"><div className="absolute inset-0 topo-bg opacity-10" /><div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-emerald-500/5 blur-3xl rounded-full" />
    <div className="relative z-10 max-w-7xl mx-auto px-6"><div className="grid md:grid-cols-3 gap-12 mb-12">
      <div><div className="flex items-center gap-3 mb-4"><img src={LOGO} alt="Logo Geotierra" className="w-11 h-11 rounded-lg object-cover" /><span className="font-serif text-xl text-white">geotierra</span></div><p className="text-sm text-gray-500 leading-relaxed max-w-xs">La ciencia que lee la historia del planeta escrita en piedra. Descifra el pasado para construir el futuro.</p></div>
      <div><h4 className="text-sm font-semibold text-emerald-300 uppercase tracking-wider mb-4">Explora</h4><ul className="space-y-2">{[{ label: 'Museo de minerales', href: '#minerales' }, { label: 'Tipos de rocas', href: '#tipos-de-rocas' }, { label: 'Línea de tiempo', href: '#linea-de-tiempo' }, { label: 'Test vocacional', href: '#test-vocacional' }, { label: 'Minijuegos', href: '#minijuegos' }, { label: 'Salidas laborales', href: '#salidas-laborales' }].map((link) => <li key={link.href}><button onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })} className="text-sm text-gray-500 hover:text-emerald-300 transition-colors">{link.label}</button></li>)}{onOpenExplorer && <li><button onClick={onOpenExplorer} className="flex items-center gap-1.5 text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-medium"><Globe2 className="w-3.5 h-3.5" />Explorar la Tierra</button></li>}</ul></div>
      <div><h4 className="text-sm font-semibold text-emerald-300 uppercase tracking-wider mb-4">Información</h4><ul className="space-y-4"><li className="flex items-center gap-3 text-sm text-gray-400"><MapPin className="w-4 h-4 text-emerald-400" />Planeta Tierra</li><li><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-sm text-gray-400 hover:text-emerald-300 transition-colors"><Instagram className="w-4 h-4 text-emerald-400" />Instagram de geotierra</a></li></ul></div>
    </div><div className="pt-8 border-t border-emerald-500/10 flex flex-col md:flex-row items-center justify-between gap-4"><p className="text-xs text-gray-600">© 2026 geotierra. Diseñado para inspirar futuras generaciones.</p><p className="text-xs text-gray-600 font-mono">4.600.000.000 años de historia · 1 planeta</p></div></div>
  </footer>;
}
