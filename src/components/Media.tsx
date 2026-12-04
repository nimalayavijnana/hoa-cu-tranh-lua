import type { Product } from '../data/types';
import { useI18n } from '../i18n';
import { codeOf } from '../lib/content';

const src = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

/** Ảnh sản phẩm. Chưa có ảnh: ô mẫu tối giản, màu khoáng hiện mã màu và ghi chú nhỏ. */
export function Media({ product, index = 0 }: { product: Product; index?: number }) {
  const { t, lang } = useI18n();
  const img = product.images[index];
  if (img) return <img className="media-img" src={src(img)} alt={lang === 'en' ? `${product.nameEn} (${product.nameVi})` : `${product.nameVi} (${product.nameEn})`} loading="lazy" />;
  const code = codeOf(product);
  return (
    <div className="media-ph">
      {code && <span className="media-code">{code}</span>}
      <span className="media-cap">{code ? t('swatchNote') : t('photoSoon')}</span>
    </div>
  );
}
export { src as imgSrc };
