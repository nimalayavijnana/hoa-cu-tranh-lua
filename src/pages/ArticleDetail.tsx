import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n';
import { genres, minutes } from '../data/articles';
import { catBySlug } from '../data/categories';
import { articlesPath, catPath, resolve } from '../lib/paths';
import { fmtDate } from '../lib/content';
import { NotFound } from './NotFound';

export function ArticleDetail() {
  const { pathname } = useLocation();
  const { t, lang } = useI18n();
  const r = resolve(pathname);
  if (r.type !== 'article') return <NotFound />;
  const a = r.article;
  const body = lang === 'en' ? a.bodyEn : a.bodyVi;
  return (
    <article className="section">
      <div className="wrap page-narrow">
        <p className="acard-genre">{genres.find((g) => g.id === a.genre)?.[lang]}</p>
        <h1 className="h1">{lang === 'en' ? a.titleEn : a.titleVi}</h1>
        <p className="acard-meta">{fmtDate(a.date, lang)} · {minutes(a, lang)} {t('minRead')}</p>
        <div className="prose">
          {body.map((b, i) => 'h' in b ? <h2 key={i} className="h3">{b.h}</h2> : 'p' in b ? <p key={i}>{b.p}</p>
            : 'ol' in b ? <ol key={i} className="plain">{b.ol.map((x, j) => <li key={j}>{x}</li>)}</ol> : <ul key={i} className="plain">{b.ul.map((x, j) => <li key={j}>{x}</li>)}</ul>)}
        </div>
        <h2 className="h3 about-h">{t('companions')}</h2>
        <ul className="chips">
          {a.links.map((s) => { const c = catBySlug(s); return c ? <li key={s}><Link to={catPath(c, lang)}>{lang === 'en' ? c.enName : c.vi}</Link></li> : null; })}
        </ul>
        <p><Link to={articlesPath(lang)} className="text-link">{t('backArticles')}</Link></p>
      </div>
    </article>
  );
}
