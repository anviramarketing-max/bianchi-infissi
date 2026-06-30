import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const onScroll = () => setShow(scrollY > 500); addEventListener('scroll', onScroll); return () => removeEventListener('scroll', onScroll); }, []);
  if (!show) return null;
  return <button className="fixed bottom-40 right-4 z-40 grid h-11 w-11 place-items-center rounded-full bg-ink text-white shadow-soft md:bottom-24" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Torna su"><ArrowUp size={20}/></button>;
}
