import type { Product, Variant } from '../data/types';
import type { Lang } from './paths';

export const pName = (p: Product, l: Lang) => (l === 'en' ? p.nameEn : p.nameVi);
export const pSub = (p: Product, l: Lang) => (l === 'en' ? p.nameVi : p.nameEn);
export const pPack = (p: Product, l: Lang) => (l === 'en' ? p.packagingEn : p.packaging);
export const vLabel = (v: Variant, l: Lang) => (l === 'en' ? v.labelEn ?? v.label : v.label);
export const typeLabel = (p: Product, l: Lang) => (l === 'en' ? p.materialTypeEn : p.materialType);

const ORIGINS: Record<string, string> = { 'Nhật Bản': 'Japan', 'Trung Quốc': 'China', 'Hàn Quốc': 'Korea', 'Việt Nam': 'Vietnam' };
export const originLabel = (o: string, l: Lang) => (l === 'en' ? ORIGINS[o] ?? o : o);
