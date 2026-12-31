import SubpageHero from '../components/layout/SubpageHero';
import TracksExplorer from '../components/home/TracksExplorer';
import { Section } from '../components/ui';

export default function TracksPage() {
  return (
    <>
      <SubpageHero eyebrow="Topics and categories" title="Research tracks" intro="Ten tracks across three domain clusters, each with six focus areas." />
      <Section eyebrow="All tracks" title="Find where your paper fits"><TracksExplorer expanded /></Section>
    </>
  );
}
