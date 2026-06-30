import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return <a href="https://wa.me/393533531406" className="fixed bottom-24 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-tech text-white shadow-soft transition hover:scale-105 md:bottom-6" aria-label="WhatsApp"><MessageCircle /></a>;
}
