import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function SubpageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  useEffect(() => { document.title = `${title} | ICGCET®-2027`; }, [title]);
  return (
    <div className="dark-zone dots">
      <div className="wrap pb-16 pt-36 sm:pb-24 sm:pt-44">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mist-400"><Link to="/" className="hover:text-alpineTeal">Home</Link> / <span aria-current="page">{title}</span></nav>
        <p className="eyebrow">{eyebrow}</p>
        <div className="rule mt-4" />
        <h1 className="mt-5 max-w-4xl text-5xl sm:text-7xl">{title}</h1>
        <p className="mt-5 max-w-2xl leading-loose">{intro}</p>
      </div>
    </div>
  );
}
