import { Link, useSearchParams } from 'react-router-dom';
import { useI18n } from '../i18n';
import { articles, genres, minutes } from '../data/articles';
import { articlePath, articlesPath } from '../lib/paths';
import { fmtDate } from '../lib/content';

export function Articles() {
  const { t, lang } = useI18n();
  const [sp] = useSearchParams();
  const g = sp.get('genre');
  const list = g ? articles.filter((a) => a.genre === g) : articles;
  const live = genres.filter((x) => articles.some((a) => a.genre === x.id));
  return (
    <section className="section">
      <div className="wrap">
        <h1 className="h1">{t('navArticles')}</h1>
        <p className="lead cat-intro">{t('articlesIntro')}</p>
        <div className="articles-body">
          <aside className="genres" aria-label={t('genre')}>
            <h2 className="legend">{t('genre')}</h2>
            <ul className="cat-links">
              <li><Link to={articlesPath(lang)} aria-current={!g ? 'page' : undefined}>{t('allGenres')}</Link><span className="muted">{articles.length}</span></li>
              {live.map((x) => (
                <li key={x.id}><Link to={`${articlesPath(lang)}?genre=${x.id}`} aria-current={g === x.id ? 'page' : undefined}>{x[lang]}</Link><span className="muted">{articles.filter((a) => a.genre === x.id).length}</span></li>
              ))}
            </ul>
          </aside>
          <div className="grid grid-3-fixed">
            {list.map((a) => (
              <Link key={a.slug} to={articlePath(a, lang)} className="acard">
                <div className="acard-media" aria-hidden="true" />
                <p className="acard-genre">{genres.find((x) => x.id === a.genre)?.[lang]}</p>
                <h2 className="acard-title">{lang === 'en' ? a.titleEn : a.titleVi}</h2>
                <p className="acard-sum">{lang === 'en' ? a.summaryEn : a.summaryVi}</p>
                <p className="acard-meta">{fmtDate(a.date, lang)} · {minutes(a, lang)} {t('minRead')}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
