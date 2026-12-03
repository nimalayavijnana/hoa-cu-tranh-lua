import { Link } from 'react-router-dom';
import type { Product } from '../data/types';
import { useI18n } from '../i18n';
import { vnd } from '../lib/format';
import { productPath } from '../lib/paths';
import { originLabel, pName, pPack, pSub } from '../lib/content';
import { Media } from './Media';
import { Stock } from './Stock';

export function ProductCard({ p }: { p: Product }) {
  const { t, lang } = useI18n();
  const price = vnd(p.price, lang);
  const multi = p.variants.length > 1;
  const origin = [p.brand, p.origin ? originLabel(p.origin, lang) : null].filter(Boolean).join(', ');
  return (
    <Link to={productPath(p, lang)} className="card">
      <div className="card-media"><Media product={p} /></div>
      <h3 className="card-name">{pName(p, lang)}</h3>
      <p className="card-sub">{pSub(p, lang)}</p>
      {p.originalName && <p className="card-orig" lang="zh">{p.originalName}</p>}
      {origin && <p className="card-meta">{origin}</p>}
      <p className="card-meta">{pPack(p, lang)}</p>
      <p className="card-price">{price ? <>{multi && <span className="from">{t('from')} </span>}{price}</> : t('priceUpdating')}</p>
      <Stock status={p.stockStatus} />
    </Link>
  );
}
