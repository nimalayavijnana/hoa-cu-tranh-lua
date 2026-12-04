import { products } from '../data/products';
import { catPages, type CatPage } from '../data/categories';
import { articles, type Article } from '../data/articles';
import type { Product } from '../data/types';

export type Lang = 'vi' | 'en';

// Mỗi trang có hai địa chỉ: tiếng Việt ở gốc, tiếng Anh dưới /en/. GitHub Pages cần "/" cuối.
export const homePath = (l: Lang) => (l === 'en' ? '/en/' : '/');
export const allPath = (l: Lang) => (l === 'en' ? '/en/silk-painting-materials/' : '/vat-lieu-ve-tranh-lua/');
export const aboutPath = (l: Lang) => (l === 'en' ? '/en/about/' : '/gioi-thieu/');
export const catPath = (c: Pick<CatPage, 'slug' | 'slugEn'>, l: Lang) => (l === 'en' ? `/en/${c.slugEn}/` : `/${c.slug}/`);
export const articlesPath = (l: Lang) => (l === 'en' ? '/en/articles/' : '/bai-viet/');
export const articlePath = (a: Pick<Article, 'slug' | 'slugEn'>, l: Lang) => (l === 'en' ? `/en/articles/${a.slugEn}/` : `/bai-viet/${a.slug}/`);
export const workshopsPath = (l: Lang) => (l === 'en' ? '/en/workshops/' : '/workshop-lop-hoc/');
export const productPath = (p: Pick<Product, 'slug' | 'slugEn'>, l: Lang) => (l === 'en' ? `/en/products/${p.slugEn}/` : `/san-pham/${p.slug}/`);

export type Route =
  | { type: 'home' | 'all' | 'about' | 'articles' | 'workshops' | 'notfound'; lang: Lang }
  | { type: 'article'; lang: Lang; article: Article }
  | { type: 'cat'; lang: Lang; cat: CatPage }
  | { type: 'product'; lang: Lang; product: Product };

/** pathname: đường dẫn bên trong website (đã bỏ phần basename). */
export function resolve(pathname: string): Route {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  const parts = clean.split('/').filter(Boolean);
  const lang: Lang = parts[0] === 'en' ? 'en' : 'vi';
  const rest = lang === 'en' ? parts.slice(1) : parts;
  const key = rest.join('/');
  if (key === '') return { type: 'home', lang };
  if (key === (lang === 'en' ? 'silk-painting-materials' : 'vat-lieu-ve-tranh-lua')) return { type: 'all', lang };
  if (key === (lang === 'en' ? 'about' : 'gioi-thieu')) return { type: 'about', lang };
  if (key === (lang === 'en' ? 'articles' : 'bai-viet')) return { type: 'articles', lang };
  if (key === (lang === 'en' ? 'workshops' : 'workshop-lop-hoc')) return { type: 'workshops', lang };
  const ap = lang === 'en' ? 'articles/' : 'bai-viet/';
  if (key.startsWith(ap)) {
    const s = key.slice(ap.length);
    const article = articles.find((a) => (lang === 'en' ? a.slugEn : a.slug) === s);
    if (article) return { type: 'article', lang, article };
  }
  const cat = catPages.find((c) => (lang === 'en' ? c.slugEn : c.slug) === key);
  if (cat) return { type: 'cat', lang, cat };
  const prefix = lang === 'en' ? 'products/' : 'san-pham/';
  if (key.startsWith(prefix)) {
    const s = key.slice(prefix.length);
    const product = products.find((p) => (lang === 'en' ? p.slugEn : p.slug) === s);
    if (product) return { type: 'product', lang, product };
  }
  return { type: 'notfound', lang };
}

/** Địa chỉ tương ứng ở ngôn ngữ khác (dùng cho nút VI/EN và hreflang). */
export function counterpart(pathname: string, target: Lang): string {
  const r = resolve(pathname);
  if (r.lang === target) return pathname;
  switch (r.type) {
    case 'all': return allPath(target);
    case 'about': return aboutPath(target);
    case 'articles': return articlesPath(target);
    case 'workshops': return workshopsPath(target);
    case 'article': return articlePath(r.article, target);
    case 'cat': return catPath(r.cat, target);
    case 'product': return productPath(r.product, target);
    default: return homePath(target);
  }
}
