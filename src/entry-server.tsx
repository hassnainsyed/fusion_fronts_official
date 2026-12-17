import { renderToString } from 'react-dom/server'
import Index from './pages/Index'
import { Privacy, Terms } from './pages/Legal'
import NotFound from './pages/NotFound'

const pages: Record<string, JSX.Element> = {
  '/': <Index />,
  '/privacy': <Privacy />,
  '/terms': <Terms />,
};

export const render = (url: string) => renderToString(pages[url] ?? <NotFound />);
