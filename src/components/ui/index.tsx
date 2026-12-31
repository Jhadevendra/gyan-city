import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Copy, Check } from 'lucide-react';
import { conference } from '../../data/icgcetData';
import type { Faq } from '../../types/conference';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}

/** Two-tone heading: the part after `|` takes the accent colour. */
export function Heading({ eyebrow, title, intro, center = false }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  const [plain, accent] = title.split('|');
  return (
    <Reveal className={`mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between ${center ? 'text-center' : ''}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <div className="rule mt-4" />
        <h2 className="mt-5 max-w-2xl text-4xl sm:text-6xl sm:leading-[1.05]">{plain}<span className="text-alpineTeal">{accent}</span></h2>
      </div>
      {intro && <p className="max-w-md leading-loose text-mist-400 lg:text-right">{intro}</p>}
    </Reveal>
  );
}

export function Section({ id, eyebrow, title, intro, tone = 'light', children }: { id?: string; eyebrow: string; title: string; intro?: string; tone?: 'light' | 'dark'; children: ReactNode }) {
  return (
    <section id={id} className={tone === 'light' ? 'light' : 'dark-zone dots'}>
      <div className="wrap py-16 sm:py-28">
        <Heading eyebrow={eyebrow} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}

export const External = ({ href, className = 'link', children }: { href: string; className?: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<span className="sr-only"> (opens in a new tab)</span></a>
);

function arrowNav(e: KeyboardEvent, index: number, count: number, select: (i: number) => void) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  let next: number;
  if (step) next = (index + step + count) % count;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = count - 1;
  else return;
  e.preventDefault();
  select(next);
  (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
}

interface ChoiceProps { options: { id: string; label: string }[]; value: string; onChange: (id: string) => void; label: string }
const pill = (on: boolean) => `min-h-11 rounded-lg px-5 py-2 text-sm font-bold transition-colors ${on ? 'bg-emeraldBrand-500 text-onbrand' : 'text-mist-400 hover:bg-alpineTeal/10'}`;

export function Tabs({ options, value, onChange, label, idBase, underline = false }: ChoiceProps & { idBase: string; underline?: boolean }) {
  return (
    <div role="tablist" aria-label={label} className={underline ? 'flex max-w-full flex-wrap gap-2' : 'glass-panel inline-flex max-w-full flex-wrap gap-1 p-1.5'}>
      {options.map((o, i) => (
        <button key={o.id} type="button" role="tab" id={`${idBase}-tab-${o.id}`} aria-controls={`${idBase}-panel`}
          aria-selected={value === o.id} tabIndex={value === o.id ? 0 : -1}
          className={underline ? `min-h-12 border-b-2 px-6 py-3 font-medium ${value === o.id ? 'border-alpineTeal text-mist-50' : 'border-transparent text-mist-400'}` : pill(value === o.id)}
          onClick={() => onChange(o.id)} onKeyDown={(e) => arrowNav(e, i, options.length, (n) => onChange(options[n].id))}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function RadioToggle({ options, value, onChange, label }: ChoiceProps) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-2">
      {options.map((o, i) => (
        <button key={o.id} type="button" role="radio" aria-checked={value === o.id} tabIndex={value === o.id ? 0 : -1}
          className={pill(value === o.id)} onClick={() => onChange(o.id)}
          onKeyDown={(e) => arrowNav(e, i, options.length, (n) => onChange(options[n].id))}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Accordion({ items, flat = false }: { items: Faq[]; flat?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <div key={item.q} className={flat ? '' : 'glass-panel'}>
            <h3>
              <button type="button" id={`${base}b${i}`} aria-expanded={on} aria-controls={`${base}p${i}`} onClick={() => setOpen(on ? null : i)}
                className={`flex w-full items-center justify-between gap-4 py-5 text-left text-base sm:text-lg ${flat ? '' : 'px-5'}`}>
                {item.q}
                <ChevronDown aria-hidden className={`h-5 w-5 shrink-0 text-alpineTeal transition-transform ${on ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <div id={`${base}p${i}`} role="region" aria-labelledby={`${base}b${i}`} hidden={!on} className={`pb-5 text-sm leading-relaxed text-mist-400 ${flat ? '' : 'px-5'}`}>
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" aria-label={`Copy ${label}`} className="rounded p-1.5 text-alpineTeal hover:bg-alpineTeal/10"
      onClick={() => navigator.clipboard?.writeText(text).then(() => { setDone(true); window.setTimeout(() => setDone(false), 1500); }).catch(() => {})}>
      {done ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

export interface Field { name: string; label: string; type?: 'text' | 'email' | 'textarea' | 'select'; options?: string[]; required?: boolean }

/** No server needed: composes a pre-filled email in the visitor's own mail app. */
export function MailForm({ subject, fields, submit }: { subject: string; fields: Field[]; submit: string }) {
  const [message, setMessage] = useState('');
  const base = useId();
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = fields.map((f) => `${f.label}: ${data.get(f.name) ?? ''}`).join('\n');
    setMessage(body);
    window.location.href = `mailto:${conference.chairEmail}?cc=${conference.email}&subject=${encodeURIComponent(`${conference.short}: ${subject}`)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form onSubmit={send} className="space-y-4">
      {fields.map((f) => {
        const id = base + f.name;
        const shared = { id, name: f.name, required: f.required !== false, className: 'field' };
        return (
          <div key={f.name}>
            <label htmlFor={id} className="text-sm font-medium text-mist-50">{f.label}{f.required === false && <span className="text-mist-400"> (optional)</span>}</label>
            {f.type === 'textarea' ? <textarea rows={5} maxLength={1500} {...shared} />
              : f.type === 'select' ? <select {...shared}>{f.options?.map((o) => <option key={o}>{o}</option>)}</select>
              : <input type={f.type ?? 'text'} maxLength={200} {...shared} />}
          </div>
        );
      })}
      <button type="submit" className="btn-primary w-full">{submit}</button>
      <p className="text-xs text-mist-400">This opens a draft in your email app. Nothing is sent until you press send there.</p>
      {message && (
        <p role="status" className="flex items-center gap-2 text-sm text-himalayaGold">
          No draft opened? Copy your message and email it to {conference.chairEmail}. <CopyButton text={message} label="message" />
        </p>
      )}
    </form>
  );
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  return (
    <dialog ref={ref} aria-labelledby={id} onClose={onClose}
      className="dark-zone m-auto max-h-[90vh] w-[min(32rem,calc(100%-2rem))] rounded-2xl border border-alpineTeal/25 bg-canopy-900 p-6 text-mist-200 backdrop:bg-black/70">
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 id={id} className="text-2xl">{title}</h2>
        <button type="button" onClick={onClose} className="btn-outline !min-h-9 !px-3 !py-1">Close</button>
      </div>
      {children}
    </dialog>
  );
}
