import { Link } from 'react-router-dom';
export default function NotFound(){return <section className="section grid min-h-[60vh] place-items-center text-center"><div><p className="eyebrow">404</p><h1>Pagina non trovata</h1><p className="lead">La pagina che cerchi non è disponibile o è stata spostata.</p><Link className="btn btn-dark mt-6" to="/">Torna alla Home</Link></div></section>}
