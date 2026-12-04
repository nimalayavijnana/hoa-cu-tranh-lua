import { products } from '../data/products';
import { catPages, productsOf } from '../data/categories';
import { site, isPlaceholder } from '../data/site';
import { articles } from '../data/articles';
import { workshops } from '../data/workshops';
import { allPath, aboutPath, articlePath, articlesPath, catPath, homePath, productPath, workshopsPath, resolve, counterpart, type Lang } from './paths';
import { vnd } from './format';

export interface Meta {
  lang: Lang;
  title: string;
  description: string;
  path: string;          // đường dẫn chuẩn (canonical) tính từ gốc website, có "/" cuối
  alternates: { vi?: string; en?: string };   // hreflang
  robots: string;
  ogType: 'website' | 'product';
  jsonLd: object[];
}

export const HOME_TITLE = { vi: 'Họa Cụ Tranh Lụa – Màu Khoáng, Màu Nhật Bản & Vật Liệu Hội Họa', en: 'Silk Painting Materials – Mineral Pigments, Japanese Colours & Art Supplies' };
export const HOME_DESC = {
  vi: 'Khám phá các loại màu khoáng, màu Nhật Bản, màu nước, Gofun, Nikawa, lụa vẽ và họa cụ chuyên dụng cho hội họa trên lụa.',
  en: 'Explore mineral pigments, Japanese colours, watercolour, gofun, nikawa glue, painting silk and specialist tools for painting on silk.',
};

const brand = (l: Lang) => (l === 'en' ? site.shortNameEn : site.shortName);
const abs = (path: string) => (site.url ? site.url + path : '');
const clip = (s: string, n: number) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
const INDEX = 'index,follow,max-image-preview:large';
const NOINDEX = 'noindex,follow';
const AVAIL: Record<string, string | undefined> = {
  'in-stock': 'https://schema.org/InStock', 'out-of-stock': 'https://schema.org/OutOfStock', preorder: 'https://schema.org/PreOrder', import: 'https://schema.org/PreOrder', contact: undefined,
};

const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, ...(site.url ? { item: abs(it.path) } : {}) })),
});

/** pathname: đường dẫn bên trong website (đã bỏ phần basename). */
export function getMeta(pathname: string, hasQuery = false): Meta {
  const r = resolve(pathname);
  const l = r.lang;
  const home = l === 'en' ? 'Home' : 'Trang chủ';
  const mk = (m: Omit<Meta, 'lang' | 'alternates' | 'robots'> & { index: boolean }): Meta => {
    const ok = m.index && !hasQuery;
    const { index: _i, ...rest } = m;
    return { ...rest, lang: l, robots: ok ? INDEX : NOINDEX,
      alternates: ok ? { vi: counterpart(m.path, 'vi'), en: counterpart(m.path, 'en') } : {} };
  };

  if (r.type === 'home') {
    const sameAs = [site.facebook, site.instagram].filter((u) => !isPlaceholder(u));
    return mk({
      index: true, title: HOME_TITLE[l], description: HOME_DESC[l], path: homePath(l), ogType: 'website',
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'WebSite', name: brand(l), alternateName: l === 'en' ? site.shortName : site.suffix, inLanguage: l,
          ...(site.url ? { url: abs(homePath(l)), potentialAction: { '@type': 'SearchAction', target: `${abs(allPath(l))}?q={search_term_string}`, 'query-input': 'required name=search_term_string' } } : {}) },
        { '@context': 'https://schema.org', '@type': 'Store', name: brand(l), ...(site.url ? { url: abs(homePath(l)) } : {}), ...(sameAs.length ? { sameAs } : {}),
          ...(site.address ? { address: { '@type': 'PostalAddress', streetAddress: site.addressParts.street, addressLocality: site.addressParts.ward, addressRegion: site.addressParts.city, addressCountry: 'VN' } } : {}) },
      ],
    });
  }
  if (r.type === 'all') {
    const name = l === 'en' ? 'Silk painting materials' : 'Vật liệu vẽ tranh lụa';
    return mk({
      index: true, path: allPath(l), ogType: 'website',
      title: l === 'en' ? 'Silk Painting Materials – Mineral Pigments, Silk, Brushes & Tools | Silk Painting Materials' : 'Vật Liệu Vẽ Tranh Lụa – Màu Khoáng, Lụa, Cọ, Họa Cụ | Họa Cụ Tranh Lụa',
      description: l === 'en' ? 'All materials for silk painting: mineral pigments, gofun, glue, painting silk, brushes and tools. Search, filter and compare prices by format.'
        : 'Toàn bộ vật liệu vẽ tranh lụa: màu khoáng, hồ phấn Gofun, keo, lụa vẽ, cọ và dụng cụ. Tìm kiếm, lọc và so sánh giá theo quy cách.',
      jsonLd: [breadcrumb([{ name: home, path: homePath(l) }, { name, path: allPath(l) }])],
    });
  }
  if (r.type === 'about') {
    return mk({
      index: true, path: aboutPath(l), ogType: 'website',
      title: l === 'en' ? `About | ${brand(l)}` : `Giới Thiệu | ${brand(l)}`,
      description: l === 'en' ? 'Silk Painting Materials introduces, supplies and lists prices for mineral pigments and specialist tools for painting on silk. Order via Facebook, Instagram or Zalo.'
        : 'Họa Cụ Tranh Lụa giới thiệu, cung cấp và tra cứu giá màu khoáng, họa cụ chuyên dụng cho hội họa trên lụa. Đặt mua qua Facebook, Instagram, Zalo.',
      jsonLd: [breadcrumb([{ name: home, path: homePath(l) }, { name: l === 'en' ? 'About' : 'Giới thiệu', path: aboutPath(l) }])],
    });
  }
  if (r.type === 'cat') {
    const c = r.cat;
    const items = productsOf(c, products);
    const x = l === 'en' ? c.en : c;
    const name = l === 'en' ? c.enName : c.vi;
    return mk({
      index: items.length > 0, title: l === 'en' ? c.en.title : c.title, description: l === 'en' ? c.en.description : c.description, path: catPath(c, l), ogType: 'website',
      jsonLd: [
        breadcrumb([{ name: home, path: homePath(l) }, { name: l === 'en' ? c.enName : c.vi, path: catPath(c, l) }]),
        ...(items.length ? [{
          '@context': 'https://schema.org', '@type': 'CollectionPage', name: x.h1 || name, description: l === 'en' ? c.en.description : c.description, inLanguage: l,
          mainEntity: { '@type': 'ItemList', numberOfItems: items.length,
            itemListElement: items.slice(0, 100).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: l === 'en' ? p.nameEn : p.nameVi, ...(site.url ? { url: abs(productPath(p, l)) } : {}) })) },
        }] : []),
      ],
    });
  }
  if (r.type === 'product') {
    const p = r.product;
    const cat = catPages.find((c) => c.match(p) && c.slug !== 'mau-nhat-ban' && c.slug !== 'mau-trung-quoc');
    const name = l === 'en' ? p.nameEn : p.nameVi;
    const desc = l === 'en' ? p.descriptionEn : p.descriptionVi;
    const first = desc.split('\n\n')[0].split(/(?<=[.!?])\s/).slice(0, 2).join(' ');
    const price = p.stockStatus === 'import' ? (l === 'en' ? ' Contact for pricing.' : ' Liên hệ để nhận báo giá.') : p.price ? (l === 'en' ? ` From ${vnd(p.price, l)}.` : ` Giá từ ${vnd(p.price, l)}.`) : '';
    const kind = p.category === 'mineral' ? (l === 'en' ? ` – ${p.materialTypeEn}` : ` – ${p.materialType}`) : '';
    const title = `${name}${kind} | ${brand(l)}`;
    const description = clip(l === 'en' ? `${p.nameEn} (${p.nameVi}): ${first} Formats: ${p.packagingEn}.${price}` : `${p.nameVi} (${p.nameEn}): ${first} Quy cách ${p.packaging}.${price}`, 158);
    const prices = p.variants.map((v) => v.price).filter((x): x is number => !!x);
    const offers = prices.length
      ? prices.length > 1 && Math.min(...prices) !== Math.max(...prices)
        ? { '@type': 'AggregateOffer', priceCurrency: 'VND', lowPrice: Math.min(...prices), highPrice: Math.max(...prices), offerCount: prices.length }
        : { '@type': 'Offer', priceCurrency: 'VND', price: prices[0], availability: AVAIL[p.stockStatus] }
      : undefined;
    return mk({
      index: true, title, description, path: productPath(p, l), ogType: 'product',
      jsonLd: [{
        '@context': 'https://schema.org', '@type': 'Product', name, alternateName: l === 'en' ? p.nameVi : p.nameEn,
        description: desc.split('\n\n')[0], sku: p.variants[0]?.sku, category: cat ? (l === 'en' ? cat.enName : cat.vi) : undefined,
        ...(p.brand ? { brand: { '@type': 'Brand', name: p.brand } } : {}),
        ...(p.images.length && site.url ? { image: p.images.map((i) => abs('/' + i)) } : {}),
        ...(offers ? { offers } : {}),
      }, breadcrumb([
        { name: home, path: homePath(l) },
        ...(cat ? [{ name: l === 'en' ? cat.enName : cat.vi, path: catPath(cat, l) }] : []),
        { name, path: productPath(p, l) },
      ])],
    });
  }
  if (r.type === 'articles') {
    return mk({
      index: true, path: articlesPath(l), ogType: 'website',
      title: l === 'en' ? 'Articles – Silk Painting Materials Knowledge | Silk Painting Materials' : 'Bài Viết – Kiến Thức Vật Liệu Tranh Lụa | Họa Cụ Tranh Lụa',
      description: l === 'en' ? 'Articles on silk painting materials and technique: mixing glue and mineral pigment, treating silk, choosing brushes, grain size and more.'
        : 'Bài viết về vật liệu và kỹ thuật tranh lụa: pha keo và màu khoáng, xử lý mặt lụa, chọn cọ, cấp hạt màu khoáng và nhiều hơn nữa.',
      jsonLd: [breadcrumb([{ name: home, path: homePath(l) }, { name: l === 'en' ? 'Articles' : 'Bài viết', path: articlesPath(l) }])],
    });
  }
  if (r.type === 'article') {
    const a = r.article;
    const title = l === 'en' ? a.titleEn : a.titleVi;
    const summary = l === 'en' ? a.summaryEn : a.summaryVi;
    return mk({
      index: true, path: articlePath(a, l), ogType: 'website', title: `${title} | ${brand(l)}`, description: clip(summary, 158),
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'Article', headline: title, description: summary, inLanguage: l, datePublished: a.date, dateModified: a.date,
        ...(site.url ? { mainEntityOfPage: abs(articlePath(a, l)) } : {}), author: { '@type': 'Organization', name: brand(l) }, publisher: { '@type': 'Organization', name: brand(l) } },
        breadcrumb([{ name: home, path: homePath(l) }, { name: l === 'en' ? 'Articles' : 'Bài viết', path: articlesPath(l) }, { name: title, path: articlePath(a, l) }])],
    });
  }
  if (r.type === 'workshops') {
    return mk({
      index: workshops.length > 0, path: workshopsPath(l), ogType: 'website',
      title: l === 'en' ? 'Workshops & Courses – Silk Painting | Silk Painting Materials' : 'Workshop & Lớp Học Vẽ Tranh Lụa | Họa Cụ Tranh Lụa',
      description: l === 'en' ? 'Short workshops and long-term courses in silk painting: treating silk, grinding mineral pigment and finishing a work.' : 'Workshop ngắn hạn và lớp học dài hạn về tranh lụa: xử lý lụa, nghiền màu khoáng và hoàn thiện tác phẩm.',
      jsonLd: [breadcrumb([{ name: home, path: homePath(l) }, { name: l === 'en' ? 'Workshops' : 'Workshop & lớp học', path: workshopsPath(l) }])],
    });
  }
  return { lang: 'vi', title: `Không tìm thấy trang | ${site.shortName}`, description: HOME_DESC.vi, path: '/', alternates: {}, robots: NOINDEX, ogType: 'website', jsonLd: [] };
}

/** Mọi trang cần tạo sẵn HTML (cả hai ngôn ngữ), và trang nào đưa vào sitemap. */
export function allRoutes() {
  const list: { path: string; index: boolean }[] = [];
  for (const l of ['vi', 'en'] as Lang[]) {
    list.push({ path: homePath(l), index: true }, { path: allPath(l), index: true }, { path: aboutPath(l), index: true }, { path: articlesPath(l), index: true }, { path: workshopsPath(l), index: workshops.length > 0 });
    articles.forEach((a) => list.push({ path: articlePath(a, l), index: true }));
    catPages.forEach((c) => list.push({ path: catPath(c, l), index: productsOf(c, products).length > 0 }));
    products.forEach((p) => list.push({ path: productPath(p, l), index: true }));
  }
  return list;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Thẻ <head> cho HTML dựng sẵn (Google đọc được ngay mà không cần chạy JavaScript). */
export function renderHead(m: Meta): string {
  const url = abs(m.path);
  const img = site.ogImage && site.url ? abs('/' + site.ogImage) : '';
  const alt = site.url
    ? [m.alternates.vi && `<link rel="alternate" hreflang="vi" href="${esc(abs(m.alternates.vi))}" />`,
       m.alternates.en && `<link rel="alternate" hreflang="en" href="${esc(abs(m.alternates.en))}" />`,
       m.alternates.vi && `<link rel="alternate" hreflang="x-default" href="${esc(abs(m.alternates.vi))}" />`]
    : [];
  const t = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.robots}" />`,
    url ? `<link rel="canonical" href="${esc(url)}" />` : '',
    ...alt,
    `<meta property="og:site_name" content="${esc(brand(m.lang))}" />`,
    `<meta property="og:locale" content="${m.lang === 'en' ? 'en_US' : 'vi_VN'}" />`,
    m.alternates.vi ? `<meta property="og:locale:alternate" content="${m.lang === 'en' ? 'vi_VN' : 'en_US'}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    url ? `<meta property="og:url" content="${esc(url)}" />` : '',
    img ? `<meta property="og:image" content="${esc(img)}" />` : '',
    `<meta name="twitter:card" content="${img ? 'summary_large_image' : 'summary'}" />`,
    `<script type="application/ld+json" id="ld-json">${JSON.stringify(m.jsonLd.length === 1 ? m.jsonLd[0] : m.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ];
  return t.filter(Boolean).join('\n    ');
}

/** Cập nhật thẻ head khi người dùng chuyển trang trong trình duyệt. */
export function applyMeta(m: Meta) {
  document.title = m.title;
  document.documentElement.lang = m.lang;
  const upsert = (sel: string, make: () => HTMLElement, set: (el: HTMLElement) => void) => {
    let el = document.head.querySelector<HTMLElement>(sel);
    if (!el) { el = make(); document.head.appendChild(el); }
    set(el);
  };
  const metaName = (n: string, c: string) => upsert(`meta[name="${n}"]`, () => { const e = document.createElement('meta'); e.setAttribute('name', n); return e; }, (e) => e.setAttribute('content', c));
  const metaProp = (n: string, c: string) => upsert(`meta[property="${n}"]`, () => { const e = document.createElement('meta'); e.setAttribute('property', n); return e; }, (e) => e.setAttribute('content', c));
  metaName('description', m.description);
  metaName('robots', m.robots);
  metaProp('og:title', m.title);
  metaProp('og:description', m.description);
  metaProp('og:locale', m.lang === 'en' ? 'en_US' : 'vi_VN');
  metaProp('og:site_name', brand(m.lang));
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((e) => e.remove());
  if (site.url) {
    upsert('link[rel="canonical"]', () => { const e = document.createElement('link'); e.setAttribute('rel', 'canonical'); return e; }, (e) => e.setAttribute('href', abs(m.path)));
    metaProp('og:url', abs(m.path));
    (['vi', 'en'] as const).forEach((h) => {
      const href = m.alternates[h]; if (!href) return;
      const e = document.createElement('link'); e.setAttribute('rel', 'alternate'); e.setAttribute('hreflang', h); e.setAttribute('href', abs(href)); document.head.appendChild(e);
    });
  }
  upsert('script#ld-json', () => { const e = document.createElement('script'); e.id = 'ld-json'; e.setAttribute('type', 'application/ld+json'); return e; },
    (e) => { e.textContent = JSON.stringify(m.jsonLd.length === 1 ? m.jsonLd[0] : m.jsonLd); });
}
