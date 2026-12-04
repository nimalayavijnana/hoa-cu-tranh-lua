import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { products } from '../data/products';
import { catGroups, catBySlug, productsOf } from '../data/categories';
import { articles, genres, minutes } from '../data/articles';
import { workshops } from '../data/workshops';
import { site } from '../data/site';
import { ProductCard } from '../components/ProductCard';
import { imgSrc } from '../components/Media';
import { allPath, aboutPath, articlePath, articlesPath, catPath, workshopsPath } from '../lib/paths';
import { fmtDate } from '../lib/content';

export function Home() {
  const { t, lang } = useI18n();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const latest = articles.slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-text">
            <h1 className="hero-title">{t('heroH1')}</h1>
            <p className="hero-intro">{t('heroIntro')}</p>
            <div className="hero-actions">
              <Link to={allPath(lang)} className="btn btn-solid">{t('heroCta')}</Link>
              <Link to={articlesPath(lang)} className="text-link">{t('readGuide')}</Link>
            </div>
          </div>
          <div className="hero-art" style={site.heroImage ? { backgroundImage: `url(${imgSrc(site.heroImage)})` } : undefined}
            role={site.heroImage ? 'img' : undefined} aria-label={site.heroImage ? site.heroAlt : undefined} aria-hidden={site.heroImage ? undefined : true} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2">{t('categories')}</h2>
          <div className="groups">
            {catGroups.map((g) => {
              const head = g.head ? catBySlug(g.head) : null;
              const items = g.items.map((s) => catBySlug(s)!).filter((c) => productsOf(c, products).length > 0);
              return (
                <div key={g.id} className="group">
                  <h3 className="group-h">{head ? <Link to={catPath(head, lang)}>{lang === 'en' ? g.en : g.vi}</Link> : (lang === 'en' ? g.en : g.vi)}</h3>
                  <ul>
                    {items.map((c) => (
                      <li key={c.slug}><Link to={catPath(c, lang)}><span>{lang === 'en' ? c.enName : c.vi}</span><span className="muted">{productsOf(c, products).length}</span></Link></li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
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
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">{t('latestArticles')}</h2>
            <Link to={articlesPath(lang)} className="text-link">{t('allArticles')}</Link>
          </div>
          <div className="grid grid-3-fixed">
            {latest.map((a) => (
              <Link key={a.slug} to={articlePath(a, lang)} className="acard">
                <div className="acard-media" aria-hidden="true" />
                <p className="acard-genre">{genres.find((g) => g.id === a.genre)?.[lang]}</p>
                <h3 className="acard-title">{lang === 'en' ? a.titleEn : a.titleVi}</h3>
                <p className="acard-meta">{fmtDate(a.date, lang)} · {minutes(a, lang)} {t('minRead')}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="wrap invite">
          <h2 className="h2">{t('workshopsTitle')}</h2>
          <div>
            <p className="lead">{workshops.length ? t('workshopsIntro') : t('workshopsInvite')}</p>
            <Link to={workshopsPath(lang)} className="text-link">{t('navWorkshops')}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap invite">
          <h2 className="h2">{t('aboutTitle')}</h2>
          <div>
            <p className="lead">{t('aboutBody1')}</p>
            <Link to={aboutPath(lang)} className="text-link">{t('navAbout')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
