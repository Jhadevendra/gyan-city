import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';

export const navLinks = [
  { to: '/', label: 'Home', sub: [] },
  { to: '/conference', label: 'Conference', sub: [['About', '/conference'], ['Technical Program Committee', '/committee'], ['Join the TPC', '/committee/apply'], ['Keynote speakers', '/speakers'], ['Schedule', '/schedule']] },
  { to: '/authors', label: 'Authors', sub: [['Call for papers', '/authors#topics'], ['Submission guidelines', '/authors#guidelines'], ['Research tracks', '/tracks'], ['Important dates', '/authors#dates']] },
  { to: '/attend', label: 'Attend', sub: [['Register', '/register'], ['Fees', '/attend#rates'], ['Payment', '/attend#payment'], ['Venue', '/attend#venue'], ['Visa', '/attend#visa'], ['Visit Nepal', '/attend#explore']] },
  { to: '/sponsors', label: 'Sponsors', sub: [['Partners', '/sponsors'], ['Become a sponsor', '/sponsors#inquiry']] },
  { to: '/contact', label: 'Contact', sub: [] },
];

export const Logo = ({ big = false }: { big?: boolean }) => (
  <Link to="/" aria-label="ICGCET 2027 home" className={`font-display font-bold tracking-tight text-mist-50 ${big ? 'text-5xl' : 'text-2xl'}`}>
    ICGCET<span className="text-alpineTeal">.</span>
  </Link>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { pathname, key } = useLocation();
  useEffect(() => { setOpen(false); setMenu(''); }, [key]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => {
    if (!open && !menu) return;
    if (open) document.body.style.overflow = 'hidden';
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setMenu(''); } };
    const wide = window.matchMedia('(min-width: 1100px)');
    const resize = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', esc);
    wide.addEventListener('change', resize);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc); wide.removeEventListener('change', resize); };
  }, [open, menu]);

  const solid = scrolled || pathname !== '/';
  const top = 'text-[0.8rem] font-bold uppercase tracking-[0.14em]';

  return (
    <>
      <header className={`dark-zone fixed inset-x-0 top-0 z-40 transition-colors ${solid ? 'border-b border-white/10 !bg-canopy-950/95 backdrop-blur' : '!bg-transparent'}`}>
        <div className="mx-auto flex h-20 max-w-[100rem] items-center justify-between gap-4 px-5 sm:px-10">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-9 min-[1100px]:flex">
            {navLinks.map((l) => (
              <div key={l.to} className="relative flex items-center" onMouseEnter={() => setMenu(l.label)} onMouseLeave={() => setMenu('')}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu('')}>
                <Link to={l.to} aria-current={pathname === l.to ? 'page' : undefined} className={`${top} py-3 ${pathname === l.to && pathname !== '/' ? 'text-alpineTeal' : 'text-mist-50 hover:text-alpineTeal'}`}>{l.label}</Link>
                {l.sub.length > 0 && (
                  <button type="button" aria-label={`${l.label} menu`} aria-expanded={menu === l.label} onClick={() => setMenu(menu === l.label ? '' : l.label)} className="p-1 text-mist-50">
                    <ChevronDown aria-hidden className="h-4 w-4" />
                  </button>
                )}
                {l.sub.length > 0 && menu === l.label && (
                  <ul className="absolute left-0 top-full min-w-56 rounded-xl border border-white/10 bg-canopy-900 p-2 shadow-2xl">
                    {l.sub.map(([label, to]) => <li key={to}><Link to={to} onClick={() => setMenu('')} className="block rounded-lg px-4 py-2.5 text-sm text-mist-200 hover:bg-white/5 hover:text-mist-50">{label}</Link></li>)}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <Link to="/register" className={`btn-outline hidden uppercase tracking-[0.14em] min-[1100px]:inline-flex`}>Register now</Link>
          <button type="button" className="rounded-lg p-2 text-mist-50 min-[1100px]:hidden" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen(true)}><Menu /></button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 min-[1100px]:hidden">
            <motion.div className="absolute inset-0 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.div id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.25 }}
              className="dark-zone absolute inset-y-0 right-0 w-[min(21rem,88%)] overflow-y-auto border-l border-white/10 p-6">
              <button type="button" autoFocus className="ml-auto block rounded-lg p-2 text-mist-50" aria-label="Close menu" onClick={() => setOpen(false)}><X /></button>
              <nav aria-label="Mobile">
                {navLinks.map((l) => (
                  <div key={l.to} className="border-b border-white/10 py-3">
                    <Link to={l.to} onClick={() => setOpen(false)} className={`${top} block py-1 text-mist-50`}>{l.label}</Link>
                    {l.sub.length > 0 && <ul className="flex flex-wrap gap-x-4">{l.sub.map(([label, to]) => <li key={to}><Link to={to} onClick={() => setOpen(false)} className="block py-1.5 text-sm text-mist-400">{label}</Link></li>)}</ul>}
                  </div>
                ))}
              </nav>
              <Link to="/register" onClick={() => setOpen(false)} className="btn-primary mt-6 w-full">Register now</Link>
              <Link to="/authors" onClick={() => setOpen(false)} className="btn-outline mt-2 w-full">Submit a paper</Link>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
