import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { site, isPlaceholder } from '../data/site';
import { channelUrl } from '../lib/contact';
import { catPages, productsOf } from '../data/categories';
import { products } from '../data/products';
import { catPath, aboutPath } from '../lib/paths';

export function Footer() {
  const { t, lang } = useI18n();
  const link = (label: string, url: string) =>
    isPlaceholder(url) ? <li key={label} className="muted">{label}: {t('updating')}</li> : <li key={label}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>;
  const live = catPages.filter((c) => productsOf(c, products).length > 0);
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="logo-a footer-logo">{site.name}</p>
          <p className="logo-b">{site.suffix}</p>
        </div>
        <div>
          <h2 className="foot-h">{t('categories')}</h2>
          <ul>
            {live.map((c) => <li key={c.slug}><Link to={catPath(c, lang)}>{lang === 'en' ? c.enName : c.vi}</Link></li>)}
            <li><Link to={aboutPath(lang)}>{t('navAbout')}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="foot-h">{t('footerContact')}</h2>
          <ul>
            {link('Facebook', channelUrl('facebook'))}
            {link('Instagram', channelUrl('instagram'))}
            {link(`Zalo ${site.zalo}`, channelUrl('zalo'))}
            {isPlaceholder(site.email) ? <li className="muted">Email: {t('updating')}</li> : <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
            {site.address && <li>{site.address}</li>}
          </ul>
        </div>
        <div>
          <h2 className="foot-h">{t('footerInfo')}</h2>
          <ul className="policy">
            <li>{t('policyNoShop')}</li>
            <li>{t('policyReturn')}</li>
            <li>{t('policyColour')}</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-end"><span>© {new Date().getFullYear()} {site.name} – {site.suffix}</span></div>
    </footer>
  );
}
