import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { I18nProvider } from './i18n';
import { ToastProvider } from './components/Toast';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Seo } from './components/Seo';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { About } from './pages/About';
import { NotFound } from './pages/NotFound';
import { Articles } from './pages/Articles';
import { ArticleDetail } from './pages/ArticleDetail';
import { Workshops } from './pages/Workshops';
import { catPages } from './data/categories';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/** Không chứa Router: main.tsx (trình duyệt) và entry-server.tsx (dựng sẵn HTML) tự bọc. */
export default function App() {
  return (
    <I18nProvider>
      <ToastProvider>
        <ScrollTop />
        <Seo />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/en" element={<Home />} />
            <Route path="/vat-lieu-ve-tranh-lua" element={<Catalog />} />
            <Route path="/en/silk-painting-materials" element={<Catalog />} />
            {catPages.map((c) => <Route key={c.slug} path={`/${c.slug}`} element={<Catalog page={c} />} />)}
            {catPages.map((c) => <Route key={c.slugEn} path={`/en/${c.slugEn}`} element={<Catalog page={c} />} />)}
            <Route path="/san-pham/:slug" element={<ProductDetail />} />
            <Route path="/en/products/:slug" element={<ProductDetail />} />
            <Route path="/bai-viet" element={<Articles />} />
            <Route path="/en/articles" element={<Articles />} />
            <Route path="/bai-viet/:slug" element={<ArticleDetail />} />
            <Route path="/en/articles/:slug" element={<ArticleDetail />} />
            <Route path="/workshop-lop-hoc" element={<Workshops />} />
            <Route path="/en/workshops" element={<Workshops />} />
            <Route path="/gioi-thieu" element={<About />} />
            <Route path="/en/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </ToastProvider>
    </I18nProvider>
  );
}
