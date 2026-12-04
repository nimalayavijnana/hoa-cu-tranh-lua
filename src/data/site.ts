// Thông tin chung của website. Thay các giá trị [..] bằng thông tin thật khi có.
export const site = {
  name: 'HỌA CỤ TRANH LỤA',
  suffix: 'SILK PAINTING MATERIALS',
  shortName: 'Họa Cụ Tranh Lụa',
  shortNameEn: 'Silk Painting Materials',
  url: (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, ''), // vd https://hoacutranhlua.vn (đặt khi build)
  facebook: '[FACEBOOK_URL]',
  instagram: '[INSTAGRAM_URL]',
  zalo: '0123456789',
  email: '[EMAIL]',
  address: '106/14/8 đường số 14, phường Thông Tây Hội, TPHCM',
  addressParts: { street: '106/14/8 đường số 14', ward: 'Phường Thông Tây Hội', city: 'TP. Hồ Chí Minh' },
  heroImage: '',          // vd 'images/hero.jpg' (đặt file trong public/images). Để trống = bố cục chữ.
  heroAlt: 'Bột màu khoáng, lụa và cọ vẽ tranh lụa',
  ogImage: '',            // vd 'images/og.jpg' (1200x630) để chia sẻ đẹp trên Facebook/Zalo
};

export const isPlaceholder = (v: string) => !v || /^\[.*\]$/.test(v) || v === '0123456789';
