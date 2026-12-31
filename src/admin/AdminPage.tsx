import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarDays, ClipboardList, ExternalLink, Handshake, LogOut, Mic, Users } from 'lucide-react';
import { api, jsonBody, type AdminData } from '../data/api';
import ContentPanel from './ContentPanel';
import RegistrationsPanel from './RegistrationsPanel';
import TpcPanel from './TpcPanel';
import type { Run } from './shared';

const nav = [
  { id: 'tpc', label: 'TPC applications', note: 'Review committee applications', Icon: Users },
  { id: 'registrations', label: 'Registrations', note: 'Conference attendees', Icon: ClipboardList },
  { id: 'speakers', label: 'Speakers', note: 'Keynotes & profiles', Icon: Mic },
  { id: 'sessions', label: 'Sessions', note: 'Agenda & schedule', Icon: CalendarDays },
  { id: 'sponsors', label: 'Sponsors', note: 'Partners & logos', Icon: Handshake },
] as const;

const Brand = ({ name }: { name?: string }) => (
  <div>
    <p className="font-display text-2xl font-bold text-white">ICGCET<span className="text-alpineTeal">.</span></p>
    <p className="break-words text-sm font-bold uppercase tracking-[0.16em] text-slate-400">{name ? <>Admin : <span className="text-white">{name}</span></> : 'Admin sign in'}</p>
  </div>
);

function Login({ onDone }: { onDone: () => void }) {
  const [error, setError] = useState('');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await api('/admin/login', jsonBody(Object.fromEntries(new FormData(e.currentTarget))));
      onDone();
    } catch (err) { setError((err as Error).message); }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-canopy-900 p-5">
      <form onSubmit={submit} className="w-full max-w-sm space-y-5 rounded-2xl border border-white/10 bg-white/5 p-8 text-slate-300">
        <Brand />
        <p className="text-sm">For authorised organisers only.</p>
        <label className="block text-sm font-bold text-white">Your name
          <input name="name" required maxLength={60} autoFocus autoComplete="name" className="mt-1 block w-full rounded-lg border border-slate-600 bg-white px-3 py-2.5 text-slate-900" />
        </label>
        <label className="block text-sm font-bold text-white">Password
          <input name="password" type="password" required autoComplete="current-password" className="mt-1 block w-full rounded-lg border border-slate-600 bg-white px-3 py-2.5 text-slate-900" />
        </label>
        {error && <p role="alert" className="text-sm font-bold text-amber-300">{error}</p>}
        <button className="w-full rounded-lg bg-emeraldBrand-500 py-2.5 font-bold text-onbrand hover:bg-emeraldBrand-600">Sign in</button>
        <p className="text-xs text-slate-400">The password is in the file server-data/admin-password.txt, unless your host sets ADMIN_PASSWORD.</p>
        <Link to="/" className="block text-center text-sm underline">Back to the website</Link>
      </form>
    </div>
  );
}

export default function AdminPage() {
  const view = useLocation().pathname.split('/')[2] || 'tpc';
  const [data, setData] = useState<AdminData | null>(null);
  const [error, setError] = useState('');
  const [signedOut, setSignedOut] = useState(false);

  const load = useCallback(async () => {
    try {
      setData(await api<AdminData>('/admin/data'));
      setSignedOut(false);
      setError('');
    } catch (err) {
      if ((err as { status?: number }).status === 401) { setData(null); setSignedOut(true); }
      else setError((err as Error).message);
    }
  }, []);
  useEffect(() => { document.title = 'Admin | ICGCET®-2027'; load(); }, [load]);
  // New requests show up without pressing anything.
  useEffect(() => {
    if (!data) return;
    const timer = window.setInterval(load, 20_000);
    return () => window.clearInterval(timer);
  }, [data, load]);

  const run: Run = async (work) => {
    try { await work(); await load(); return true; }
    catch (err) {
      if ((err as { status?: number }).status === 401) await load();
      else window.alert((err as Error).message);
      return false;
    }
  };

  if (signedOut) return <Login onDone={load} />;
  if (!data) return (
    <div className="flex min-h-screen items-center justify-center bg-canopy-900 p-6 text-slate-300">
      {error
        ? <div className="max-w-md space-y-4"><Brand /><p role="alert">The admin panel needs the website's server. In the project folder run <code>npm run dev</code>, then open <code>http://localhost:5173/admin</code>. A single HTML preview or static hosting cannot run it.</p><Link to="/" className="underline">Back to the website</Link></div>
        : <p role="status">Loading…</p>}
    </div>
  );

  const waiting: Record<string, number> = { tpc: data.applications.filter((a) => a.status === 'pending').length, registrations: data.registrations.filter((r) => r.status === 'pending').length };

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <aside className="flex shrink-0 flex-col gap-1.5 bg-canopy-900 p-4 text-slate-300 md:sticky md:top-0 md:h-screen md:w-72 md:overflow-y-auto">
        <div className="px-2 py-3"><Brand name={data.adminName} /></div>
        <p className="px-2 pb-1 pt-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Manage</p>
        <nav aria-label="Admin sections" className="space-y-1.5">
          {nav.map(({ id, label, note, Icon }) => (
            <Link key={id} to={`/admin/${id}`} aria-current={view === id ? 'page' : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-3 ${view === id ? 'bg-alpineTeal/15 text-white' : 'hover:bg-white/5'}`}>
              <Icon aria-hidden className={`h-5 w-5 shrink-0 ${view === id ? 'text-alpineTeal' : 'text-slate-500'}`} />
              <span className="flex-1"><span className="block font-bold">{label}</span><span className="block text-xs text-slate-400">{note}</span></span>
              {waiting[id] > 0 && <span className="rounded-full bg-emeraldBrand-500 px-2 py-0.5 text-xs font-bold text-onbrand">{waiting[id]}<span className="sr-only"> waiting</span></span>}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-1 border-t border-white/10 pt-3 text-sm font-bold">
          <button type="button" className="flex items-center gap-3 px-3 py-2 hover:text-white" onClick={() => run(() => api('/admin/logout', { method: 'POST' }))}><LogOut aria-hidden className="h-4 w-4" />Sign out</button>
          <Link to="/" className="flex items-center gap-3 px-3 py-2 hover:text-white"><ExternalLink aria-hidden className="h-4 w-4" />View public site</Link>
        </div>
      </aside>
      <div className="light min-w-0 flex-1 !bg-slate-50 p-4 sm:p-10">
        {error && <p role="alert" className="mb-4 font-bold text-red-700">{error}</p>}
        {view === 'registrations' ? <RegistrationsPanel data={data} run={run} />
          : view === 'speakers' || view === 'sessions' || view === 'sponsors' ? <ContentPanel key={view} kind={view} data={data} run={run} />
          : <TpcPanel data={data} run={run} />}
      </div>
    </div>
  );
}
