import type { Product } from './types';

export interface CatPage {
  slug: string;
  slugEn: string;
  vi: string;           // tên ngắn tiếng Việt (menu)
  enName: string;       // tên ngắn tiếng Anh (menu)
  h1: string;
  title: string;        // SEO title
  description: string;  // meta description
  intro: string;
  body: string[];       // nội dung riêng của từng danh mục
  related: string[];    // slug các danh mục liên quan
  match: (p: Product) => boolean;
  en: { h1: string; title: string; description: string; intro: string; body: string[] };
}

const COLOUR = ['mineral', 'gofun', 'watercolor'];
const isFrame = (p: Product) => p.materialType === 'Khung căng';
const isSynthetic = (p: Product) => p.category === 'mineral' && (p.materialType.includes('nhân tạo') || p.materialType.includes('tổng hợp'));

export const catPages: CatPage[] = [
  {
    slug: 'mau-khoang-ve-tranh-lua', slugEn: 'silk-painting-mineral-pigments', vi: 'Màu khoáng', enName: 'Mineral pigments',
    h1: 'Màu khoáng vẽ tranh lụa',
    title: 'Màu Khoáng Vẽ Tranh Lụa – Bột Màu Khoáng Pha Keo | Họa Cụ Tranh Lụa',
    description: 'Bột màu khoáng vẽ tranh lụa, Nihonga và công bút: Đồng lục, Lapis, Lục thanh, đất son… Xem quy cách, bảng giá và nhắn mua trực tiếp.',
    intro: 'Bột màu khoáng dạng khô, pha keo trước khi vẽ, dùng cho tranh lụa, Nihonga và công bút. Mỗi màu có nhiều quy cách để chọn theo nhu cầu.',
    body: [
      'Màu khoáng là bột màu làm từ khoáng vật nghiền thành nhiều cấp hạt. Bột không tự bám lên bề mặt nên được nhào với keo đã tan, thêm nước ấm rồi mới vẽ. Với cùng một màu, hạt thô cho sắc đậm và rực, hạt mịn cho sắc nhạt hơn.',
      'Danh mục gồm bảng màu khoáng thiên nhiên mã MKTN (Đồng lục, Lapis, Lục thanh, San hô đỏ, các loại đất son và nhiều màu khác) và bảng màu khoáng nhân tạo mã MKNT. Mỗi trang sản phẩm ghi rõ quy cách đóng gói, tình trạng hàng và bảng giá theo từng quy cách.',
      'Nếu mới bắt đầu, bạn có thể xem các set màu chia sẵn từng chai 10g. Khi pha màu cần keo vẽ và hồ phấn Gofun để làm nhạt, làm đục màu.',
    ],
    related: ['mau-khoang-thien-nhien', 'mau-khoang-nhan-tao', 'dung-moi-chat-ket-dinh', 'bo-ve-tranh-lua'],
    match: (p) => p.category === 'mineral',
    en: {
      h1: 'Mineral pigments for silk painting',
      title: 'Mineral Pigments for Silk Painting – Glue-Mixed Powder Colours | Silk Painting Materials',
      description: 'Mineral pigment powders for silk painting, Nihonga and gongbi: verdigris, lapis, malachite, red ochre and more. See formats, price lists and message us to order.',
      intro: 'Dry mineral pigment powders, mixed with glue before painting, for silk painting, Nihonga and gongbi. Each colour comes in several formats.',
      body: [
        'Mineral pigments are made from ground minerals in a range of grain sizes. The powder does not adhere on its own, so it is kneaded with dissolved glue and warm water before painting. For the same colour, coarse grains give a deeper, more vivid shade and fine grains a paler one.',
        'This category covers the natural mineral palette (MKTN codes: verdigris, lapis, malachite, red coral, ochres and many more) and the synthetic mineral palette (MKNT codes). Each product page lists its formats, availability and a price table by format.',
        'If you are starting out, look at the sets pre-portioned into 10 g bottles. When mixing you will also need painting glue and gofun to lighten or opacify colours.'],
    },
  },
  {
    slug: 'mau-khoang-thien-nhien', slugEn: 'natural-mineral-pigments', vi: 'Màu khoáng thiên nhiên', enName: 'Natural mineral pigments',
    h1: 'Màu khoáng thiên nhiên vẽ tranh lụa',
    title: 'Màu Khoáng Thiên Nhiên Vẽ Tranh Lụa – Bảng Màu MKTN | Họa Cụ Tranh Lụa',
    description: 'Bảng màu khoáng thiên nhiên mã MKTN cho tranh lụa, Nihonga và công bút. Xem quy cách 10g đến 200g, giá và tình trạng hàng từng màu.',
    intro: 'Bảng màu bột khoáng thiên nhiên mã MKTN; mỗi màu có nhiều quy cách và bảng giá riêng.',
    body: [
      'Mỗi màu trong bảng được đánh mã MKTN kèm số (ví dụ MKTN-169, MKTN-30), giúp tra cứu và đặt lại đúng màu giữa các lần mua. Tên màu ghi theo tiếng Việt, kèm tên tiếng Anh hoặc tên khoáng vật khi có.',
      'Màu có các quy cách 10g, 50g, 100g và 200g. Giá tăng theo khối lượng; xem bảng giá trong trang từng màu. Tình trạng còn hàng hoặc hết hàng được ghi ở từng quy cách. Sắc độ màu khoáng thiên nhiên có thể chênh nhẹ giữa các lô khai thác.',
      'Bột màu khoáng cần pha keo trước khi vẽ. Với màu cần làm nhạt hoặc làm đục, pha thêm hồ phấn Gofun.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'mau-khoang-nhan-tao', 'ho-phan-gofun', 'keo-nikawa'],
    match: (p) => p.category === 'mineral' && p.materialType.includes('thiên nhiên'),
    en: {
      h1: 'Natural mineral pigments for silk painting',
      title: 'Natural Mineral Pigments for Silk Painting – MKTN Colour Chart | Silk Painting Materials',
      description: 'The MKTN natural mineral pigment chart for silk painting, Nihonga and gongbi. See formats from 10 g to 200 g, prices and availability for each colour.',
      intro: 'The natural mineral pigment chart (MKTN codes); every colour has several formats and its own price list.',
      body: [
        'Each colour carries an MKTN code and a number (for example MKTN-169, MKTN-30), which makes it easy to look up and reorder exactly the same colour. Colour names are given in Vietnamese, with an English or mineral name where available.',
        'Colours come in 10 g, 50 g, 100 g and 200 g formats. Price rises with weight; see the price table on each colour page. Availability is shown per format. The shade of natural mineral pigments can vary slightly between mining batches.',
        'Mineral pigment powder must be mixed with glue before painting. To lighten or opacify a colour, mix in gofun.'],
    },
  },
  {
    slug: 'mau-khoang-nhan-tao', slugEn: 'synthetic-mineral-pigments', vi: 'Màu khoáng nhân tạo', enName: 'Synthetic mineral pigments',
    h1: 'Màu khoáng nhân tạo vẽ tranh lụa',
    title: 'Màu Khoáng Nhân Tạo Vẽ Tranh Lụa – Bảng Màu MKNT | Họa Cụ Tranh Lụa',
    description: 'Bảng màu khoáng nhân tạo mã MKNT cho tranh lụa, Nihonga và công bút: Đỏ chu sa, Vàng khoáng, Xanh lục khoáng… Xem quy cách, giá và tình trạng hàng.',
    intro: 'Bảng màu bột khoáng nhân tạo mã MKNT và màu thô tổng hợp M, có tên màu tiếng Việt và nhiều quy cách.',
    body: [
      'Mỗi màu nhân tạo được đánh mã MKNT kèm số (ví dụ MKNT-2 Đỏ chu sa, MKNT-10 Vàng khoáng, MKNT-30 Xanh lục khoáng) và có tên màu tiếng Việt, tên tiếng Anh để dễ chọn. Màu thô tổng hợp M (dạng hạt thô) được xếp chung trong nhóm này.',
      'Bảng màu MKNT có các quy cách 10g, 50g và 100g; màu thô tổng hợp M có quy cách riêng. Giá theo từng quy cách ghi trong trang sản phẩm. Bạn cũng có thể xem set 12 màu nhân tạo chia sẵn từng chai 10g.',
      'Cũng như màu khoáng thiên nhiên, bột màu khoáng nhân tạo được pha keo trước khi vẽ.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'mau-khoang-thien-nhien', 'keo-nikawa', 'bo-ve-tranh-lua'],
    match: isSynthetic,
    en: {
      h1: 'Synthetic mineral pigments for silk painting',
      title: 'Synthetic Mineral Pigments for Silk Painting – MKNT Colour Chart | Silk Painting Materials',
      description: 'The MKNT synthetic mineral pigment chart for silk painting, Nihonga and gongbi: vermilion, mineral yellow, malachite green and more. Formats, prices, availability.',
      intro: 'The synthetic mineral pigment chart (MKNT codes) and synthetic coarse colours (M series), with colour names in Vietnamese and English.',
      body: [
        'Each synthetic colour carries an MKNT code and a number (for example MKNT-2 Vermilion, MKNT-10 Mineral Yellow, MKNT-30 Malachite Green) and has both a Vietnamese and an English name. The coarse synthetic colour (M series) is grouped here too.',
        'MKNT colours come in 10 g, 50 g and 100 g formats; the M series has its own formats. Prices per format are on each product page. You can also look at the 12-colour synthetic set pre-portioned into 10 g bottles.',
        'Like natural mineral pigments, synthetic mineral powders are mixed with glue before painting.'],
    },
  },
  {
    slug: 'mau-nhat-ban', slugEn: 'japanese-colours', vi: 'Màu Nhật Bản', enName: 'Japanese paints & pigments',
    h1: 'Màu Nhật Bản vẽ tranh lụa',
    title: 'Màu Nhật Bản Vẽ Tranh Lụa – Màu Khoáng Nihonga | Họa Cụ Tranh Lụa',
    description: 'Màu Nhật Bản cho tranh lụa và Nihonga: các bộ màu khoáng Iwa-enogu. Liên hệ để nhận báo giá và đặt mua.',
    intro: 'Nhóm màu có xuất xứ Nhật Bản dùng trong hội họa Nihonga và tranh lụa, gồm các bộ màu khoáng Iwa-enogu. Giá theo lô và tỷ giá: liên hệ để nhận báo giá.',
    body: [
      'Nihonga là dòng hội họa truyền thống của Nhật Bản, vẽ bằng bột màu khoáng và hồ phấn pha keo trên lụa hoặc giấy washi.',
      'Iwa-enogu là dòng sắc tố khoáng có độ lấp lánh tự nhiên như pha lê. Các sản phẩm này nhập từ Nhật theo đơn: nhắn để nhận báo giá, xác nhận thời gian và đặt mua.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'ho-phan-gofun', 'bo-ve-tranh-lua'],
    match: (p) => p.origin === 'Nhật Bản' && (COLOUR.includes(p.category) || p.category === 'sets'),
    en: {
      h1: 'Japanese colours for silk painting',
      title: 'Japanese Colours for Silk Painting – Nihonga Mineral Pigments | Silk Painting Materials',
      description: 'Japanese colours for silk painting and Nihonga: Iwa-enogu mineral pigment sets. Contact us for a quotation and to order.',
      intro: 'Colours of Japanese origin for Nihonga and silk painting, including Iwa-enogu mineral pigment sets. Prices depend on the batch and exchange rate: contact us for a quotation.',
      body: [
        'Nihonga is the traditional painting of Japan, made with mineral pigments and gofun mixed with glue on silk or washi paper.',
        'Iwa-enogu is a mineral pigment line with a natural crystal-like sparkle. These items are imported from Japan to order: message us for a quotation, lead time and to order.'],
    },
  },
  {
    slug: 'dung-moi-chat-ket-dinh', slugEn: 'binders-and-mediums', vi: 'Dung môi & chất kết dính', enName: 'Binders & mediums',
    h1: 'Dung môi và chất kết dính cho tranh lụa',
    title: 'Dung Môi & Chất Kết Dính Tranh Lụa – Keo, Phèn Chua, Hồ Phấn | Họa Cụ Tranh Lụa',
    description: 'Keo Nikawa, phèn chua và hồ phấn Gofun: trọn bộ vật liệu xử lý mặt lụa và pha màu khoáng. Xem quy cách, giá và nhắn mua.',
    intro: 'Keo, phèn và hồ phấn: những vật liệu xử lý nền lụa và pha màu, gom chung để tra cứu trọn bộ.',
    body: [
      'Trước khi vẽ, mặt lụa được phủ dung dịch keo và phèn loãng để màu không loang. Khi vẽ, bột màu khoáng được nhào với keo ấm, và hồ phấn Gofun dùng để làm nhạt, làm đục màu hoặc đắp nổi nét.',
      'Danh mục này gom ba nhóm: keo (Nikawa và keo vẽ), phèn chua (Alum / Dosa) và hồ phấn Gofun. Mỗi nhóm có trang riêng với bảng giá theo quy cách.',
    ],
    related: ['keo-nikawa', 'phen-chua', 'ho-phan-gofun', 'lua-ve-tranh'],
    match: (p) => p.category === 'binder' || p.category === 'auxiliary' || p.category === 'gofun',
    en: {
      h1: 'Binders and mediums for silk painting',
      title: 'Binders & Mediums for Silk Painting – Glue, Alum, Gofun | Silk Painting Materials',
      description: 'Nikawa glue, alum and gofun: the full set of materials for treating silk and mixing mineral colours. See formats, prices and message us to order.',
      intro: 'Glue, alum and gofun: the materials for treating the silk ground and mixing colour, gathered in one place.',
      body: [
        'Before painting, the silk is coated with a dilute glue-and-alum solution so colour does not bleed. While painting, mineral pigment is kneaded with warm glue, and gofun is used to lighten or opacify colour or to build raised lines.',
        'This category gathers three groups: glue (nikawa and painting glue), alum (dosa) and gofun. Each has its own page with a price table by format.'],
    },
  },
  {
    slug: 'keo-nikawa', slugEn: 'nikawa-glue', vi: 'Keo Nikawa', enName: 'Nikawa animal glue',
    h1: 'Keo Nikawa và keo vẽ pha màu khoáng',
    title: 'Keo Nikawa – Keo Vẽ Pha Màu Khoáng Tranh Lụa | Họa Cụ Tranh Lụa',
    description: 'Keo Nikawa và keo vẽ để pha bột màu khoáng, hồ phấn trong tranh lụa. Xem quy cách từ 10g, bảng giá và nhắn mua trực tiếp.',
    intro: 'Keo gắn bột màu khoáng và hồ phấn vào mặt lụa hoặc giấy, dùng khi còn ấm.',
    body: [
      'Nikawa là keo từ động vật dùng làm chất kết dính trong hội họa Nihonga và tranh lụa. Keo được đun ấm cho tan, dùng khi còn ấm; khi nguội keo đông lại và có thể hâm nhẹ cách thủy để dùng tiếp.',
      'Tỉ lệ keo và nước thay đổi theo màu và chất liệu nền. Nên thử trên một mảnh nhỏ trước khi vẽ chính thức.',
      'Danh mục này hiện gồm keo gelatin dùng làm keo vẽ, có nhiều quy cách từ gói nhỏ đến gói lớn.',
    ],
    related: ['phen-chua', 'ho-phan-gofun', 'mau-khoang-ve-tranh-lua'],
    match: (p) => p.category === 'binder',
    en: {
      h1: 'Nikawa glue and painting glue for mineral pigments',
      title: 'Nikawa Animal Glue – Painting Glue for Mineral Pigments | Silk Painting Materials',
      description: 'Nikawa and painting glue for mixing mineral pigments and gofun in silk painting. Formats from 10 g, price list, and message us to order.',
      intro: 'Glue that binds mineral pigment and gofun to silk or paper, used warm.',
      body: [
        'Nikawa is an animal-derived glue used as a binder in Nihonga and silk painting. It is warmed until dissolved and used warm; when it cools it sets, and it can be gently reheated in a water bath.',
        'The glue-to-water ratio varies with the colour and the ground. Test on a small piece before painting the final work.',
        'This category currently contains gelatin glue sold as painting glue, in several formats from small to large packs.'],
    },
  },
  {
    slug: 'phen-chua', slugEn: 'alum-dosa', vi: 'Phèn chua', enName: 'Alum (dosa)',
    h1: 'Phèn chua (Alum / Dosa) xử lý mặt lụa',
    title: 'Phèn Chua Xử Lý Mặt Lụa – Alum / Dosa Cho Tranh Lụa | Họa Cụ Tranh Lụa',
    description: 'Phèn chua pha cùng keo thành dung dịch phủ mặt lụa trước khi vẽ. Xem quy cách, giá và nhắn mua trực tiếp.',
    intro: 'Phèn chua pha cùng keo thành dung dịch phủ lên lụa hoặc giấy để màu không loang.',
    body: [
      'Phèn chua thường được pha cùng keo thành dung dịch loãng (còn gọi là dosa) để phủ lên mặt lụa, giúp màu không loang khi vẽ.',
      'Tỉ lệ phèn và keo thay đổi theo chất liệu và thói quen vẽ; nên thử trên mảnh lụa nhỏ trước.',
    ],
    related: ['keo-nikawa', 'lua-ve-tranh', 'khung-cang-lua'],
    match: (p) => p.category === 'auxiliary',
    en: {
      h1: 'Alum (dosa) for treating the silk surface',
      title: 'Alum for Treating Silk – Dosa for Silk Painting | Silk Painting Materials',
      description: 'Alum mixed with glue into a solution coated on silk before painting. See formats, prices and message us to order.',
      intro: 'Alum mixed with glue into a solution coated on silk or paper so colour does not bleed.',
      body: [
        'Alum is usually mixed with glue into a dilute solution (known as dosa) coated on silk, so colour does not bleed when painting.',
        'The ratio of alum to glue varies with the material and your painting habits; test on a small piece of silk first.'],
    },
  },
  {
    slug: 'ho-phan-gofun', slugEn: 'gofun-shell-white', vi: 'Hồ phấn Gofun', enName: 'Gofun shell white',
    h1: 'Hồ phấn Gofun',
    title: 'Hồ Phấn Gofun – Bột Trắng Vẽ Tranh Lụa | Họa Cụ Tranh Lụa',
    description: 'Hồ phấn Gofun để vẽ nền trắng, đắp nổi nét, làm nhạt màu khoáng trong tranh lụa. Xem quy cách, giá và nhắn mua.',
    intro: 'Hồ phấn là bột trắng dùng vẽ nền, đắp nổi và nhấn sáng trong tranh lụa và Nihonga.',
    body: [
      'Hồ phấn được dùng để vẽ nền trắng, đắp nổi nét, nhấn sáng, lên gân, điểm nhụy hoa hoặc vẽ trang sức. Pha cùng màu khoáng, hồ phấn làm màu nhạt hơn và đục hơn.',
      'Cách dùng cơ bản: cho một lượng bột ra đĩa, thêm vài giọt keo đã tan và dùng ngón tay nhào đến khi thành khối dẻo, sau đó thêm nước ấm khuấy loãng đến độ vẽ mong muốn. Dùng khi keo còn ấm.',
      'Hồ phấn có các quy cách gói và chai để chọn theo lượng dùng; xem bảng giá trong trang từng sản phẩm.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'keo-nikawa', 'dung-moi-chat-ket-dinh'],
    match: (p) => p.category === 'gofun',
    en: {
      h1: 'Gofun shell white',
      title: 'Gofun Shell White – White Powder for Silk Painting | Silk Painting Materials',
      description: 'Gofun for white grounds, raised relief and lightening mineral colours in silk painting. See formats, prices and message us to order.',
      intro: 'Gofun is a white powder for grounds, raised relief and highlights in silk painting and Nihonga.',
      body: [
        'Gofun is used for white grounds, raised relief, highlights, outlining, flower stamens and jewellery. Mixed with mineral colours, it makes them paler and more opaque.',
        'Basic method: put some powder on a dish, add a few drops of dissolved glue and knead with a finger into a pliable mass, then stir in warm water to the consistency you want. Use while the glue is still warm.',
        'Gofun comes in pouch and bottle formats to suit how much you use; see the price table on each product page.'],
    },
  },
  {
    slug: 'lua-ve-tranh', slugEn: 'painting-silk', vi: 'Lụa', enName: 'Silk',
    h1: 'Lụa chuyên dụng để vẽ tranh',
    title: 'Lụa Vẽ Tranh – Lụa Trắng Chuyên Dụng Bán Theo Mét | Họa Cụ Tranh Lụa',
    description: 'Lụa trắng chuyên dụng để vẽ tranh, nhiều khổ rộng, bán theo mét, và lụa Eginu nhập từ Nhật. Xem bảng giá và nhắn mua trực tiếp.',
    intro: 'Lụa trắng dùng làm nền vẽ tranh, bán theo mét dài với nhiều khổ rộng, cùng lụa Eginu của Nhật Bản.',
    body: [
      'Lụa vẽ tranh được căng lên khung trước khi vẽ. Mặt lụa thường được phủ dung dịch keo loãng (keo và phèn) để màu không loang, rồi để khô mới vẽ nét và tô màu.',
      'Lụa trắng có các khổ rộng 100, 140, 200 và 300 cm; chọn khổ theo kích thước tranh và khung căng của bạn. Eginu là dòng lụa tơ tằm dệt trơn của Nhật Bản (Nakagawa Gofun Enogu), nhập theo đơn với ba độ dày và ba khổ: liên hệ để nhận báo giá.',
      'Để căng lụa gọn và đều, xem khung căng lụa và bộ dụng cụ căng lụa.',
    ],
    related: ['khung-cang-lua', 'dung-cu-ve-tranh-lua', 'phen-chua', 'keo-nikawa'],
    match: (p) => p.category === 'silk',
    en: {
      h1: 'Specialist silk for painting',
      title: 'Painting Silk – White Silk Sold by the Metre | Silk Painting Materials',
      description: 'Specialist white silk for painting in several widths, sold by the metre, plus Japanese Eginu silk. See price lists and message us to order.',
      intro: 'White silk used as a painting ground, sold by the metre in several widths, plus Japanese Eginu silk.',
      body: [
        'Painting silk is stretched on a frame before painting. The surface is usually coated with a dilute glue-and-alum solution so colour does not bleed, then left to dry before drawing lines and colouring.',
        'The white silk comes in widths of 100, 140, 200 and 300 cm; choose by the size of your painting and frame. Eginu is a Japanese plain-weave silk by Nakagawa Gofun Enogu, imported to order in three thicknesses and three sizes: contact us for a quotation.',
        'For neat, even stretching, see the stretching frames and the silk-stretching tool set.'],
    },
  },
  {
    slug: 'co-ve-tranh-lua', slugEn: 'silk-painting-brushes', vi: 'Cọ vẽ', enName: 'Brushes',
    h1: 'Cọ vẽ tranh lụa',
    title: 'Cọ Vẽ Tranh Lụa – Cọ Bản, Cọ Ghép, Cọ Vẽ Nét, Cọ Nhật | Họa Cụ Tranh Lụa',
    description: 'Cọ vẽ tranh lụa: cọ bản quét nền, cọ ghép, cọ vẽ nét, cọ tô màu, cọ ôi thủ và cọ Nhật. Xem quy cách, giá và nhắn mua trực tiếp.',
    intro: 'Cọ quét nền, vẽ nét, tô hồ phấn, tô màu và vờn màu cho tranh lụa.',
    body: [
      'Mỗi công đoạn tranh lụa dùng một loại cọ khác nhau: cọ bản và cọ ghép để quét, phủ nền; cọ vẽ nét và nét dài để tỉa đường; cọ tô hồ phấn, cọ tô màu để lấp màu; cọ diện tương và cọ ôi thủ để vẽ chi tiết và vờn màu.',
      'Danh mục còn có các cọ thủ công truyền thống Nhật Bản (Koppitsu, Kegaki, Kolinsky Yuin Menso, Kumadori…), nhập theo đơn: liên hệ để nhận báo giá.',
      'Sau khi dùng, rửa cọ sạch bằng nước, vuốt gọn đầu cọ và để khô tự nhiên; không ngâm lâu trong nước.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'khung-cang-lua', 'dung-cu-ve-tranh-lua'],
    match: (p) => p.category === 'brushes',
    en: {
      h1: 'Brushes for silk painting',
      title: 'Silk Painting Brushes – Flat, Joined, Line and Japanese Brushes | Silk Painting Materials',
      description: 'Brushes for silk painting: flat ground brushes, joined brushes, line brushes, colour-filling brushes and traditional Japanese brushes. Formats, prices, message to order.',
      intro: 'Brushes for laying grounds, drawing lines, applying gofun, filling colour and blending in silk painting.',
      body: [
        'Each stage of a silk painting uses a different brush: flat and joined brushes for sweeping and laying grounds; line and long-line brushes for drawing; gofun and colour-filling brushes for applying colour; face-detail and blending brushes for fine detail and soft transitions.',
        'The range also includes traditional handmade Japanese brushes (Koppitsu, Kegaki, Kolinsky Yuin Menso, Kumadori and more), imported to order: contact us for a quotation.',
        'After use, rinse the brush clean, smooth the head into shape and let it dry naturally; do not soak it for long.'],
    },
  },
  {
    slug: 'khung-cang-lua', slugEn: 'silk-stretching-frames', vi: 'Khung căng lụa', enName: 'Silk stretching frames',
    h1: 'Khung căng lụa vẽ tranh',
    title: 'Khung Căng Lụa Vẽ Tranh – Nhiều Kích Thước | Họa Cụ Tranh Lụa',
    description: 'Khung căng lụa vẽ tranh nhiều kích thước từ 30 × 50 đến 100 × 100 cm. Xem bảng giá theo kích thước và nhắn mua trực tiếp.',
    intro: 'Khung giữ lụa căng phẳng, đều trong lúc xử lý keo phèn và vẽ.',
    body: [
      'Lụa phải được căng phẳng trên khung trước khi xử lý keo và vẽ. Khung căng lụa có 34 kích thước, từ 30 × 50 cm đến 100 × 100 cm.',
      'Chọn khung nhỏ hơn tấm lụa khoảng 5–10 cm mỗi cạnh để chừa phần lụa cố định vào khung. Bộ dụng cụ căng lụa (keo trắng, bình xịt, cọ, đinh ghim) được bán riêng.',
    ],
    related: ['lua-ve-tranh', 'dung-cu-ve-tranh-lua', 'phen-chua'],
    match: isFrame,
    en: {
      h1: 'Silk stretching frames for painting',
      title: 'Silk Stretching Frames for Painting – Many Sizes | Silk Painting Materials',
      description: 'Silk stretching frames in many sizes from 30 × 50 to 100 × 100 cm. See price lists by size and message us to order.',
      intro: 'Frames that keep the silk flat and evenly taut while it is treated with glue and alum, and while you paint.',
      body: [
        'Silk must be stretched flat on a frame before it is treated with glue and painted. The stretching frames come in 34 sizes, from 30 × 50 cm to 100 × 100 cm.',
        'Choose a frame about 5–10 cm smaller than the silk on each side to leave room to fix the silk. The silk-stretching tool set (white glue, spray bottle, brush, pins) is sold separately.'],
    },
  },
  {
    slug: 'dung-cu-ve-tranh-lua', slugEn: 'silk-painting-tools', vi: 'Dụng cụ', enName: 'Tools',
    h1: 'Dụng cụ vẽ tranh lụa',
    title: 'Dụng Cụ Vẽ Tranh Lụa – Bộ Dụng Cụ Căng Lụa | Họa Cụ Tranh Lụa',
    description: 'Dụng cụ vẽ lụa: bộ dụng cụ căng lụa gồm keo trắng, bình xịt, cọ và đinh ghim. Xem giá và nhắn mua trực tiếp.',
    intro: 'Dụng cụ chuẩn bị mặt lụa trước khi vẽ.',
    body: [
      'Bộ dụng cụ căng lụa gồm keo trắng, bình xịt, cọ và đinh ghim, giúp cố định lụa lên khung gọn hơn.',
      'Cách dùng cơ bản: đặt khung lên tấm lụa đã trải phẳng, ghim các góc, căng đều từng cạnh rồi cố định phần còn lại; dùng keo trắng và cọ cố định mép lụa vào khung.',
    ],
    related: ['khung-cang-lua', 'lua-ve-tranh', 'phen-chua'],
    match: (p) => p.category === 'tools' && !isFrame(p),
    en: {
      h1: 'Silk painting tools',
      title: 'Silk Painting Tools – Silk-Stretching Tool Set | Silk Painting Materials',
      description: 'Silk painting tools: the silk-stretching tool set with white glue, spray bottle, brush and pins. See the price and message us to order.',
      intro: 'Tools for preparing the silk surface before painting.',
      body: [
        'The silk-stretching tool set includes white glue, a spray bottle, a brush and pins to help fix the silk onto the frame neatly.',
        'Basic method: place the frame on the flattened silk, pin the corners, tension each edge evenly and fix the rest; use white glue and a brush to fix the silk edges to the frame.'],
    },
  },
  {
    slug: 'bo-ve-tranh-lua', slugEn: 'silk-painting-sets-and-kits', vi: 'Bộ màu', enName: 'Colour sets',
    h1: 'Set màu khoáng và bộ vẽ tranh lụa',
    title: 'Set Màu Khoáng và Bộ Vẽ Tranh Lụa Trọn Bộ | Họa Cụ Tranh Lụa',
    description: 'Set màu khoáng bán quý 12, 24, 30 màu, bộ màu Iwa-enogu và bộ vẽ tranh lụa cho người mới, sinh viên, họa sĩ. Xem thành phần và bảng giá.',
    intro: 'Set màu chia sẵn từng chai 10g, bộ màu Iwa-enogu của Nhật Bản và các bộ vẽ tranh lụa trọn bộ theo trình độ.',
    body: [
      'Set màu bán quý có ba cấp 12, 24 và 30 màu, mỗi màu một chai 10g đựng trong hộp. Thành phần từng set ghi trong trang sản phẩm và có thể điều chỉnh nhẹ theo lô hàng có sẵn.',
      'Các bộ màu Iwa-enogu (12, 24 và 48 màu) do Nakagawa Gofun Enogu sản xuất tại Nhật Bản, nhập theo đơn: liên hệ để nhận báo giá. Các bộ vẽ tranh lụa dành cho người mới, sinh viên và họa sĩ gồm sẵn vật liệu cần thiết để bắt đầu.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'mau-nhat-ban', 'lua-ve-tranh'],
    match: (p) => p.category === 'sets',
    en: {
      h1: 'Mineral colour sets and silk painting kits',
      title: 'Mineral Colour Sets and Complete Silk Painting Kits | Silk Painting Materials',
      description: 'Semi-precious mineral colour sets of 12, 24 and 30 colours, Iwa-enogu sets, and silk painting kits for beginners, students and artists.',
      intro: 'Colour sets pre-portioned into 10 g bottles, Japanese Iwa-enogu sets and complete silk painting kits by level.',
      body: [
        'Semi-precious colour sets come in 12, 24 and 30 colours, one 10 g bottle per colour packed in a box. The contents of each set are on its product page and may be adjusted slightly depending on the batch available.',
        'Iwa-enogu sets (12, 24 and 48 colours) are made by Nakagawa Gofun Enogu in Japan and imported to order: contact us for a quotation. The silk painting kits for beginners, students and artists include the materials needed to get started.'],
    },
  },
];

/** Nhóm trong mega-menu VẬT LIỆU / ITEMS. head = trang của chính nhóm (nếu có). */
export const catGroups: { id: string; vi: string; en: string; head: string | null; items: string[] }[] = [
  { id: 'color', vi: 'Màu vẽ', en: 'Pigments & Paints', head: 'mau-khoang-ve-tranh-lua', items: ['mau-khoang-thien-nhien', 'mau-khoang-nhan-tao', 'mau-nhat-ban'] },
  { id: 'binders', vi: 'Dung môi & chất kết dính', en: 'Binders & Mediums', head: 'dung-moi-chat-ket-dinh', items: ['keo-nikawa', 'phen-chua', 'ho-phan-gofun'] },
  { id: 'base', vi: 'Nền & Họa cụ', en: 'Silk, Brushes & Tools', head: null, items: ['lua-ve-tranh', 'co-ve-tranh-lua', 'khung-cang-lua', 'dung-cu-ve-tranh-lua'] },
  { id: 'sets', vi: 'Bộ tuyển chọn', en: 'Selected Sets', head: null, items: ['bo-ve-tranh-lua'] },
];

export const catBySlug = (slug: string) => catPages.find((c) => c.slug === slug);
export const productsOf = (c: CatPage, all: Product[]) => all.filter(c.match);
