import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return <footer className="bg-ink text-white">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-4 lg:px-8">
      <div><h3 className="text-xl font-bold">Bianchi Infissi</h3><p className="mt-3 text-white/68">Infissi, serramenti, porte, portoni, persiane, zanzariere, tende, cancelli, ringhiere e lavorazioni su misura a Piedimonte San Germano.</p></div>
      <div><h4 className="font-semibold">Navigazione</h4><div className="mt-3 grid gap-2 text-white/68"><Link to="/prodotti-servizi">Prodotti e Servizi</Link><Link to="/i-nostri-lavori">I Nostri Lavori</Link><Link to="/detrazioni-fiscali">Detrazioni Fiscali</Link><Link to="/contatti">Contatti</Link></div></div>
      <div><h4 className="font-semibold">Contatti</h4><div className="mt-3 grid gap-3 text-white/68"><a className="flex gap-2" href="tel:+393533531406"><Phone size={18}/> 353 353 1406</a><a className="flex gap-2" href="mailto:iagbianchi@virgilio.it"><Mail size={18}/> iagbianchi@virgilio.it</a><a className="flex gap-2" href="https://www.google.com/maps/search/?api=1&query=Via+Giuseppe+Mazzini+17+03030+Piedimonte+San+Germano+FR+Bianchi+Infissi"><MapPin size={18}/> Via Giuseppe Mazzini, 17</a></div></div>
      <div><h4 className="font-semibold">Note</h4><div className="mt-3 grid gap-2 text-white/68"><Link to="/privacy-policy">Privacy Policy</Link><Link to="/cookie-policy">Cookie Policy</Link><Link to="/note-legali">Termini e Note Legali</Link></div><p className="mt-5 text-sm text-white/45">Testi privacy e fiscali da revisionare prima della pubblicazione definitiva.</p></div>
    </div>
    <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-white/50">© {new Date().getFullYear()} I.A.G Bianchi - Bianchi Infissi</div>
  </footer>;
}
