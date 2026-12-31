import SubpageHero from '../components/layout/SubpageHero';
import InteractiveAgenda from '../components/home/InteractiveAgenda';
import { External, Section } from '../components/ui';
import { links } from '../data/icgcetData';

export default function SchedulePage() {
  return (
    <>
      <SubpageHero eyebrow="Programme" title="Schedule" intro="28–29 April 2027 at Hotel Himalaya, Kathmandu." />
      <Section eyebrow="Timetable" title="Day by day">
        <InteractiveAgenda />
        <External href={links.schedulePdf} className="btn-outline mt-8">Open schedule PDF</External>
      </Section>
    </>
  );
}
