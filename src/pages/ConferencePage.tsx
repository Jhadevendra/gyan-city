import { Link } from 'react-router-dom';
import SubpageHero from '../components/layout/SubpageHero';
import { Journals, Stats } from '../components/home/Sections';
import { Section } from '../components/ui';
import { heritage, sisterSeries } from '../data/icgcetData';

export default function ConferencePage() {
  return (
    <>
      <SubpageHero eyebrow="About ICGCET" title="About the conference" intro="The 12th International Conference on Green Computing and Engineering Technologies, 28–29 April 2027, Hotel Himalaya, Kathmandu." />
      <Section eyebrow="Overview" title="Our purpose">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4 leading-relaxed">
            <p>The main objective of ICGCET®-2027 is to present research from different areas of science and technology. It is a platform for researchers and scientists across the world to exchange experiences and results about all aspects of electronics and information technology, and to establish professional relations for future collaboration.</p>
            <p>The conference promotes the work of researchers, engineers, students and scientists on advances in electronic and computer systems, asking what more can be done with existing technology. These systems play an important role in future innovation and offer a very wide area for research.</p>
          </div>
          <Stats />
        </div>
      </Section>
      <Section eyebrow="Heritage" title="Twelve editions around the world">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {heritage.map((h) => <li key={h.place} className={`glass-panel p-4 ${h.years === '2027' ? '!border-emeraldBrand-500' : ''}`}><p className="font-mono text-sm text-alpineTeal">{h.years}</p><p className="mt-1 font-display font-bold text-mist-50">{h.place}</p></li>)}
        </ul>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {sisterSeries.map((s) => <article key={s.name} className="glass-panel p-6"><p className="eyebrow">Sister conference by Gyancity</p><h3 className="mt-2 text-xl">{s.name}</h3><p className="mt-2 text-sm text-mist-400">{s.editions}</p></article>)}
        </div>
      </Section>
      <Section id="indexing" eyebrow="Publication" title="Indexing and journals"><Journals /></Section>
      <Section id="committee" eyebrow="People" title="Organising and technical committees">
        <div className="flex flex-wrap gap-3">
          <Link to="/committee" className="btn-primary">View the committee</Link>
          <Link to="/committee/apply" className="btn-outline">Apply to join the TPC</Link>
        </div>
      </Section>
    </>
  );
}
