import { useSearchParams } from 'react-router-dom';
import SubpageHero from '../components/layout/SubpageHero';
import { SpeakerGrid } from '../components/home/Sections';
import { MailForm, Modal, Section } from '../components/ui';

export default function SpeakersPage() {
  const [params, setParams] = useSearchParams();
  const open = params.get('apply') === '1';
  return (
    <>
      <SubpageHero eyebrow="Keynotes" title="Speakers" intro="Invited keynote speakers for ICGCET®-2027." />
      <Section eyebrow="Keynote speakers" title="Who you will hear">
        <SpeakerGrid />
        <button type="button" className="btn-primary mt-10" onClick={() => setParams({ apply: '1' })}>Apply to speak</button>
      </Section>
      <Modal open={open} onClose={() => open && setParams({}, { replace: true })} title="Apply to speak">
        <MailForm subject="Speaker application" submit="Prepare application email" fields={[
          { name: 'name', label: 'Full name' }, { name: 'email', label: 'Email', type: 'email' }, { name: 'org', label: 'Organisation and role' },
          { name: 'title', label: 'Proposed talk title' }, { name: 'abstract', label: 'Short abstract', type: 'textarea' },
        ]} />
      </Modal>
    </>
  );
}
