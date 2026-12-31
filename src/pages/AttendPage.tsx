import { useState } from 'react';
import SubpageHero from '../components/layout/SubpageHero';
import RegistrationPricing from '../components/home/RegistrationPricing';
import { VenueSpotlight } from '../components/home/Sections';
import { CopyButton, External, Reveal, Section } from '../components/ui';
import { bank, conference, currencies, destinations, fees, links } from '../data/icgcetData';

const th = 'p-4 text-left font-mono text-xs uppercase tracking-[0.15em] text-alpineTeal';

function Estimator() {
  const [pages, setPages] = useState(fees.pageLimit);
  const [listeners, setListeners] = useState(0);
  const early = Date.now() < Date.parse(fees.earlyBirdEnds);
  const [author, listener] = fees.categories.map((c) => (early ? c.early : c.regular));
  const extra = Math.max(0, pages - fees.pageLimit) * fees.extraPage;
  const clamp = (v: string, min: number, max: number) => Math.min(max, Math.max(min, Math.floor(Number(v)) || min));
  return (
    <div className="glass-panel mt-10 grid gap-5 p-6 sm:grid-cols-3">
      <label className="text-sm">Paper length (pages)<input type="number" min={1} max={30} value={pages} onChange={(e) => setPages(clamp(e.target.value, 1, 30))} className="field" /></label>
      <label className="text-sm">Co-authors attending<input type="number" min={0} max={20} value={listeners} onChange={(e) => setListeners(clamp(e.target.value, 0, 20))} className="field" /></label>
      <output className="block"><span className="eyebrow">{early ? 'Early bird' : 'Regular'} estimate, one paper</span><span className="mt-1 block font-display text-3xl font-bold text-mist-50">USD {author + extra + listeners * listener}</span></output>
    </div>
  );
}

export default function AttendPage() {
  return (
    <>
      <SubpageHero eyebrow="Registration, rates and venue" title="Attend" intro="Register, pay, plan your visa and make the most of your trip to Nepal." />
      <Section id="rates" eyebrow="Rates" title="Registration fees">
        <RegistrationPricing full />
        <Estimator />
        <div className="glass-panel mt-6 overflow-x-auto">
          <table className="w-full min-w-[20rem] text-sm">
            <caption className="sr-only">Registration fee comparison in US dollars</caption>
            <thead><tr><th scope="col" className={th}>Category</th><th scope="col" className={th}>Before 10 Feb 2027</th><th scope="col" className={th}>After 10 Feb 2027</th></tr></thead>
            <tbody>{fees.categories.map((c) => <tr key={c.name} className="border-t border-alpineTeal/10"><th scope="row" className="p-4 text-left text-mist-50">{c.name}</th><td className="p-4 text-himalayaGold">USD {c.early}</td><td className="p-4">USD {c.regular}</td></tr>)}</tbody>
          </table>
        </div>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-relaxed text-mist-400">
          <li>One registration fee admits one author to the conference hall. Co-authors who wish to attend register as Listener.</li>
          <li>Presenters speak at the conference without publishing a paper. Contact the secretariat for this option.</li>
          <li>Papers over {fees.pageLimit} pages are charged USD {fees.extraPage} per extra page.</li>
          <li>No refund is given after 3 weeks of deposit. The fee excludes travel and daily allowance (TA/DA).</li>
        </ul>
      </Section>
      <Section id="payment" eyebrow="Payment" title="How to pay" intro="After paying, fill in the Registration-Copyright Form, then email the payment receipt and your revised paper (Word and PDF).">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="glass-panel p-6">
            <h3 className="text-xl">Bank wire transfer</h3>
            <dl className="mt-4 space-y-3 text-sm">
              {bank.map(([k, v]) => <div key={k}><dt className="eyebrow">{k}</dt><dd className="mt-1 flex items-start justify-between gap-3 text-mist-50"><span className="break-words">{v}</span><CopyButton text={v} label={k} /></dd></div>)}
            </dl>
          </div>
          <div className="glass-panel p-6">
            <h3 className="text-xl">PayPal or card</h3>
            <p className="mt-4 text-sm leading-relaxed">PayPal balance, credit card and debit card are accepted. Email us for an invoice in your currency.</p>
            <p className="mt-3 text-xs leading-relaxed text-mist-400">{currencies}</p>
            <a className="btn-primary mt-5" href={`mailto:${conference.chairEmail}?subject=${encodeURIComponent('PayPal invoice request, ' + conference.short)}`}>Request an invoice</a>
            <p className="mt-6 text-sm"><External href={links.registration}>Registration-Copyright Form and official payment page</External></p>
          </div>
        </div>
      </Section>
      <Section id="venue" eyebrow="Venue" title="Hotel Himalaya, Kupondole Height">
        <div className="overflow-hidden rounded-2xl border border-mist-400/20"><VenueSpotlight map /></div>
        <p className="mt-5 text-sm text-mist-400">Accommodation: the simplest choice is the conference hotel itself. Ask the secretariat about room availability and nearby alternatives.</p>
      </Section>
      <Section id="visa" eyebrow="Travel" title="Visa information">
        <div className="glass-panel max-w-3xl space-y-3 p-6 leading-relaxed">
          <p>Visitors from many countries can get a Nepal tourist visa on arrival. Complete the online arrival application before you travel or at a kiosk on arrival, then pay at the immigration desk or online. An e-visa (ETA) can also be applied for in advance.</p>
          <p className="text-sm text-mist-400">Eligibility depends on your passport, so confirm your case before booking.</p>
          <External href="https://immigration.gov.np/visa-information">Department of Immigration, Nepal</External>
        </div>
      </Section>
      <Section id="explore" eyebrow="Excursions" title="Top 10 places to visit in Nepal" intro="From the temple-lined streets of Kathmandu to Mt. Everest, Nepal packs a remarkable range into a small stretch of the Himalaya.">
        <ol className="grid gap-3 sm:grid-cols-2">
          {destinations.map((d, i) => <li key={d.name}><Reveal><div className="glass-panel flex gap-4 p-5"><span className="font-mono text-alpineTeal">{String(i + 1).padStart(2, '0')}</span><div><h3 className="text-lg">{d.name}</h3><p className="mt-1 text-sm text-mist-400">{d.knownFor}</p></div></div></Reveal></li>)}
        </ol>
      </Section>
    </>
  );
}
