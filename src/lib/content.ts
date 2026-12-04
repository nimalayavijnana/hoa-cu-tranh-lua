import type { Product, Variant } from '../data/types';
import type { Lang } from './paths';

export const pName = (p: Product, l: Lang) => (l === 'en' ? p.nameEn : p.nameVi);
export const pSub = (p: Product, l: Lang) => (l === 'en' ? p.nameVi : p.nameEn);
export const pPack = (p: Product, l: Lang) => (l === 'en' ? p.packagingEn : p.packaging);
export const vLabel = (v: Variant, l: Lang) => (l === 'en' ? v.labelEn ?? v.label : v.label);
export const typeLabel = (p: Product, l: Lang) => (l === 'en' ? p.materialTypeEn : p.materialType);
export const isQuote = (p: Product) => p.stockStatus === 'import';           // hàng Nhật: liên hệ báo giá
export const codeOf = (p: Product) => p.specifications.find((s) => s.labelVi === 'Mã màu')?.value ?? null;

const ORIGINS: Record<string, string> = { 'Nhật Bản': 'Japan', 'Trung Quốc': 'China', 'Hàn Quốc': 'Korea', 'Việt Nam': 'Vietnam' };
export const originLabel = (o: string, l: Lang) => (l === 'en' ? ORIGINS[o] ?? o : o);

export const fmtDate = (iso: string, l: Lang) => {
  const [y, m, d] = iso.split('-').map(Number);
  return l === 'en' ? `${d} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m - 1]} ${y}` : `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
};
