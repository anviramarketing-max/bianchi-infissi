import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  ['Home', '/'], ['Prodotti e Servizi', '/prodotti-servizi'], ['I Nostri Lavori', '/i-nostri-lavori'], ['Detrazioni Fiscali', '/detrazioni-fiscali'], ['Contatti', '/contatti'], ['Lavora con Noi', '/lavora-con-noi'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/92 text-white backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
      <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
        <span className="grid h-11 w-11 place-items-center rounded bg-white text-lg font-black text-ink">BI</span>
        <span><strong className="block leading-tight">Bianchi Infissi</strong><small className="text-white/65">I.A.G Bianchi</small></span>
      </Link>
      <nav className="hidden items-center gap-1 lg:flex">{links.map(([label, href]) => <NavLink key={href} to={href} className={({ isActive }) => `rounded px-3 py-2 text-sm transition ${isActive ? 'bg-white text-ink' : 'text-white/78 hover:bg-white/10 hover:text-white'}`}>{label}</NavLink>)}</nav>
      <div className="hidden items-center gap-2 lg:flex"><a className="icon-btn" href="tel:+393533531406" aria-label="Chiama"><Phone size={18}/></a><Link className="btn btn-bronze" to="/contatti">Richiedi Preventivo</Link></div>
      <button className="icon-btn lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <div className="border-t border-white/10 bg-ink px-4 pb-4 lg:hidden">{links.map(([label, href]) => <NavLink key={href} to={href} onClick={() => setOpen(false)} className="block rounded px-3 py-3 text-white/80 hover:bg-white/10">{label}</NavLink>)}<Link to="/contatti" onClick={() => setOpen(false)} className="btn btn-bronze mt-2 w-full">Richiedi Preventivo</Link></div>}
  </header>;
}
