import { Link } from 'react-router-dom';
import SubpageHero from '../components/layout/SubpageHero';

export default function NotFoundPage() {
  return (
    <>
      <SubpageHero eyebrow="Error 404" title="Page not found" intro="The page you asked for does not exist." />
      <div className="wrap py-16"><Link to="/" className="btn-primary">Back to home</Link></div>
    </>
  );
}
