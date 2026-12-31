import { FileText, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import SubpageHero from '../components/layout/SubpageHero';
import { Journals, Milestones } from '../components/home/Sections';
import { Accordion, External, Section } from '../components/ui';
import { cfpTopics, conference, fees, links } from '../data/icgcetData';

export default function AuthorsPage() {
  const steps = [
    ['Prepare', `Use the Word paper format template. Up to ${fees.pageLimit} pages including figures, tables and references; USD ${fees.extraPage} per extra page.`],
    ['Anonymise', 'Papers are blind reviewed, so remove names, affiliations and other identifying details.'],
    ['Submit', 'Upload the full paper through EasyChair.'],
    ['Review', '2–3 reviewers assess novel contribution, key strengths, areas of improvement, and presentation and organisation of the research.'],
    ['Register', 'After acceptance, pay the fee and fill in the Registration-Copyright Form.'],
    ['Send final files', `Email the payment receipt and the revised paper (Word and PDF) to ${conference.email} and ${conference.chairEmail}.`],
  ];
  return (
    <>
      <SubpageHero eyebrow="Call for papers" title="Authors" intro="Theme: Emerging Topics in Engineering and Technology. Original manuscripts are invited for ICGCET®-2027." />
      <Section id="guidelines" eyebrow="Guidelines" title="From draft to final paper">
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => <li key={t} className="glass-panel p-6"><span className="font-mono text-alpineTeal">0{i + 1}</span><h3 className="mt-3 text-lg">{t}</h3><p className="mt-2 break-words text-sm leading-relaxed text-mist-400">{d}</p></li>)}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          <External href={links.submission} className="btn-primary"><Upload aria-hidden className="h-4 w-4" />Submission portal (EasyChair)</External>
          <External href={links.submission} className="btn-outline"><FileText aria-hidden className="h-4 w-4" />Paper format template</External>
        </div>
        <p className="mt-3 text-sm text-mist-400">Both buttons open the official submission page, which hosts the EasyChair link and the template.</p>
      </Section>
      <Section id="topics" eyebrow="Topics" title="Call for papers topics" intro="Papers are welcome on any of these topics, alongside the ten research tracks.">
        <Accordion items={cfpTopics.map((c) => ({ q: c.title, a: c.topics.join(' · ') }))} />
        <Link to="/tracks" className="link mt-6">See the 10 research tracks →</Link>
      </Section>
      <Section id="dates" eyebrow="Timeline" title="Important dates"><div className="max-w-xl"><Milestones /></div></Section>
      <Section eyebrow="Publication" title="Where accepted papers go"><Journals /></Section>
    </>
  );
}
