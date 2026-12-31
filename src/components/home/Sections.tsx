import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { conference, dates, journals, photos } from '../../data/icgcetData';
import { photoUrl, useContent } from '../../data/api';
import Picture from '../ui/Art';
import { External, Reveal } from '../ui';

const statList = [['10', 'Research tracks in green computing'], ['2', 'Days of keynotes and paper sessions'], ['12th', 'Edition of the ICGCET® series'], ['2–3', 'Blind peer reviewers per paper']];

export function Stats() {
  return (
    <dl className="grid grid-cols-2 gap-4">
      {statList.map(([v, l]) => (
        <div key={l} className="glass-panel flex flex-col-reverse p-5">
          <dt className="mt-1 text-sm text-mist-400">{l}</dt>
          <dd className="font-display text-4xl font-bold text-alpineTeal">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function StatsBand() {
  return (
    <div className="dark-zone">
      <div style={{ background: 'linear-gradient(rgb(var(--band)) 62%, rgb(var(--bg)))' }} className="pb-28 pt-20">
        <dl className="wrap grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/30" style={{ color: 'rgb(var(--on-band))' }}>
          {statList.map(([v, l]) => (
            <div key={l} className="flex flex-col-reverse justify-end lg:px-8 lg:first:pl-0">
              <dt className="mt-3 text-base">{l}</dt>
              <dd className="font-display text-7xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

const Actions = ({ primary, to, more, moreTo }: { primary: string; to: string; more: string; moreTo: string }) => (
  <div className="mt-14 flex flex-wrap items-center justify-center gap-8">
    <Link to={to} className="btn-primary">{primary}</Link>
    <Link to={moreTo} className="quiet-link">{more}<ArrowRight aria-hidden className="h-4 w-4" /></Link>
  </div>
);
export { Actions };

export function WhyAttend() {
  const { speakers } = useContent();
  const cards = [
    ['Expert Keynotes', `Talks from ${speakers.length} invited speakers in universities and industry, spanning computing, engineering and security.`],
    ['Journal Pathway', 'Accepted papers are submitted to Scopus/ESCI and DOAJ indexed journals, after blind review by two to three reviewers.'],
    ['Best Paper Award', 'One paper receives a USD 500 prize. Every author also receives a certificate and the proceedings booklet.'],
    ['Networking & Community', 'Meet researchers, engineers and students over the welcome reception, lunches and coffee, and plan future collaboration.'],
  ];
  return (
    <>
      <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-canopy-900 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([t, d], i) => (
          <article key={t} className="border-b border-r border-white/10 p-8 transition-colors hover:bg-canopy-800 sm:p-10">
            <span className="grid h-14 w-14 place-items-center rounded-xl bg-alpineTeal/15 font-bold text-alpineTeal">0{i + 1}</span>
            <h3 className="mt-10 text-xl">{t}</h3>
            <p className="mt-4 text-sm leading-7 text-mist-400">{d}</p>
          </article>
        ))}
      </div>
      <Actions primary="Reserve your spot" to="/attend" more="View the full schedule" moreTo="/schedule" />
    </>
  );
}

const initials = (name: string) => name.replace(/^(Prof|Mr|Dr)\s+/, '').split(' ').filter(Boolean).map((w) => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('');

export function SpeakerGrid({ limit }: { limit?: number }) {
  const { speakers } = useContent();
  return (
    <div className="grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
      {speakers.slice(0, limit).map((s) => (
        <Reveal key={s.id}>
          <article>
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-canopy-800 to-canopy-900">
              {s.photo ? <img src={photoUrl(s.photo)} alt={s.name} loading="lazy" className="h-full w-full object-cover" /> : (
                <>
                  <svg aria-hidden viewBox="0 0 300 400" className="absolute inset-0 h-full w-full text-alpineTeal" fill="currentColor"><circle cx="150" cy="150" r="66" opacity=".14" /><path d="M30 400c6-105 56-150 120-150s114 45 120 150z" opacity=".14" /></svg>
                  <span aria-hidden className="absolute inset-x-0 top-[31%] text-center font-poster text-6xl text-alpineTeal">{initials(s.name)}</span>
                </>
              )}
            </div>
            <h3 className="mt-7 text-xl">{s.name}</h3>
            <p className="mt-2 text-sm leading-relaxed">{s.org}</p>
            {s.brief && <p className="mt-2 text-sm leading-relaxed text-mist-400">{s.brief}</p>}
            {s.url && <External href={s.url} className="link mt-3 text-sm">Read bio<span className="sr-only"> of {s.name}</span></External>}
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function PhotoBanner() {
  return (
    <div className="dark-zone relative flex min-h-72 items-center overflow-hidden">
      <Picture scene="crowd" src={photos.banner} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/15" />
      <div className="wrap relative py-16"><p className="max-w-3xl text-2xl leading-relaxed text-white sm:text-4xl sm:leading-snug">Join us at ICGCET for research tracks, keynotes and networking with researchers and builders in Kathmandu.</p></div>
    </div>
  );
}

export function VenueSpotlight({ map = false }: { map?: boolean }) {
  const rows = [['Dates', conference.dates], ['Format', 'In person, two days'], ['Address', `${conference.venue}, ${conference.address}`]];
  return (
    <div className="light">
      {map ? <iframe title={`Map showing ${conference.venue}`} src={conference.mapsEmbed} loading="lazy" className="h-96 w-full" />
        : (
          <div className="relative flex min-h-[26rem] items-end overflow-hidden sm:min-h-[36rem]">
            <Picture scene="city" src={photos.venue} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
            <div className="dark-zone wrap relative !bg-transparent pb-14">
              <p className="eyebrow !text-white">Location</p>
              <div className="rule mt-4" />
              <h2 className="mt-5 text-4xl !text-white sm:text-7xl">Hotel Himalaya,<br /><span className="text-alpineTeal">Kathmandu</span></h2>
            </div>
          </div>
        )}
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 md:gap-28">
        <div>
          <p className="text-lg leading-loose text-mist-400">ICGCET®-2027 meets at Hotel Himalaya on Kupondole Height, in a capital city known for its temples and Durbar Squares. Two days of keynotes, paper presentations and conversations.</p>
          <div className="mt-8 flex flex-wrap items-center gap-8">
            <External href={conference.mapsUrl} className="btn-primary">Get directions<ArrowUpRight aria-hidden className="h-4 w-4" /></External>
            <Link to="/register" className="quiet-link">Complete registration<ArrowRight aria-hidden className="h-4 w-4" /></Link>
          </div>
        </div>
        <dl className="space-y-8">
          {rows.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-3"><dt className="eyebrow">{k}</dt><dd className="text-right text-mist-50">{v}</dd></div>)}
        </dl>
      </div>
    </div>
  );
}

export function Milestones() {
  return (
    <ol className="space-y-8">
      {dates.map((d, i) => (
        <li key={d.label} className="flex gap-6">
          <span aria-hidden className={`mt-2 h-3 w-3 shrink-0 rounded-full ${i === dates.length - 1 ? 'bg-alpineTeal' : 'bg-mist-400/30'}`} />
          <div>
            <p className="text-mist-400">{d.label}</p>
            <p className={`mt-1 font-display text-lg font-semibold ${i === dates.length - 1 ? 'text-alpineTeal' : 'text-mist-50'}`}>{d.iso ? <time dateTime={d.iso}>{d.value}</time> : d.value}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Journals() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {journals.map((j) => (
        <Reveal key={j.name}>
          <article className="glass-panel h-full p-6">
            <p className="inline-block rounded border border-himalayaGold/60 px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-himalayaGold">{j.badge}</p>
            <h3 className="mt-4 text-lg leading-snug">{j.name}</h3>
            <p className="mt-2 text-sm text-mist-400">Accepted papers will be submitted to this journal.</p>
            <External href={j.url} className="link mt-4 text-sm">{j.link}</External>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function Partners() {
  const { sponsors } = useContent();
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {sponsors.map((p) => {
        const box = 'glass-panel flex h-full min-h-20 items-center justify-center p-4 text-center font-display text-sm font-bold text-mist-50 hover:border-alpineTeal';
        const inner = p.photo ? <img src={photoUrl(p.photo)} alt={p.name} className="max-h-14 max-w-full rounded bg-white object-contain p-1" /> : p.name;
        return <li key={p.id}>{p.url ? <External href={p.url} className={box}>{inner}</External> : <div className={box}>{inner}</div>}</li>;
      })}
    </ul>
  );
}
