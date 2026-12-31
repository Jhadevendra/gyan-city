import { Link } from 'react-router-dom';
import { conference } from '../../data/icgcetData';
import { Logo, navLinks } from './Navbar';

const columns = [
  { title: 'Navigation', items: navLinks.map((l) => ({ to: l.to, label: l.label })) },
  { title: 'Quick links', items: [{ to: '/conference', label: 'About ICGCET' }, { to: '/speakers', label: 'Speakers' }, { to: '/schedule', label: 'Schedule' }, { to: '/attend#venue', label: 'Venue' }] },
  { title: 'Resources', items: [{ to: '/authors#guidelines', label: 'Submission guidelines' }, { to: '/authors#dates', label: 'Important dates' }, { to: '/sponsors', label: 'Sponsorship opportunities' }, { to: '/#faq', label: 'FAQs' }, { to: '/privacy', label: 'Privacy' }, { to: '/code-of-conduct', label: 'Code of conduct' }] },
];

export default function Footer() {
  return (
    <footer className="dark-zone dots">
      <div className="wrap grid gap-10 pb-14 pt-24 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo big />
          <p className="eyebrow mt-6">Contact us</p>
          <a className="mt-2 block break-all text-mist-50 hover:text-alpineTeal" href={`mailto:${conference.email}`}>{conference.email}</a>
          <a className="mt-1 block text-mist-50 hover:text-alpineTeal" href={`tel:${conference.phone}`}>{conference.phone}</a>
          <p className="mt-4 max-w-xs text-sm text-mist-400">Organised by {conference.organizer}.</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="eyebrow">{c.title}</h2>
            <ul className="mt-6 space-y-3.5 text-sm uppercase">
              {c.items.map((i) => <li key={i.label}><Link className="text-mist-50 hover:text-alpineTeal" to={i.to}>{i.label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap"><p className="border-t border-white/10 py-10 text-sm uppercase text-mist-400">Copyright | © 2015–2027 ICGCET® All rights reserved · <Link to="/admin" className="underline hover:text-alpineTeal">Organiser login</Link></p></div>
    </footer>
  );
}
