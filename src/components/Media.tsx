import type { Product } from '../data/types';
import { useI18n } from '../i18n';

const src = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

/** Ảnh sản phẩm; chưa có ảnh thì hiện khung giấy với tên gốc. */
export function Media({ product, index = 0 }: { product: Product; index?: number }) {
  const { t, lang } = useI18n();
  const img = product.images[index];
  if (img) return <img className="media-img" src={src(img)} alt={lang === 'en' ? `${product.nameEn} (${product.nameVi})` : `${product.nameVi} (${product.nameEn})`} loading="lazy" />;
  return (
    <div className="media-ph" aria-label={t('noImage')}>
      {product.originalName && <span className="media-glyph" lang="zh">{product.originalName}</span>}
      <span className="media-cap">{t('noImage')}</span>
    </div>
  );
}
export { src as imgSrc };
