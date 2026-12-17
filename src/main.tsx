import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import './index.css'
import Index from './pages/Index'

// Every link loads a ready-made page, so each address only needs its own component.
// ADD NEW PAGES HERE, IN entry-server.tsx AND IN scripts/prerender.mjs
const pick = async () => {
  switch (window.location.pathname.replace(/\/$/, '')) {
    case '': return <Index />;
    case '/privacy': { const { Privacy } = await import('./pages/Legal'); return <Privacy />; }
    case '/terms': { const { Terms } = await import('./pages/Legal'); return <Terms />; }
    default: { const { default: NotFound } = await import('./pages/NotFound'); return <NotFound />; }
  }
};

pick().then((page) => {
  const root = document.getElementById('root')!;
  // The built site ships ready-made HTML; the dev server starts empty.
  if (root.firstElementChild) hydrateRoot(root, page);
  else createRoot(root).render(page);
});
