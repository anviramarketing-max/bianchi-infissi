import { useState } from 'react';
import { Send } from 'lucide-react';
import { submitDemoForm } from '../utils/forms';

const interventioni = ['Finestre / Infissi','Porte interne','Portoni / Porte blindate','Portoni garage','Persiane / Avvolgibili','Zanzariere','Tende / Verande / Cappottine','Inferriate / Cancelli','Ringhiere / Scale','Armadi per esterno','Detrazioni fiscali','Altro'];
const elementi = ['1','2-3','4-6','più di 6','da valutare'];
const foto = ['Sì','No','In parte'];
const tempi = ['Subito','Entro 1 mese','Entro 3 mesi','Sto solo valutando'];
const budget = ['Fino a 2.000€','2.000€ - 5.000€','5.000€ - 10.000€','Oltre 10.000€','Da definire'];

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const submit = (event: React.FormEvent<HTMLFormElement>) => { event.preventDefault(); if (submitDemoForm(event.currentTarget)) setSent(true); };
  if (sent) return <div className="rounded-lg border border-tech/20 bg-tech/10 p-6 text-tech"><strong>Grazie!</strong><p className="mt-2">Abbiamo ricevuto la tua richiesta. Ti ricontatteremo per valutare insieme la soluzione più adatta.</p></div>;
  return <form onSubmit={submit} className="grid gap-4 rounded-lg border border-black/8 bg-white p-5 shadow-soft md:p-7">
    <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
    <div className="grid gap-4 md:grid-cols-2"><Field name="name" label="Nome e Cognome *" required/><Field name="phone" label="Telefono *" type="tel" required/><Field name="email" label="Email *" type="email" required/><Field name="area" label="Comune / zona dell’intervento *" required/></div>
    <Select name="type" label="Tipo di intervento *" options={interventioni} required/>
    {!compact && <div className="grid gap-4 md:grid-cols-2"><Select name="count" label="Numero indicativo elementi *" options={elementi} required/><Select name="photos" label="Hai già foto o misure? *" options={foto} required/><Select name="timing" label="Tempistiche *" options={tempi} required/><Select name="budget" label="Budget indicativo *" options={budget} required/></div>}
    <label className="grid gap-2 text-sm font-medium text-ink">Messaggio<textarea name="message" rows={compact ? 4 : 5} className="field" placeholder="Raccontaci cosa vorresti realizzare o sostituire." /></label>
    <label className="flex gap-3 text-sm leading-6 text-ink/70"><input required type="checkbox" className="mt-1 h-4 w-4 accent-steel"/>Ho letto l’informativa privacy e acconsento al trattamento dei dati personali per essere ricontattato.</label>
    <button className="btn btn-dark w-full" type="submit"><Send size={18}/> Invia richiesta di sopralluogo</button>
    <p className="text-center text-sm text-ink/55">Risposta rapida · Consulenza personalizzata · Preventivo gratuito · Nessun impegno</p>
  </form>;
}

function Field({ label, name, type = 'text', required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return <label className="grid gap-2 text-sm font-medium text-ink">{label}<input className="field" name={name} type={type} required={required}/></label>;
}
function Select({ label, name, options, required = false }: { label: string; name: string; options: string[]; required?: boolean }) {
  return <label className="grid gap-2 text-sm font-medium text-ink">{label}<select className="field" name={name} required={required}><option value="">Seleziona</option>{options.map(o => <option key={o}>{o}</option>)}</select></label>;
}
