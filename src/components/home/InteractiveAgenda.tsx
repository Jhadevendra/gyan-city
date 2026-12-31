import { useState } from 'react';
import { agendaDays, committee, links } from '../../data/icgcetData';
import { useContent } from '../../data/api';
import { External, Tabs } from '../ui';

const chairs = committee.find((g) => g.group === 'General Chair')?.members ?? [];

export default function InteractiveAgenda() {
  const [day, setDay] = useState(agendaDays[0].id);
  const sessions = useContent().sessions.filter((s) => s.day === day);
  return (
    <>
      <Tabs underline idBase="agenda" label="Conference day" value={day} onChange={setDay} options={agendaDays.map((d) => ({ id: d.id, label: d.label }))} />
      <p className="mt-5 text-sm text-mist-400">Draft outline: times, rooms and session chairs are to be confirmed (<External href={links.schedulePdf}>schedule PDF</External>). Nepal Time, UTC+5:45.</p>
      <div id="agenda-panel" role="tabpanel" aria-labelledby={`agenda-tab-${day}`}>
        <ol>
          {sessions.map((s) => (
            <li key={s.id} className="grid gap-3 py-10 md:grid-cols-[18rem_1fr]">
              <div>
                <p className="font-display text-xl font-semibold text-mist-50">{s.slot}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-alpineTeal">{s.type}</p>
              </div>
              <div>
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-3 text-mist-400">{s.detail}</p>
                {s.title.startsWith('Inaugural') && (
                  <ul className="mt-5 space-y-3">
                    {chairs.map((c) => (
                      <li key={c.name} className="flex items-center gap-4">
                        <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-canopy-800 text-sm font-bold text-alpineTeal">{c.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
                        <span><span className="font-medium text-mist-50">{c.name}</span> <span className="text-sm text-mist-400">General Chair · {c.org}</span></span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
