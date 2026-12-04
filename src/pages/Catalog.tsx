import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useI18n } from '../i18n';
import { products } from '../data/products';
import { catPages, catGroups, catBySlug, productsOf, type CatPage } from '../data/categories';
import { fold, vnd } from '../lib/format';
import { allPath, catPath, productPath } from '../lib/paths';
import { isQuote, originLabel, pName, pPack, pSub } from '../lib/content';
import { ProductCard } from '../components/ProductCard';
import { Stock } from '../components/Stock';
import type { Product } from '../data/types';

const list = (v: string | null) => (v ? v.split(',').filter(Boolean) : []);

/** Dùng chung cho trang "tất cả vật liệu" và từng trang danh mục (có H1, mô tả riêng). */
export function Catalog({ page }: { page?: CatPage }) {
  const { t, lang } = useI18n();
  const [sp, setSp] = useSearchParams();
  const [panel, setPanel] = useState(false);
  const base = useMemo(() => (page ? productsOf(page, products) : products), [page]);
  const q = sp.get('q') ?? '';
  const stocks = list(sp.get('stock')), brands = list(sp.get('brand')), origins = list(sp.get('origin')), types = list(sp.get('type'));
  const sort = sp.get('sort') ?? 'default';
  const view = sp.get('view') === 'table' ? 'table' : 'grid';

  const set = (k: string, v: string | string[]) => {
    const n = new URLSearchParams(sp);
    const s = Array.isArray(v) ? v.join(',') : v;
    if (s && s !== 'default') n.set(k, s); else n.delete(k);
    setSp(n, { replace: true });
  };
  const toggle = (k: string, cur: string[], val: string) => set(k, cur.includes(val) ? cur.filter((x) => x !== val) : [...cur, val]);

  const result = useMemo(() => {
    const f = fold(q.trim());
    let r = base.filter((p) =>
      (!stocks.length || stocks.includes(p.stockStatus === 'out-of-stock' ? 'out-of-stock' : 'in-stock')) &&
      (!brands.length || (p.brand && brands.includes(p.brand))) &&
      (!origins.length || (p.origin && origins.includes(p.origin))) &&
      (!types.length || types.includes(p.materialType)) &&
      (!f || fold([p.nameVi, p.nameEn, p.originalName ?? '', p.brand ?? '', p.materialType, ...p.tags, ...p.variants.map((v) => v.sku)].join(' ')).includes(f)),
    );
    if (sort === 'default') {
      const rank = (p: Product) => catPages.findIndex((c) => c.match(p));
      const out = (p: Product) => (p.stockStatus === 'out-of-stock' ? 1 : 0);
      r = [...r].sort((a, b) => rank(a) - rank(b) || out(a) - out(b));
    } else if (sort === 'price-asc' || sort === 'price-desc') {
      const d = sort === 'price-asc' ? 1 : -1;
      r = [...r].sort((a, b) => (a.price == null ? 1 : b.price == null ? -1 : (a.price - b.price) * d));
    } else if (sort === 'name') {
      r = [...r].sort((a, b) => (lang === 'en' ? a.nameEn.localeCompare(b.nameEn, 'en') : a.nameVi.localeCompare(b.nameVi, 'vi')));
    }
    return r;
  }, [base, q, stocks.join(), brands.join(), origins.join(), types.join(), sort, lang]);

  const countBy = (get: (p: Product) => string | null) => {
    const m = new Map<string, number>();
    base.forEach((p) => { const v = get(p); if (v) m.set(v, (m.get(v) ?? 0) + 1); });
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0], 'vi'));
  };
  const nOut = base.filter((p) => p.stockStatus === 'out-of-stock').length;
  const typeEn = new Map(base.map((p) => [p.materialType, p.materialTypeEn]));
  const lab = (key: string, val: string) => (key === 'type' ? (lang === 'en' ? typeEn.get(val) ?? val : val) : key === 'origin' ? originLabel(val, lang) : val);
  const groups = [
    { key: 'stock', label: t('colStock'), cur: stocks, opts: (nOut > 0 ? [['in-stock', base.length - nOut], ['out-of-stock', nOut]] : []) as [string, number][] },
    { key: 'type', label: t('materialType'), cur: types, opts: countBy((p) => p.materialType) },
    { key: 'brand', label: t('brand'), cur: brands, opts: countBy((p) => p.brand) },
    { key: 'origin', label: t('origin'), cur: origins, opts: countBy((p) => p.origin) },
  ].filter((g) => g.opts.length > 1);   // chỉ hiện nhóm lọc khi có ít nhất 2 lựa chọn
  const active = stocks.length + brands.length + origins.length + types.length + (q ? 1 : 0);

  return (
    <section className="section catalog">
      <div className="wrap">
        <h1 className="h1">{page ? (lang === 'en' ? page.en.h1 : page.h1) : t('catalogTitle')}</h1>
        {page && <p className="lead cat-intro">{lang === 'en' ? page.en.intro : page.intro}</p>}

        {base.length === 0 ? (
          <div className="empty-cat">
            <p>{t('emptyCat')}</p>
            <p><Link className="btn btn-solid" to={allPath(lang)}>{t('allMaterials')}</Link></p>
          </div>
        ) : (
          <>
            <div className="toolbar">
              <label className="field grow">
                <span className="sr">{t('searchLabel')}</span>
                <input type="search" value={q} placeholder={t('searchLabel')} onChange={(e) => set('q', e.target.value)} />
              </label>
              <label className="field">
                <span className="sr">{t('sort')}</span>
                <select value={sort} onChange={(e) => set('sort', e.target.value)}>
                  <option value="default">{t('sortDefault')}</option>
                  <option value="price-asc">{t('sortAsc')}</option>
                  <option value="price-desc">{t('sortDesc')}</option>
                  <option value="name">{t('sortName')}</option>
                </select>
              </label>
              <div className="seg" role="group" aria-label="View">
                <button type="button" aria-pressed={view === 'grid'} onClick={() => set('view', 'grid')}>{t('viewGrid')}</button>
                <button type="button" aria-pressed={view === 'table'} onClick={() => set('view', 'table')}>{t('viewTable')}</button>
              </div>
              <button type="button" className="btn btn-line filter-toggle" aria-expanded={panel} onClick={() => setPanel(!panel)}>{t('filters')}{active ? ` (${active})` : ''}</button>
            </div>

            <div className="catalog-body">
              {(
                <aside className="filters" data-open={panel} aria-label={t('filters')}>
                  <nav aria-label={t('category')}>
                    <h2 className="legend">{t('category')}</h2>
                    <ul className="cat-links">
                      <li><Link to={allPath(lang)} aria-current={!page ? 'page' : undefined}>{t('allMaterials')}</Link><span className="muted">{products.length}</span></li>
                    </ul>
                    {catGroups.map((g) => {
                      const head = g.head ? catBySlug(g.head) : null;
                      const items = g.items.map((s) => catBySlug(s)!).filter((c) => productsOf(c, products).length > 0);
                      return (
                        <div key={g.id} className="side-group">
                          <p className="side-h">{head ? <Link to={catPath(head, lang)} aria-current={page?.slug === head.slug ? 'page' : undefined}>{lang === 'en' ? g.en : g.vi}</Link> : (lang === 'en' ? g.en : g.vi)}</p>
                          <ul className="cat-links">
                            {items.map((c) => (
                              <li key={c.slug}>
                                <Link to={catPath(c, lang)} aria-current={page?.slug === c.slug ? 'page' : undefined}>{lang === 'en' ? c.enName : c.vi}</Link>
                                <span className="muted">{productsOf(c, products).length}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </nav>
                  {groups.map((g) => (
                    <fieldset key={g.key}>
                      <legend>{g.label}</legend>
                      {g.opts.map(([val, n]) => (
                        <label key={val} className="check">
                          <input type="checkbox" checked={g.cur.includes(val)} onChange={() => toggle(g.key, g.cur, val)} />
                          <span>{g.key === 'stock' ? (val === 'in-stock' ? t('stock_in') : t('stock_out')) : lab(g.key, val)}</span><span className="muted">{n}</span>
                        </label>
                      ))}
                    </fieldset>
                  ))}
                  {active > 0 && <button type="button" className="link-btn" onClick={() => setSp({}, { replace: true })}>{t('clear')}</button>}
                </aside>
              )}

              <div>
                <p className="count" aria-live="polite">{t('showing')} {result.length} / {base.length} {t('products')}</p>
                {result.length === 0 && <p className="empty">{t('noResult')}</p>}
                {view === 'grid' ? (
                  <div className="grid grid-3">{result.map((p) => <ProductCard key={p.id} p={p} />)}</div>
                ) : (
                  <div className="table-wrap">
                    <table className="tbl">
                      <thead><tr><th>{t('colName')}</th><th>{t('colPack')}</th><th className="num">{t('colPrice')}</th><th>{t('colStock')}</th></tr></thead>
                      <tbody>
                        {result.map((p) => (
                          <tr key={p.id}>
                            <td><Link to={productPath(p, lang)}>{pName(p, lang)}</Link><span className="muted block">{pSub(p, lang)}</span></td>
                            <td>{pPack(p, lang)}</td>
                            <td className="num">{isQuote(p) ? t('contactPrice') : p.price ? <>{p.variants.length > 1 && <span className="muted">{t('from')} </span>}{vnd(p.price, lang)}</> : '—'}</td>
                            <td><Stock status={p.stockStatus} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {page && (
          <div className="cat-copy">
            <h2 className="h2">{t('aboutCat')}</h2>
            <div className="cat-copy-body">{(lang === 'en' ? page.en.body : page.body).map((b, i) => <p key={i}>{b}</p>)}</div>
            {page.related.length > 0 && (
              <>
                <h3 className="h4">{t('relatedCats')}</h3>
                <ul className="chips">
                  {page.related.map((sl) => { const c = catPages.find((x) => x.slug === sl); return c ? <li key={sl}><Link to={catPath(c, lang)}>{lang === 'en' ? c.enName : c.vi}</Link></li> : null; })}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
