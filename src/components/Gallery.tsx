import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';

const works = [
  ['Finestre', 'Installazione infissi ad alte prestazioni', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80'],
  ['Porte', 'Ingresso moderno con finitura coordinata', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80'],
  ['Portoni', 'Portone e accessi esterni', 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80'],
  ['Persiane', 'Sistemi oscuranti su misura', 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=900&q=80'],
  ['Inferriate', 'Protezione discreta e resistente', 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80'],
  ['Tende e verande', 'Schermature solari per esterni', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80'],
  ['Scale e ringhiere', 'Lavorazioni metalliche su misura', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80'],
  ['Lavori su misura', 'Soluzioni tecniche per casa e attività', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80'],
];
const categories = ['Tutti', ...works.map(w => w[0])];

export default function Gallery() {
  const [cat, setCat] = useState('Tutti');
  const [active, setActive] = useState<string[] | null>(null);
  const filtered = cat === 'Tutti' ? works : works.filter(w => w[0] === cat);
  return <><div className="scrollbar flex gap-2 overflow-x-auto pb-3">{categories.map(c => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-semibold ${cat === c ? 'bg-ink text-white' : 'bg-white text-ink shadow-sm'}`}>{c}</button>)}</div>
    <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">{filtered.map((item, i) => <motion.button key={item[1]} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.04}} onClick={() => setActive(item)} className="group relative mb-5 block w-full overflow-hidden rounded-lg bg-ink text-left shadow-sm break-inside-avoid"><img src={item[2]} alt={item[1]} className="h-auto w-full object-cover transition duration-700 group-hover:scale-105"/><span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-90"/><span className="absolute bottom-4 left-4 right-4 text-white"><b className="block">{item[0]}</b><small>{item[1]}</small></span></motion.button>)}</div>
    {active && <div className="fixed inset-0 z-50 grid place-items-center bg-ink/88 p-4" onClick={() => setActive(null)}><button className="absolute right-4 top-4 text-white" aria-label="Chiudi"><X/></button><img src={active[2]} alt={active[1]} className="max-h-[82vh] max-w-5xl rounded-lg object-contain"/></div>}
  </>;
}
