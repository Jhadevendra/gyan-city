import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SubpageHero from '../components/layout/SubpageHero';
import { api } from '../data/api';
import { conference, tracks } from '../data/icgcetData';

const Block = ({ title, note, children }: { title: string; note?: string; children: ReactNode }) => (
  <fieldset className="border-b border-alpineTeal/15 pb-10">
    <legend className="mb-1 border-l-4 border-alpineTeal pl-4 font-display text-2xl font-bold text-mist-50">{title}</legend>
    {note && <p className="pl-5 text-sm text-mist-400">{note}</p>}
    <div className="mt-6 grid gap-5 md:grid-cols-2">{children}</div>
  </fieldset>
);

function Input({ name, label, type = 'text', required = false, placeholder, rows, max = 200 }: { name: string; label: string; type?: string; required?: boolean; placeholder?: string; rows?: number; max?: number }) {
  const props = { id: name, name, required, placeholder, maxLength: max, className: 'field' };
  return (
    <div className={rows ? 'md:col-span-2' : ''}>
      <label htmlFor={name} className="text-sm font-semibold text-mist-50">{label}{required ? ' *' : ''}</label>
      {rows ? <textarea rows={rows} {...props} /> : <input type={type} {...props} />}
    </div>
  );
}

export default function ApplyPage() {
  const [online, setOnline] = useState<boolean | null>(null);
  const [expertise, setExpertise] = useState<string[]>([]);
  const [preview, setPreview] = useState('');
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  useEffect(() => { api('/committee').then(() => setOnline(true)).catch(() => setOnline(false)); }, []);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  const toggle = (t: string) => setExpertise((list) => (list.includes(t) ? list.filter((x) => x !== t) : [...list, t]));
  const choose = (file?: File) => {
    setConsent(false);
    setError('');
    if (file && file.size > 5 * 1024 * 1024) { setError('The photo must be 5 MB or smaller.'); setPreview(''); return; }
    setPreview(file ? URL.createObjectURL(file) : '');
  };
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!expertise.length) return setError('Select at least one area of expertise.');
    if (!preview) return setError('Choose a profile headshot.');
    const data = new FormData(e.currentTarget);
    data.set('expertise', JSON.stringify(expertise));
    setState('sending');
    setError('');
    try {
      await api('/applications', { method: 'POST', body: data });
      setState('done');
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError((err as Error).message);
      setState('idle');
    }
  };

  return (
    <>
      <SubpageHero eyebrow="Apply" title="Join the TPC" intro="Help shape the scientific programme for ICGCET®-2027. We welcome reviewers and contributors across green computing and engineering technologies." />
      <section className="light">
        <div className="mx-auto max-w-4xl px-5 py-16">
          {state === 'done' ? (
            <div role="status" className="glass-panel p-8 text-center">
              <h2 className="text-3xl">Application received</h2>
              <p className="mt-3">Thank you. The committee will review it, and your profile appears on the TPC page only after it is approved.</p>
              <Link to="/committee" className="btn-primary mt-6">View the committee</Link>
            </div>
          ) : online === false ? (
            <div className="glass-panel p-8">
              <h2 className="text-2xl">Online applications are not available here</h2>
              <p className="mt-3">Please email your name, affiliation, expertise and a headshot to <a className="link" href={`mailto:${conference.chairEmail}?subject=${encodeURIComponent('TPC application, ' + conference.short)}`}>{conference.chairEmail}</a>.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-10">
              <Block title="Personal information" note="Basic details so the committee can evaluate your profile.">
                <Input name="name" label="Full name" required placeholder="Dr. Jane Doe" max={120} />
                <Input name="email" label="Email (not published)" type="email" required placeholder="jane@university.edu" />
                <Input name="affiliation" label="Affiliation" required placeholder="University or company" />
                <Input name="title" label="Title / role" required placeholder="Associate Professor" max={120} />
              </Block>
              <Block title="Areas of expertise" note="Select all that apply.">
                <div className="flex flex-wrap gap-2 md:col-span-2">
                  {[...tracks.map((t) => t.title), 'Other'].map((t) => (
                    <button key={t} type="button" aria-pressed={expertise.includes(t)} onClick={() => toggle(t)}
                      className={`rounded-xl border px-4 py-2.5 text-left text-sm ${expertise.includes(t) ? 'border-emeraldBrand-500 bg-emeraldBrand-500 text-onbrand' : 'border-alpineTeal/25'}`}>{t}</button>
                  ))}
                </div>
              </Block>
              <Block title="Experience">
                <Input name="experience" label="Reviewing / PC experience" required rows={5} max={3000} placeholder="Your experience reviewing for conferences or journals" />
                <Input name="publications" label="Notable publications" rows={3} max={2000} placeholder="2 to 3 relevant publications" />
                <Input name="motivation" label="Motivation" required rows={5} max={3000} placeholder="Why do you want to join the TPC for ICGCET-2027?" />
              </Block>
              <Block title="Online profiles" note="Optional links to help verify your work. Approved members' links are published.">
                <Input name="website" label="Website" type="url" placeholder="https://" />
                <Input name="linkedin" label="LinkedIn" type="url" placeholder="https://linkedin.com/in/..." />
                <Input name="github" label="GitHub" type="url" placeholder="https://github.com/..." />
                <Input name="scholar" label="Google Scholar" type="url" placeholder="https://scholar.google.com/..." />
              </Block>
              <Block title="Profile headshot" note="A clear head-and-shoulders photo of yourself: JPG, PNG, WebP or GIF, up to 5 MB.">
                <div className="flex flex-wrap items-center gap-6 md:col-span-2">
                  <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-xl border border-alpineTeal/25 text-sm text-mist-400">
                    {preview ? <img src={preview} alt="Headshot preview" className="h-full w-full object-cover" /> : 'Preview'}
                  </div>
                  <div>
                    <label htmlFor="photo" className="text-sm font-semibold text-mist-50">Headshot image *</label>
                    <input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="mt-2 block text-sm" onChange={(e) => choose(e.target.files?.[0])} />
                  </div>
                </div>
                <label className="flex gap-3 text-sm md:col-span-2">
                  <input type="checkbox" name="consent" value="yes" required disabled={!preview} checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                  I confirm this is a recent headshot of me, and that my name, role, affiliation, photo and profile links may be shown on the public TPC page if approved.
                </label>
              </Block>
              {/* hidden from people; bots that fill it are ignored */}
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              {error && <p role="alert" className="font-semibold text-red-600">{error}</p>}
              <button type="submit" className="btn-primary" disabled={state === 'sending' || online === null}>{state === 'sending' ? 'Submitting…' : 'Submit application'}</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
