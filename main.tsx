import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter, MemoryRouter } from 'react-router-dom';
import App from './App';
import '@fontsource/space-grotesk/latin-400.css';
import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-700.css';
import '@fontsource/inter-tight/latin-600.css';
import '@fontsource/inter-tight/latin-700.css';
import '@fontsource/barlow-condensed/latin-700.css';
import './styles/globals.css';
import './styles/polish.css';

// Green is the standard theme; `--mode blue` gives the blue one.
if (!import.meta.env.MODE.endsWith('blue')) document.documentElement.dataset.theme = 'green';

// The single-file build runs from disk (hash URLs) or inside an embedded viewer
// (about:srcdoc, blob:, data:), where URLs cannot be built, so routes stay in memory.
const hasRealAddress = ['http:', 'https:', 'file:'].includes(window.location.protocol);
const Router = !import.meta.env.MODE.startsWith('single') ? BrowserRouter : hasRealAddress ? HashRouter : MemoryRouter;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </Router>
  </React.StrictMode>,
);
