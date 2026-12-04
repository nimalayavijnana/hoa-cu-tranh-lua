import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n';
import { products } from '../data/products';
import { fold } from '../lib/format';
import { site } from '../data/site';
import { allPath, aboutPath, articlesPath, catPath, homePath, productPath, workshopsPath } from '../lib/paths';
import { catBySlug, catGroups, productsOf } from '../data/categories';
import { pName, pSub } from '../lib/content';

const haystack = (p: (typeof products)[number]) =>
  fold([p.nameVi, p.nameEn, p.originalName ?? '', p.brand ?? '', p.materialType, ...p.tags, ...p.variants.map((v) => v.sku)].join(' '));

export function searchProducts(q: string) {
  const f = fold(q.trim());
  return f ? products.filter((p) => haystack(p).includes(f)) : products;
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const { t, lang } = useI18n();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const ref = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => (q.trim() ? searchProducts(q).slice(0, 6) : []), [q]);
  useEffect(() => {
    ref.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    nav(`${allPath(lang)}?q=${encodeURIComponent(q.trim())}`);
    onClose();
  };
  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label={t('search')}>
      <div className="wrap">
        <form onSubmit={submit} className="search-form" role="search">
          <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('searchPlaceholder')} aria-label={t('search')} />
          <button type="button" className="link-btn" onClick={onClose}>{t('close')}</button>
        </form>
        {hits.length > 0 && (
          <ul className="search-hits">
            {hits.map((p) => (
              <li key={p.id}>
                <Link to={productPath(p, lang)} onClick={onClose}>
                  <span>{pName(p, lang)}</span>
                  <span className="muted">{pSub(p, lang)}</span>
                </Link>
              </li>
            ))}
            <li><Link to={`${allPath(lang)}?q=${encodeURIComponent(q.trim())}`} onClick={onClose} className="search-all">{t('searchAll')}</Link></li>
          </ul>
        )}
      </div>
    </div>
  );
}

export function Header() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [searching, setSearching] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();
  useEffect(() => { setOpen(false); setMega(false); }, [loc.pathname, loc.search]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <header className="header" data-scrolled={scrolled}>
        <div className="wrap header-in">
          <Link to={homePath(lang)} className="logo" aria-label={`${site.name} – ${site.suffix}`}>
            <span className="logo-a">{site.name}</span><span className="logo-rule" aria-hidden="true" /><span className="logo-b">{site.suffix}</span>
          </Link>
          <nav className="nav" data-open={open} aria-label="Chính">
            <div className="nav-item has-mega" data-open={mega}>
              <NavLink to={allPath(lang)} className="nav-link" onClick={() => setMega(false)}>{t('navItems')}</NavLink>
              <button type="button" className="mega-toggle" aria-expanded={mega} aria-label={t('navItems')} onClick={() => setMega(!mega)}>▾</button>
              <div className="mega">
                <div className="wrap mega-in">
                  {catGroups.map((g) => {
                    const head = g.head ? catBySlug(g.head) : null;
                    return (
                      <div key={g.id} className="mega-col">
                        <p className="mega-h">{head ? <Link to={catPath(head, lang)}>{lang === 'en' ? g.en : g.vi}</Link> : (lang === 'en' ? g.en : g.vi)}</p>
                        <ul>
                          {g.items.map((s) => { const c = catBySlug(s)!; return productsOf(c, products).length > 0 ? <li key={s}><Link to={catPath(c, lang)}>{lang === 'en' ? c.enName : c.vi}</Link></li> : null; })}
                        </ul>
                      </div>
                    );
                  })}
                  <p className="mega-all"><Link to={allPath(lang)}>{t('allItems')}</Link></p>
                </div>
              </div>
            </div>
            <NavLink to={articlesPath(lang)} className="nav-link">{t('navArticles')}</NavLink>
            <NavLink to={workshopsPath(lang)} className="nav-link">{t('navWorkshops')}</NavLink>
            <NavLink to={aboutPath(lang)} className="nav-link">{t('navAbout')}</NavLink>
          </nav>
          <div className="header-tools">
            <button type="button" className="icon-btn" onClick={() => setSearching(true)} aria-label={t('search')}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
            </button>
            <div className="lang" role="group" aria-label="Language">
              <button type="button" aria-pressed={lang === 'vi'} onClick={() => setLang('vi')}>VI</button>
              <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            </div>
            <button type="button" className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t('close') : t('menu')}</button>
          </div>
        </div>
      </header>
      {searching && <SearchOverlay onClose={() => setSearching(false)} />}
    </>
  );
}
