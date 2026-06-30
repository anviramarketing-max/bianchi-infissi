import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

const titles: Record<string, string> = {
  '/': 'Bianchi Infissi | Infissi e Serramenti a Piedimonte San Germano',
  '/prodotti-servizi': 'Prodotti e Servizi | Bianchi Infissi',
  '/i-nostri-lavori': 'I Nostri Lavori | Bianchi Infissi',
  '/detrazioni-fiscali': 'Detrazioni fiscali infissi | Bianchi Infissi',
  '/contatti': 'Richiedi sopralluogo e preventivo | Bianchi Infissi',
  '/lavora-con-noi': 'Lavora con noi | Bianchi Infissi',
};

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = titles[pathname] || 'Bianchi Infissi | I.A.G Bianchi';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); }
    meta.setAttribute('content', pathname.includes('contatti') ? 'Richiedi sopralluogo o preventivo per infissi, serramenti, porte, portoni, zanzariere, tende e lavorazioni su misura.' : 'Bianchi Infissi realizza e installa serramenti, infissi e soluzioni su misura a Piedimonte San Germano.');
  }, [pathname]);
  return null;
}
