import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { allPath } from '../lib/paths';
import { site } from '../data/site';
import { studies } from '../data/studies';

export function About() {
  const { t, lang } = useI18n();
  return (
    <section className="section">
      <div className="wrap page-narrow">
        <h1 className="h1">{t('aboutTitle')}</h1>
        <p className="lead">{t('aboutBody1')}</p>
        <p>{t('aboutBody2')}</p>
        <p>{t('audience')}</p>

        <h2 className="h2 about-h">{t('philosophy')}</h2>
        {studies.map((s) => { const c = lang === 'en' ? s.en : s.vi; return <div key={c.title} className="about-note"><h3 className="h3">{c.title}</h3><p>{c.body}</p></div>; })}

        <h2 className="h2 about-h">{t('howToOrder')}</h2>
        <ol className="plain steps">{(['order1', 'order2', 'order3', 'order4'] as const).map((k) => <li key={k}>{t(k)}</li>)}</ol>
        <p className="muted">{t('policyReturn')}</p>

        {site.address && (<><h2 className="h2 about-h">{t('visit')}</h2><p>{site.address}</p></>)}
        <p><Link to={allPath(lang)} className="btn btn-solid">{t('heroCta')}</Link></p>
      </div>
    </section>
  );
}
