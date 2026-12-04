// Dựng sẵn HTML cho từng trang để Google đọc được nội dung, title, mô tả và dữ liệu có cấu trúc ngay lập tức.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssr = path.resolve('dist-ssr/entry-server.js');
const { render, allRoutes } = await import(pathToFileURL(ssr).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const siteUrl = (process.env.VITE_SITE_URL || '').replace(/\/$/, '');

const page = (p) => {
  const { html, head, lang } = render(p);
  return template
    .replace('<html lang="vi">', `<html lang="${lang}">`)
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace('<!--seo-head-->', head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
};

const write = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

const routes = allRoutes();
for (const r of routes) {
  write(r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, r.path, 'index.html'), page(r.path));
}
// Trang 404 (GitHub Pages dùng file này cho địa chỉ không tồn tại)
write(path.join(dist, '404.html'), page('/khong-ton-tai/'));

// sitemap + robots
const today = new Date().toISOString().slice(0, 10);
const urls = routes.filter((r) => r.index);
if (siteUrl) {
  const entry = (r) => {
    const { alternates } = render(r.path);
    const alt = ['vi', 'en'].filter((l) => alternates[l]).map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${siteUrl}${alternates[l]}"/>`).join('');
    return `  <url><loc>${siteUrl}${r.path}</loc><lastmod>${today}</lastmod>${alt}</url>`;
  };
  write(path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    urls.map(entry).join('\n') + `\n</urlset>\n`);
  write(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
} else {
  write(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n`);
  console.warn('⚠ Chưa đặt VITE_SITE_URL: bỏ qua sitemap.xml và canonical. Đặt biến này khi build chính thức.');
}
console.log(`Prerender xong ${routes.length} trang + 404${siteUrl ? ' + sitemap.xml' : ''}.`);
