import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { conference, photos, tracks } from '../../data/icgcetData';
import { useCountdown } from '../../hooks/useCountdown';
import Picture from '../ui/Art';

function Countdown() {
  const t = useCountdown(conference.countdownTarget);
  if (t.done) return null;
  return (
    <p role="timer" aria-label={`${t.days} days until the conference opens`} className="eyebrow mt-7 !text-mist-200">
      <span aria-hidden>{t.days} days · {t.hours} hrs · {t.minutes} min · {String(t.seconds).padStart(2, '0')} sec to go</span>
    </p>
  );
}

export default function HeroSection() {
  const meta = [
    { label: 'Venue', value: 'Hotel Himalaya, Kathmandu' },
    { label: 'Dates', value: conference.dates },
    { label: 'Paper submission', value: '15 January 2027', badge: Date.now() < Date.parse('2027-02-10') ? 'Early bird open' : '' },
  ];
  return (
    <>
      <section className="dark-zone relative flex min-h-screen items-center overflow-hidden">
        <Picture scene="hall" sides src={photos.hero} className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-canopy-950/70 via-canopy-950/30 to-canopy-950/75" />
        <motion.div className="wrap relative pb-14 pt-32 text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-sm uppercase tracking-[0.32em] sm:text-xl">12th International Conference · Green Computing</p>
          <h1 className="mt-4 font-poster text-[5.5rem] leading-none tracking-normal sm:text-[11rem] lg:text-[13rem]">ICGCET</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-loose sm:text-2xl sm:leading-loose">
            The <strong className="text-mist-50">international forum</strong> where researchers, engineers and students advance <strong className="text-mist-50">green computing and engineering technologies</strong>.
          </p>
          <div aria-hidden className="mx-auto mt-8 h-0.5 w-20 bg-alpineTeal" />
          <div className="mt-8 flex flex-wrap justify-center gap-5">
            <Link to="/register" className="btn-primary uppercase tracking-[0.14em] sm:px-14 sm:py-5">Register now</Link>
            <Link to="/authors" className="btn-outline !rounded-none uppercase tracking-[0.22em] !font-medium sm:px-12 sm:py-5">Submit a paper</Link>
          </div>
          <Countdown />
          <dl className="mx-auto mt-10 grid max-w-4xl border-t border-white/15 pt-8 sm:grid-cols-3 sm:divide-x sm:divide-white/15">
            {meta.map((m) => (
              <div key={m.label} className="px-4 py-3">
                <dt className="eyebrow">{m.label}</dt>
                <dd className="mt-2 text-lg text-mist-50">{m.value}</dd>
                {m.badge && <dd className="mt-3 inline-block border border-alpineTeal/50 px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-alpineTeal">{m.badge}</dd>}
              </div>
            ))}
          </dl>
        </motion.div>
      </section>
      <div className="light marquee overflow-hidden !bg-canopy-900 py-6">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} aria-label={copy === 0 ? 'Research tracks' : undefined} className="marquee-copy flex shrink-0 flex-wrap motion-safe:flex-nowrap">
              {tracks.map((t) => (
                <li key={t.id} className="flex items-center whitespace-nowrap font-poster text-xl uppercase tracking-[0.3em] text-mist-400">
                  <span className="px-10">{t.short}</span><span aria-hidden className="h-2 w-2 bg-alpineTeal/60" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
