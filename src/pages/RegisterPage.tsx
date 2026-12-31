import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import SubpageHero from '../components/layout/SubpageHero';
import { api, jsonBody } from '../data/api';
import { conference, fees } from '../data/icgcetData';

const inputs = [['name', 'Full name', 'text', 120], ['email', 'Email', 'email', 200], ['affiliation', 'Affiliation', 'text', 200], ['country', 'Country', 'text', 80]] as const;

export default function RegisterPage() {
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState('sending');
    setError('');
    try {
      await api('/registrations', jsonBody(data));
      setState('done');
      window.scrollTo({ top: 0 });
    } catch (err) {
      const offline = (err as { status?: number }).status === 0 || err instanceof TypeError;
      setError(offline ? `Online registration is not available right now. Please email ${conference.chairEmail}.` : (err as Error).message);
      setState('idle');
    }
  };
  return (
    <>
      <SubpageHero eyebrow="Attend" title="Register" intro="Send your registration request for ICGCET®-2027, 28–29 April 2027, Kathmandu." />
      <section className="light">
        <div className="mx-auto max-w-3xl px-5 py-16">
          {state === 'done' ? (
            <div role="status" className="glass-panel p-8 text-center">
              <h2 className="text-3xl">Request received</h2>
              <p className="mt-3">The organisers will review it and contact you by email. Your registration is complete once the fee is paid and confirmed.</p>
              <Link to="/attend#payment" className="btn-primary mt-6">See payment options</Link>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
              {inputs.map(([name, label, type, max]) => (
                <label key={name} className="text-sm font-semibold text-mist-50">{label} *<input name={name} type={type} maxLength={max} required className="field" /></label>
              ))}
              <label className="text-sm font-semibold text-mist-50">Category *
                <select name="category" className="field">{[...fees.categories.map((c) => c.name), 'Presenter'].map((c) => <option key={c}>{c}</option>)}</select>
              </label>
              <label className="text-sm font-semibold text-mist-50">Paper ID (authors)<input name="paperId" maxLength={60} className="field" /></label>
              <label className="text-sm font-semibold text-mist-50 sm:col-span-2">Message<textarea name="message" rows={4} maxLength={1500} className="field" /></label>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              {error && <p role="alert" className="font-semibold text-red-600 sm:col-span-2">{error}</p>}
              <div className="sm:col-span-2"><button type="submit" className="btn-primary" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send registration request'}</button></div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
