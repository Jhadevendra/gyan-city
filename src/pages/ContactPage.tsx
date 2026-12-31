import { Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import SubpageHero from '../components/layout/SubpageHero';
import { External, MailForm, Section } from '../components/ui';
import { conference } from '../data/icgcetData';

export default function ContactPage() {
  return (
    <>
      <SubpageHero eyebrow="Contact and support" title="Contact" intro="Questions about papers, registration or travel? Write to the secretariat." />
      <Section eyebrow="Secretariat" title="Get in touch">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="glass-panel p-5"><Mail aria-hidden className="text-emeraldBrand-500" /><p className="mt-3 break-all"><a className="link" href={`mailto:${conference.chairEmail}`}>{conference.chairEmail}</a></p><p className="mt-1 break-all"><a className="link" href={`mailto:${conference.email}`}>{conference.email}</a></p></div>
            <div className="glass-panel p-5"><MessageCircle aria-hidden className="text-emeraldBrand-500" /><p className="mt-3"><External href={conference.whatsapp}>WhatsApp {conference.phone}</External></p></div>
            <div className="glass-panel p-5"><Send aria-hidden className="text-emeraldBrand-500" /><p className="mt-3 eyebrow">Mailing address</p><p className="mt-1">{conference.mailing}</p></div>
            <div className="glass-panel p-5"><MapPin aria-hidden className="text-emeraldBrand-500" /><p className="mt-3 eyebrow">Conference venue</p><p className="mt-1">{conference.venue}, {conference.address}</p></div>
          </div>
          <div className="glass-panel p-6">
            <MailForm subject="Website enquiry" submit="Prepare email" fields={[
              { name: 'name', label: 'Name' }, { name: 'email', label: 'Email', type: 'email' },
              { name: 'topic', label: 'Topic', type: 'select', options: ['Paper submission', 'Registration and payment', 'Visa and travel', 'Sponsorship', 'Other'] },
              { name: 'message', label: 'Message', type: 'textarea' },
            ]} />
          </div>
        </div>
      </Section>
    </>
  );
}
