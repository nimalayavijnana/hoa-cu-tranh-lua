import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { products } from '../data/products';
import { catPages, productsOf } from '../data/categories';
import { studies } from '../data/studies';
import { site } from '../data/site';
import { ProductCard } from '../components/ProductCard';
import { imgSrc } from '../components/Media';
import { allPath, aboutPath, catPath } from '../lib/paths';

export function Home() {
  const { t, lang } = useI18n();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-text">
            <h1 className="hero-title">{t('heroH1')}</h1>
            <p className="hero-intro">{t('heroIntro')}</p>
            <Link to={allPath(lang)} className="btn btn-solid">{t('heroCta')}</Link>
          </div>
          <div className="hero-art" style={site.heroImage ? { backgroundImage: `url(${imgSrc(site.heroImage)})` } : undefined}
            role={site.heroImage ? 'img' : undefined} aria-label={site.heroImage ? site.heroAlt : undefined} aria-hidden={site.heroImage ? undefined : true}>
            {!site.heroImage && <span lang="zh">礦物<br />顏料</span>}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2">{t('categories')}</h2>
          <ul className="tiles">
            {catPages.map((c) => {
              const n = productsOf(c, products).length;
              const label = lang === 'en' ? c.enName : c.vi;
              const inner = (
                <>
                  <span className="tile-name">{label}</span>
                  <span className="tile-count">{n > 0 ? `${n} ${lang === 'en' && n === 1 ? 'product' : t('products')}` : t('soon')}</span>
                </>
              );
              return (
                <li key={c.slug}>
                  {n > 0 ? <Link className="tile" to={catPath(c, lang)}>{inner}</Link> : <div className="tile tile-off">{inner}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section section-paper">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">{t('featured')}</h2>
            <Link to={allPath(lang)} className="text-link">{t('viewAll')}</Link>
          </div>
          <div className="grid">{featured.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap studies">
          <div className="studies-head">
            <h2 className="h2">{t('studies')}</h2>
            <p className="muted small">{t('studiesNote')}</p>
          </div>
          <div className="studies-list">
            {studies.map((s) => {
              const c = lang === 'en' ? s.en : s.vi;
              return (
                <article key={s.glyph} className="study">
                  <span className="study-glyph" lang="zh" aria-hidden="true">{s.glyph}</span>
                  <div>
                    <h3 className="h3">{c.title}</h3>
                    <p>{c.body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-ink">
        <div className="wrap about-home">
          <h2 className="h2">{t('aboutTitle')}</h2>
          <div>
            <p className="lead">{t('aboutBody1')}</p>
            <Link to={aboutPath(lang)} className="text-link text-link-light">{t('navAbout')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
