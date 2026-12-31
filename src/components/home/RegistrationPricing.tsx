import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { fees } from '../../data/icgcetData';
import { RadioToggle } from '../ui';

export default function RegistrationPricing({ full = false }: { full?: boolean }) {
  const [rate, setRate] = useState<string>(() => (Date.now() < Date.parse(fees.earlyBirdEnds) ? 'early' : 'regular'));
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-lg text-mist-400">Early bird pricing before <strong className="text-mist-50">10 February 2027</strong></p>
        <RadioToggle label="Registration period" value={rate} onChange={setRate} options={[{ id: 'early', label: 'Early bird' }, { id: 'regular', label: 'Regular' }]} />
      </div>
      <div className="mt-14 grid gap-16 md:grid-cols-2 md:gap-28 md:px-10">
        {fees.categories.map((c, i) => (
          <div key={c.name} className="flex flex-col">
            <h3 className="text-xl">{c.name}</h3>
            <p className="mt-1 text-sm text-mist-400">{c.who}</p>
            <p className="mt-8 flex items-baseline gap-4" aria-live="polite">
              <span className="font-display text-7xl font-bold text-mist-50 sm:text-8xl">${rate === 'early' ? c.early : c.regular}</span>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-alpineTeal">{rate === 'early' ? 'Early bird' : 'Regular'}</span>
            </p>
            <dl className="mt-10 grid grid-cols-2 text-center">
              {([['early', 'Before 10 Feb', c.early], ['regular', 'After 10 Feb', c.regular]] as const).map(([id, label, value]) => (
                <div key={id}>
                  <dt className={`text-xs uppercase tracking-[0.18em] ${rate === id ? 'text-alpineTeal' : 'text-mist-400'}`}>{label}</dt>
                  <dd className="mt-2 font-display text-xl font-bold text-mist-50">${value}</dd>
                </div>
              ))}
            </dl>
            <ul className="my-10 flex-1 space-y-4">
              {c.includes.map((x) => <li key={x} className="flex gap-4"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-alpineTeal" />{x}</li>)}
            </ul>
            {full ? <Link to="/register" className={i === 0 ? 'btn-primary !rounded-full' : 'btn-outline !rounded-full'}>Complete registration</Link>
              : <Link to="/register" className={i === 0 ? 'btn-primary !rounded-full' : 'btn !rounded-full text-mist-50 hover:text-alpineTeal'}>Complete registration<ArrowRight aria-hidden className="h-4 w-4" /></Link>}
          </div>
        ))}
      </div>
      {!full && <p className="mt-16 text-center"><Link to="/attend#rates" className="quiet-link uppercase tracking-[0.2em]">Compare all rates & deadlines<ArrowRight aria-hidden className="h-4 w-4" /></Link></p>}
    </>
  );
}
