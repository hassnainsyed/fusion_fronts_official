import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import '@fontsource-variable/archivo/wdth.css'
import './index.css'

const root = document.getElementById("root")!;
const app = <BrowserRouter><App /></BrowserRouter>;

// The built site ships ready-made HTML; the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
