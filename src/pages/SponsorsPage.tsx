import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import SubpageHero from '../components/layout/SubpageHero';
import { Partners } from '../components/home/Sections';
import { MailForm, Section } from '../components/ui';

const tiers = [
  { name: 'Summit', perks: ['Logo on the website and venue backdrop', 'Exhibit table on both days', 'Short address at the inaugural session', 'Complimentary delegate passes'] },
  { name: 'Ridge', perks: ['Logo on the website and venue backdrop', 'Exhibit table on both days', 'Complimentary delegate passes'] },
  { name: 'Base Camp', perks: ['Logo on the website', 'Acknowledgement in the conference folder'] },
];

export default function SponsorsPage() {
  return (
    <>
      <SubpageHero eyebrow="Partners and sponsorship" title="Sponsors" intro="Support green computing research and meet the people doing it." />
      <Section eyebrow="Packages" title="Sponsorship tiers" intro="Proposed packages. Pricing and final benefits are agreed with the organisers.">
        <div className="grid gap-5 md:grid-cols-3">
          {tiers.map((t) => (
            <article key={t.name} className="glass-panel flex flex-col p-7">
              <h3 className="text-2xl">{t.name}</h3><p className="eyebrow mt-1">Price on request</p>
              <ul className="my-6 flex-1 space-y-2.5 text-sm">{t.perks.map((p) => <li key={p} className="flex gap-2.5"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-emeraldBrand-500" />{p}</li>)}</ul>
              <Link to="/sponsors#inquiry" className="btn-outline">Enquire about {t.name}</Link>
            </article>
          ))}
        </div>
      </Section>
      <Section eyebrow="Current partners" title="Publisher, indexing partners and technical co-sponsors"><Partners /></Section>
      <Section id="inquiry" eyebrow="Get involved" title="Become a sponsor">
        <div className="glass-panel max-w-xl p-6">
          <MailForm subject="Sponsorship enquiry" submit="Prepare enquiry email" fields={[
            { name: 'name', label: 'Your name' }, { name: 'org', label: 'Organisation' }, { name: 'email', label: 'Email', type: 'email' },
            { name: 'tier', label: 'Package of interest', type: 'select', options: [...tiers.map((t) => t.name), 'Not sure yet'] },
            { name: 'message', label: 'Message', type: 'textarea', required: false },
          ]} />
        </div>
      </Section>
    </>
  );
}
