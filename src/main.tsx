import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles.css';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
const root = document.getElementById('root')!;
const tree = (
  <StrictMode>
    <BrowserRouter basename={basename}><App /></BrowserRouter>
  </StrictMode>
);
// HTML đã được dựng sẵn khi build -> hydrate; khi chạy `npm run dev` thì render bình thường.
// URL có bộ lọc (?q=...) khác với HTML dựng sẵn nên render lại thay vì hydrate.
if (root.hasChildNodes() && !window.location.search) hydrateRoot(root, tree); else createRoot(root).render(tree);
