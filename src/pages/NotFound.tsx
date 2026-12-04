import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { allPath } from '../lib/paths';

export function NotFound() {
  const { t, lang } = useI18n();
  return (
    <section className="section"><div className="wrap page-narrow">
      <h1 className="h1">404</h1>
      <p>{t('notFound')}</p>
      <p><Link className="btn btn-line" to={allPath(lang)}>{t('back')}</Link></p>
    </div></section>
  );
}
