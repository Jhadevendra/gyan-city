import SubpageHero from '../components/layout/SubpageHero';
import { conference } from '../data/icgcetData';

const Page = ({ title, intro, blocks }: { title: string; intro: string; blocks: [string, string][] }) => (
  <>
    <SubpageHero eyebrow="Legal and policies" title={title} intro={intro} />
    <div className="wrap max-w-3xl space-y-8 py-16">
      {blocks.map(([h, p]) => <section key={h}><h2 className="text-xl">{h}</h2><p className="mt-2 leading-relaxed">{p}</p></section>)}
      <p>Questions: <a className="link" href={`mailto:${conference.email}`}>{conference.email}</a></p>
    </div>
  </>
);

export const PrivacyPage = () => <Page title="Privacy" intro="How this website handles your information." blocks={[
  ['What this site collects', 'The site sets no cookies and runs no analytics. Its forms do not store or transmit anything: they prepare an email in your own mail app.'],
  ['What you send us', 'Details you email, submit through EasyChair or include with registration are used to review papers, manage registrations and run the conference.'],
  ['TPC applications', 'The application form stores your details and headshot on the conference server for review by the organisers. Your email and written answers are not published. If approved, your name, role, affiliation, photo, areas of expertise, profile links and a short description can appear on the committee page. To correct or delete your data, email the organisers.'],
  ['Registration requests', 'Details sent through the registration form are stored on the conference server and seen only by the organisers, who use them to manage attendance.'],
  ['Third-party services', 'The venue map loads from Google Maps. EasyChair, PayPal, banks and linked journals have their own privacy policies.'],
  ['Your choices', 'You can ask the organisers to show, correct or delete the personal information they hold about you.'],
]} />;

export const CodeOfConductPage = () => <Page title="Code of conduct" intro="What we expect from everyone taking part in ICGCET®-2027." blocks={[
  ['Respect', 'Treat participants, speakers, volunteers and venue staff with courtesy. Harassment or discrimination of any kind is not acceptable.'],
  ['Research integrity', 'Submit original work, credit sources and co-authors properly, and do not submit the same paper elsewhere at the same time.'],
  ['Review', 'Reviewers keep submissions confidential and declare conflicts of interest.'],
  ['Reporting', 'Report concerns to any organiser on site or by email. Organisers may warn or remove participants who breach this code.'],
]} />;
