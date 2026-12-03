import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { getMeta, renderHead, allRoutes } from './lib/seo';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

export function render(path: string) {
  const html = renderToString(<StaticRouter location={`${basename}${path}`} basename={basename}><App /></StaticRouter>);
  const meta = getMeta(path);
  return { html, head: renderHead(meta), lang: meta.lang, alternates: meta.alternates };
}
export { allRoutes, getMeta, renderHead };
