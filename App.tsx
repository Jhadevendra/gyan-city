import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ConferencePage from './pages/ConferencePage';
import AuthorsPage from './pages/AuthorsPage';
import TracksPage from './pages/TracksPage';
import SpeakersPage from './pages/SpeakersPage';
import SchedulePage from './pages/SchedulePage';
import AttendPage from './pages/AttendPage';
import SponsorsPage from './pages/SponsorsPage';
import ContactPage from './pages/ContactPage';
import { CodeOfConductPage, PrivacyPage } from './pages/LegalPages';
import NotFoundPage from './pages/NotFoundPage';
import CommitteePage from './pages/CommitteePage';
import ApplyPage from './pages/ApplyPage';
import AdminPage from './admin/AdminPage';
import RegisterPage from './pages/RegisterPage';

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null;
    if (el) el.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, key]);
  return null;
}

export default function App() {
  // The admin console has its own layout, without the public header and footer.
  if (useLocation().pathname.startsWith('/admin')) return <><ScrollManager /><main id="main"><AdminPage /></main></>;
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <button type="button" onClick={() => document.getElementById('main')?.focus()} className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60]">Skip to content</button>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/conference" element={<ConferencePage />} />
          <Route path="/committee" element={<CommitteePage />} />
          <Route path="/committee/apply" element={<ApplyPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/authors" element={<AuthorsPage />} />
          <Route path="/tracks" element={<TracksPage />} />
          <Route path="/speakers" element={<SpeakersPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/attend" element={<AttendPage />} />
          <Route path="/sponsors" element={<SponsorsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/code-of-conduct" element={<CodeOfConductPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </MotionConfig>
  );
}
