import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SubpageHero from '../components/layout/SubpageHero';
import { External, Section } from '../components/ui';
import { api, photoUrl, staticCommittee, type Committee, type CommitteeMember } from '../data/api';

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const links = [['website', 'Website'], ['linkedin', 'LinkedIn'], ['github', 'GitHub'], ['scholar', 'Scholar']] as const;

function Details({ m }: { m: CommitteeMember }) {
  return (
    <>
      <p className="font-display text-lg font-bold text-mist-50">{m.name}</p>
      {m.title && <p className="mt-1 text-sm font-medium">{m.title}</p>}
      <p className="mt-1 text-sm text-mist-400">{m.org}</p>
      {m.brief && <p className="mt-2 text-sm leading-relaxed">{m.brief}</p>}
      {links.some(([k]) => m[k]) && (
        <p className="mt-2 flex flex-wrap gap-3 text-sm">
          {links.filter(([k]) => m[k]).map(([k, label]) => <External key={k} href={m[k]}>{label}</External>)}
        </p>
      )}
    </>
  );
}

export default function CommitteePage() {
  const [data, setData] = useState<Committee>(staticCommittee);
  useEffect(() => { api<Committee>('/committee').then(setData).catch(() => {}); }, []);

  return (
    <>
      <SubpageHero eyebrow="Committee" title="Technical Program Committee" intro="The minds behind the programme: researchers and practitioners shaping review quality, technical rigour and programme direction for ICGCET®-2027." />
      <Section eyebrow="People" title="The Minds Behind |the Program" intro="Chairs, speakers, committee members and conveners, by role.">
        <div className="mb-12 flex flex-wrap gap-3">
          <Link to="/committee/apply" className="btn-primary">Apply to join</Link>
          <Link to="/authors" className="btn-outline">Call for papers</Link>
        </div>
        <div className="space-y-14">
          {data.groups.map((group) => {
            const members = data.members.filter((m) => m.group === group);
            if (!members.length) return null;
            // Portrait cards for the chairs and for any group with photos; compact cards otherwise.
            const portraits = /Chair$|Keynote/.test(group) || members.some((m) => m.photo);
            return (
              <div key={group}>
                <h3 className="mb-5 text-2xl">{group}</h3>
                <ul className={portraits ? 'grid gap-x-5 gap-y-9 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3'}>
                  {members.map((m) => portraits ? (
                    <li key={m.id}>
                      <div className="mb-4 flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border border-alpineTeal/20 bg-alpineTeal/10">
                        {m.photo
                          ? <img src={photoUrl(m.photo)} alt={`Portrait of ${m.name}`} loading="lazy" className="h-full w-full object-cover object-top" />
                          : <span aria-hidden className="font-display text-5xl font-bold text-alpineTeal">{initials(m.name)}</span>}
                      </div>
                      <Details m={m} />
                    </li>
                  ) : <li key={m.id} className="glass-panel p-4"><Details m={m} /></li>)}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
