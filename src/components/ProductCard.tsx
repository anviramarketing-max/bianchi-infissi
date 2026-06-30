import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Product } from '../data/products';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const Icon = product.icon;
  return <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.035 }} className="group overflow-hidden rounded-lg border border-black/8 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
    <Link to={`/prodotti-servizi/${product.slug}`} className="block">
      <div className="relative aspect-[4/3] overflow-hidden"><img src={product.image} alt={product.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110"/><div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent"/><span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded bg-white text-steel"><Icon size={22}/></span></div>
      <div className="p-5"><h3 className="text-lg font-bold text-ink">{product.title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-ink/65">{product.short}</p><span className="mt-4 inline-flex text-sm font-semibold text-steel">Scopri di più</span></div>
    </Link>
  </motion.article>;
}
