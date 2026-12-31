import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { tracks } from '../../data/icgcetData';
import { Tabs } from '../ui';

const clusters = ['All', ...Array.from(new Set(tracks.map((t) => t.cluster)))];

export default function TracksExplorer({ expanded = false }: { expanded?: boolean }) {
  const [cluster, setCluster] = useState('All');
  const [open, setOpen] = useState<string | null>(null);
  const shown = tracks.filter((t) => cluster === 'All' || t.cluster === cluster);
  const list = (
    <div className="grid items-start gap-x-24 md:grid-cols-2">
      {shown.map((t) => {
        const on = expanded || open === t.id;
        const head = (
          <>
            <span className="w-8 shrink-0 pt-1 text-sm font-normal text-mist-400">{t.id}</span>
            <span className="flex-1">{t.title}</span>
          </>
        );
        return (
          <article key={t.id} id={`track-${t.id}`} className="py-6">
            <h3 className="text-lg font-semibold leading-snug sm:text-xl">
              {expanded ? <span className="flex gap-6">{head}</span> : (
                <button type="button" className="flex w-full gap-6 text-left" aria-expanded={on} aria-controls={`focus-${t.id}`} onClick={() => setOpen(on ? null : t.id)}>
                  {head}<ChevronDown aria-hidden className={`mt-1 h-5 w-5 shrink-0 text-mist-400 transition-transform ${on ? 'rotate-180' : ''}`} />
                </button>
              )}
            </h3>
            <div id={`focus-${t.id}`} hidden={!on} className="ml-14 mt-3 text-sm leading-relaxed">
              <p className="text-mist-400">{t.summary}</p>
              <p className="mt-3 font-medium text-alpineTeal">{t.cluster}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 marker:text-alpineTeal">{t.focus.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </article>
        );
      })}
    </div>
  );
  if (!expanded) return list;
  return (
    <>
      <Tabs idBase="tracks" label="Filter tracks by domain" value={cluster} onChange={setCluster} options={clusters.map((c) => ({ id: c, label: c }))} />
      <div id="tracks-panel" role="tabpanel" aria-labelledby={`tracks-tab-${cluster}`} className="mt-6">{list}</div>
    </>
  );
}
