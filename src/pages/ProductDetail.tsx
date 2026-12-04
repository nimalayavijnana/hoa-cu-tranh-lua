import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n';
import { products } from '../data/products';
import { catPages, catBySlug } from '../data/categories';
import { articles, genres } from '../data/articles';
import { vnd } from '../lib/format';
import { allPath, articlePath, catPath, homePath, resolve } from '../lib/paths';
import { isQuote, originLabel, pName, pPack, pSub, typeLabel, vLabel, codeOf } from '../lib/content';
import { Media } from '../components/Media';
import { Stock } from '../components/Stock';
import { ContactButtons } from '../components/ContactButtons';
import { ProductCard } from '../components/ProductCard';
import { NotFound } from './NotFound';

export function ProductDetail() {
  const { pathname } = useLocation();
  const { t, lang } = useI18n();
  const r = resolve(pathname);
  const p = r.type === 'product' ? r.product : undefined;
  const [vi, setVi] = useState(0);
  const [img, setImg] = useState(0);
  useEffect(() => { setVi(0); setImg(0); }, [pathname]);

  if (!p) return <NotFound />;

  const en = lang === 'en';
  const v = p.variants[vi] ?? p.variants[0];
  const isImport = isQuote(p);
  const natural = p.category === 'mineral' && p.materialType.includes('thiên nhiên');
  const code = codeOf(p);
  const cat = catPages.find((c) => c.match(p) && c.slug !== 'mau-nhat-ban' && c.slug !== 'mau-trung-quoc');
  const related = [
    ...products.filter((x) => x.materialType === p.materialType && x.id !== p.id && x.stockStatus !== 'out-of-stock'),
    ...products.filter((x) => x.category === p.category && x.materialType !== p.materialType),
    ...products.filter((x) => x.category !== p.category),
  ].slice(0, 4);
  const unitLabel = p.unit === 'mét' ? '/ m' : '';
  const companions = (cat?.related ?? []).map((s) => catBySlug(s)).filter((c): c is NonNullable<typeof c> => !!c).slice(0, 4);
  const relArticles = articles.filter((a) => cat && (a.links.includes(cat.slug) || cat.related.some((r) => a.links.includes(r)))).slice(0, 3);
  const row = (k: string, val: React.ReactNode) => (val ? <div className="kv" key={k}><dt>{k}</dt><dd>{val}</dd></div> : null);
  const pig = p.pigment;
  const desc = en ? p.descriptionEn : p.descriptionVi;
  const usage = en ? p.usageEn : p.usageVi;
  const notes = en ? p.notesEn : p.notesVi;
  const safety = en ? p.safetyEn : p.safetyVi;
  const nImgs = Math.max(p.images.length, 1);
  const label = (x: typeof v) => vLabel(x, lang);
  const composition = en ? p.compositionEn : p.composition;

  return (
    <article className="section detail">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to={homePath(lang)}>{t('home')}</Link><span aria-hidden="true">/</span>
          <Link to={allPath(lang)}>{t('navItems')}</Link>
          {cat && <><span aria-hidden="true">/</span><Link to={catPath(cat, lang)}>{en ? cat.enName : cat.vi}</Link></>}
          {code && <><span aria-hidden="true">/</span><span>{code}</span></>}
        </nav>

        <div className="detail-top">
          <div className="gallery" aria-label={t('gallery')}>
            <div className="gallery-main"><Media product={p} index={img} /></div>
            {nImgs > 1 && (
              <div className="thumbs">
                {Array.from({ length: nImgs }).map((_, i) => (
                  <button key={i} type="button" aria-pressed={img === i} aria-label={`${t('gallery')} ${i + 1}`} onClick={() => setImg(i)}><Media product={p} index={i} /></button>
                ))}
              </div>
            )}
          </div>

          <div className="info">
            <h1 className="h1 detail-name">{pName(p, lang)}</h1>
            {p.originalName && <p className="detail-orig" lang="zh">{p.originalName}</p>}
            <p className="detail-en">{pSub(p, lang)}</p>

            <p className="detail-price">
              {isImport ? t('contactPriceLong') : v.price ? <>{vnd(v.price, lang)} <span className="unit">{unitLabel}</span></> : t('priceUpdating')}
            </p>
            <p className="small muted">{isImport ? t('importNote') : t('priceNote')}</p>

            {p.variants.length > 1 && (
              p.variants.length > 8 ? (
                <label className="field variant-select">
                  <span className="label">{t('format')}</span>
                  <select value={vi} onChange={(e) => setVi(Number(e.target.value))}>
                    {p.variants.map((x, i) => <option key={x.sku} value={i}>{label(x)}{x.price ? ` — ${vnd(x.price, lang)}` : ''}</option>)}
                  </select>
                </label>
              ) : (
                <div className="variants" role="group" aria-label={t('format')}>
                  {p.variants.map((x, i) => (
                    <button key={x.sku} type="button" aria-pressed={vi === i} onClick={() => setVi(i)}>{label(x)}</button>
                  ))}
                </div>
              )
            )}
            <p><Stock status={v.stockStatus} /></p>

            <dl className="kvs">
              {row(t('brand'), p.brand)}
              {row(t('origin'), p.origin ? originLabel(p.origin, lang) : null)}
              {row(t('materialType'), typeLabel(p, lang))}
              {row(t('composition'), composition)}
              {row(t('format'), p.variants.length > 1 ? pPack(p, lang) : label(v))}
              {row('SKU', v.sku)}
            </dl>

            <ContactButtons name={pName(p, lang)} variant={p.variants.length > 1 ? label(v) : undefined} order={isImport} />
            {natural && <p className="small muted lot-note">{t('lotNote')}</p>}
          </div>
        </div>

        <div className="detail-body">
          <section>
            <h2 className="h3">{t('description')}</h2>
            {desc.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
            {p.contents && p.contents.length > 0 && (
              <>
                <h3 className="h4">{t('contents')}</h3>
                <ul className="plain">{p.contents.map((c, i) => <li key={i}>{c}</li>)}</ul>
              </>
            )}
          </section>

          <section>
            <h2 className="h3">{t('specs')}</h2>
            <dl className="kvs kvs-wide">
              {p.specifications.map((s) => row(en ? s.labelEn : s.labelVi, en ? s.valueEn : s.value))}
            </dl>
            {pig && (
              <>
                <h3 className="h4">{t('pigmentInfo')}</h3>
                <dl className="kvs kvs-wide">
                  {row(t('pigSource'), en ? pig.sourceEn : pig.source)}
                  {row(t('pigClass'), pig.pigmentClass)}
                  {row(t('pigChem'), pig.chemistry)}
                  {row(t('pigColour'), pig.colourTraits)}
                  {row(t('pigOpacity'), pig.opacity)}
                  {row(t('pigGrain'), pig.grain)}
                  {row(t('pigUse'), en ? pig.useEn : pig.use)}
                </dl>
              </>
            )}
          </section>

          {p.extra.map((e) => (
            <section key={e.titleVi}>
              <h2 className="h3">{en ? e.titleEn : e.titleVi}</h2>
              <ul className="plain">{(en ? e.itemsEn : e.itemsVi).map((x, i) => <li key={i}>{x}</li>)}</ul>
            </section>
          ))}

          {p.variants.length > 1 && (
            <section className="span-2">
              <h2 className="h3">{t('priceTable')}</h2>
              <div className="table-wrap">
                <table className="tbl tbl-sm">
                  <thead><tr><th>{t('format')}</th><th>SKU</th><th className="num">{t('colPrice')}</th><th>{t('colStock')}</th></tr></thead>
                  <tbody>
                    {p.variants.map((x, i) => (
                      <tr key={x.sku} className={i === vi ? 'is-on' : ''}>
                        <td><button type="button" className="link-btn" onClick={() => { setVi(i); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{label(x)}</button></td>
                        <td className="muted">{x.sku}</td>
                        <td className="num">{isImport ? t('contactPrice') : vnd(x.price, lang) ?? '—'}</td>
                        <td><Stock status={x.stockStatus} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {(usage.length > 0 || notes.length > 0 || safety.length > 0) && (
            <section className="span-2 cols">
              {usage.length > 0 && <div><h2 className="h3">{t('usageOnSilk')}</h2><ol className="plain">{usage.map((u, i) => <li key={i}>{u}</li>)}</ol></div>}
              {(notes.length > 0 || safety.length > 0) && (
                <div>
                  {notes.length > 0 && <><h2 className="h3">{t('notes')}</h2><ul className="plain">{notes.map((u, i) => <li key={i}>{u}</li>)}</ul></>}
                  {safety.length > 0 && <><h2 className="h4">{t('safety')}</h2><ul className="plain">{safety.map((u, i) => <li key={i}>{u}</li>)}</ul></>}
                </div>
              )}
            </section>
          )}
        </div>

        {(companions.length > 0 || relArticles.length > 0) && (
          <div className="detail-links">
            {companions.length > 0 && (
              <div><h2 className="h3">{t('companions')}</h2>
                <ul className="chips">{companions.map((c) => <li key={c.slug}><Link to={catPath(c, lang)}>{en ? c.enName : c.vi}</Link></li>)}</ul></div>
            )}
            {relArticles.length > 0 && (
              <div><h2 className="h3">{t('relatedArticles')}</h2>
                <ul className="plain">{relArticles.map((a) => <li key={a.slug}><Link to={articlePath(a, lang)}>{en ? a.titleEn : a.titleVi}</Link> <span className="muted small">{genres.find((g) => g.id === a.genre)?.[lang]}</span></li>)}</ul></div>
            )}
          </div>
        )}

        <h2 className="h2 related-h">{t('related')}</h2>
        <div className="grid">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
      </div>
    </article>
  );
}
