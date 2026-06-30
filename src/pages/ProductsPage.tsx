import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
export default function ProductsPage(){return <section className="section"><div className="section-head"><div><p className="eyebrow">Hub prodotti</p><h1>Prodotti e servizi Bianchi Infissi</h1><p className="lead">Una gamma completa di soluzioni per casa, sicurezza, comfort, esterni e lavori su misura.</p></div></div><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{products.map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div></section>}
