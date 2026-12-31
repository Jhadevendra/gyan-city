import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import TracksExplorer from '../components/home/TracksExplorer';
import InteractiveAgenda from '../components/home/InteractiveAgenda';
import RegistrationPricing from '../components/home/RegistrationPricing';
import { Actions, Journals, Milestones, Partners, PhotoBanner, SpeakerGrid, StatsBand, VenueSpotlight, WhyAttend } from '../components/home/Sections';
import { Accordion, Heading, Reveal, Section } from '../components/ui';
import Picture from '../components/ui/Art';
import { faqs, photos } from '../data/icgcetData';

export default function HomePage() {
  useEffect(() => { document.title = 'ICGCET®-2027 | Green Computing and Engineering Technologies, Kathmandu'; }, []);
  const gallery = photos.gallery.length ? photos.gallery : ['', '', '', '', ''];
  const scenes = ['banquet', 'hall', 'city', 'lake', 'crowd'] as const;
  return (
    <>
      <HeroSection />

      <section id="conference" className="light">
        <div className="wrap grid items-center gap-14 py-16 sm:py-28 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">The conference</p>
            <div className="rule mt-4" />
            <h2 className="mt-6 text-4xl sm:text-6xl sm:leading-[1.05]">Where Research Meets <span className="text-alpineTeal">Real-World Sustainability</span></h2>
            <p className="mt-8 text-lg leading-loose">ICGCET is the forum where researchers and scientists from across the world exchange experience and results in green computing, electronics, computer systems and information technology.</p>
            <p className="mt-4 text-lg leading-loose text-mist-400">Our audience includes researchers, engineers, students and scientists asking what more can be done with existing technology, and building professional relations for future collaboration.</p>
            <Link to="/conference" className="link mt-8">Full conference overview<ArrowRight aria-hidden className="h-4 w-4" /></Link>
          </Reveal>
          <Reveal><Picture scene="hall" src={photos.conference} className="aspect-[5/4] w-full rounded-3xl" /></Reveal>
        </div>
      </section>

      <StatsBand />

      <Section tone="dark" id="why-attend" eyebrow="Why attend" title="Built for People Who |Engineer a Greener Future" intro="Two days of keynotes and technical sessions, built for researchers, engineers and students working on responsible computing.">
        <WhyAttend />
      </Section>

      <Section tone="dark" id="speakers" eyebrow="Speakers" title="Leading Voices on |Stage" intro="Professors and industry architects who study and build computing and engineering systems.">
        <SpeakerGrid limit={4} />
        <Actions primary="View all speakers" to="/speakers" more="Apply to speak" moreTo="/speakers?apply=1" />
      </Section>

      <PhotoBanner />

      <Section id="program" eyebrow="Program" title="10 Research |Tracks" intro="Ten tracks span efficient AI, clean energy, connected systems and governance. Open a track to see its focus areas.">
        <TracksExplorer />
        <Actions primary="Submit a paper" to="/authors" more="View track details" moreTo="/tracks" />
      </Section>

      <section id="location" aria-label="Location"><VenueSpotlight /></section>

      <Section id="agenda" eyebrow="Agenda" title="Featured |Sessions" intro="Keynotes, paper presentations and networking across two days.">
        <InteractiveAgenda />
        <Link to="/schedule" className="btn-primary mt-6">View full schedule</Link>
      </Section>

      <Section id="authors" eyebrow="Authors" title="Submit your |Research." intro="Blind peer review. Accepted papers are submitted to Scopus/ESCI and DOAJ indexed journals.">
        <div className="grid gap-16 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <Picture scene="banquet" src={photos.authors} className="aspect-[8/5] w-full rounded-2xl" />
            <p className="mt-10 text-lg leading-loose text-mist-400">We invite original manuscripts across green AI, smart grids, IoT and edge networks, low-power VLSI, climate informatics, sustainable cloud, electric mobility, security, Industry 5.0 and green governance.</p>
            <p className="mt-4 leading-loose text-mist-400">Track titles and focus areas are in <Link to="/tracks" className="link">Topics & Categories</Link>. Formatting and page limits are in the submission guidelines.</p>
            <div className="mt-8 flex flex-wrap items-center gap-8">
              <Link to="/authors#guidelines" className="btn-primary"><FileText aria-hidden className="h-4 w-4" />Submission guidelines</Link>
              <Link to="/authors#topics" className="quiet-link">Full call for papers<ArrowRight aria-hidden className="h-4 w-4" /></Link>
            </div>
          </div>
          <div id="milestones">
            <p className="eyebrow">Submission closes</p>
            <p className="mt-4 font-display text-4xl font-bold text-mist-50">15 January 2027</p>
            <p className="mt-4 leading-relaxed text-mist-400">Leave time to anonymise and format your manuscript before the deadline.</p>
            <Link to="/tracks" className="link mt-6">Browse 10 research tracks<ArrowRight aria-hidden className="h-4 w-4" /></Link>
            <div className="mt-16 flex items-center justify-between">
              <p className="eyebrow">Milestones</p>
              <Link to="/authors#dates" className="link text-sm uppercase tracking-[0.2em]">All dates</Link>
            </div>
            <h3 className="mb-8 mt-10 text-2xl">Conference calendar</h3>
            <Milestones />
          </div>
        </div>
        <div className="mt-16"><Journals /></div>
      </Section>

      <Section id="registration" eyebrow="Registration" title="Secure Your |Spot"><RegistrationPricing /></Section>

      <section id="partners" className="light">
        <div className="wrap grid gap-14 py-16 sm:py-28 lg:grid-cols-2">
          <div>
            <Heading eyebrow="Partners" title="Partners & |Sponsors" />
            <p className="-mt-4 max-w-md leading-loose text-mist-400">ICGCET®-2027 is organised by Gyancity Research Consultancy with its publisher, indexing partners and technical co-sponsors.</p>
            <div className="mt-8 flex flex-wrap items-center gap-8">
              <Link to="/sponsors#inquiry" className="btn-primary">Become a sponsor</Link>
              <Link to="/sponsors" className="quiet-link">View sponsor tiers<ArrowRight aria-hidden className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="self-center [&_ul]:md:!grid-cols-2"><Partners /></div>
        </div>
      </section>

      <section id="faq" className="light">
        <div className="wrap grid gap-10 pb-28 pt-8 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <Heading eyebrow="FAQ" title="Frequently Asked |Questions" />
            <p className="-mt-4 text-mist-400">Everything you need to know about attending ICGCET®-2027.</p>
          </div>
          <Accordion flat items={faqs} />
        </div>
      </section>

      <section className="dark-zone dots overflow-hidden">
        <div className="wrap grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-2">
          <h2 className="text-4xl uppercase sm:text-7xl sm:leading-[1.02]">Ready to join ICGCET 2027 in Kathmandu?</h2>
          <div>
            <p className="max-w-lg text-lg leading-loose">Join us for two days of keynotes, paper presentations and conversations on {`28–29 April 2027`} at Hotel Himalaya.</p>
            <Link to="/register" className="btn mt-8 !rounded-none bg-white uppercase tracking-[0.14em] text-black hover:bg-white/85">Complete registration now</Link>
          </div>
        </div>
        <div tabIndex={0} role="region" aria-label="Gallery" className="flex snap-x gap-8 overflow-x-auto pb-10">
          {gallery.map((src, i) => <Picture key={i} scene={scenes[i % scenes.length]} src={src} className="h-60 w-80 shrink-0 snap-center rounded-2xl sm:h-96 sm:w-[32rem]" />)}
        </div>
      </section>
    </>
  );
}
