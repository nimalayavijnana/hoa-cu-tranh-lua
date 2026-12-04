import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { site, isPlaceholder } from '../data/site';
import { channelUrl } from '../lib/contact';
import { catGroups, catBySlug, productsOf } from '../data/categories';
import { products } from '../data/products';
import { catPath, aboutPath, articlesPath, workshopsPath } from '../lib/paths';

export function Footer() {
  const { t, lang } = useI18n();
  // Chỉ hiện kênh liên hệ đã có thông tin thật.
  const channels = [
    ['Facebook', channelUrl('facebook')],
    ['Instagram', channelUrl('instagram')],
    ['Zalo', channelUrl('zalo')],
  ].filter(([, u]) => !isPlaceholder(u));
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="logo-a footer-logo">{site.name}</p>
          <p className="logo-b">{site.suffix}</p>
          {site.address && <p className="footer-addr">{site.address}</p>}
        </div>
        <div>
          <h2 className="foot-h">{t('navItems')}</h2>
          <ul>
            {catGroups.flatMap((g) => g.items).map((s) => {
              const c = catBySlug(s)!;
              return productsOf(c, products).length > 0 ? <li key={s}><Link to={catPath(c, lang)}>{lang === 'en' ? c.enName : c.vi}</Link></li> : null;
            })}
          </ul>
        </div>
        <div>
          <h2 className="foot-h">{t('footerInfo')}</h2>
          <ul>
            <li><Link to={articlesPath(lang)}>{t('navArticles')}</Link></li>
            <li><Link to={workshopsPath(lang)}>{t('navWorkshops')}</Link></li>
            <li><Link to={aboutPath(lang)}>{t('navAbout')}</Link></li>
          </ul>
          {(channels.length > 0 || !isPlaceholder(site.email)) && (
            <>
              <h2 className="foot-h foot-h2">{t('footerContact')}</h2>
              <ul>
                {channels.map(([label, url]) => <li key={label}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}
                {!isPlaceholder(site.email) && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              </ul>
            </>
          )}
        </div>
        <div>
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
