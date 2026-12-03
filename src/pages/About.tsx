import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { allPath } from '../lib/paths';
import { site } from '../data/site';

export function About() {
  const { t, lang } = useI18n();
  return (
    <section className="section">
      <div className="wrap page-narrow">
        <h1 className="h1">{t('aboutTitle')}</h1>
        <p className="lead">{t('aboutBody1')}</p>
        <p>{t('aboutBody2')}</p>
        <p>{t('audience')}</p>
        {site.address && <p><strong>{t('addressLabel')}:</strong> {site.address}</p>}
        <p><Link to={allPath(lang)} className="btn btn-solid">{t('heroCta')}</Link></p>
      </div>
    </section>
  );
}
