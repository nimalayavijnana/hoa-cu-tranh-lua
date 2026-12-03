import type { CategoryId, Product } from './types';

const COLOUR: CategoryId[] = ['mineral', 'gofun', 'watercolor'];

export interface CatPage {
  slug: string;
  vi: string;
  enName: string;
  h1: string;
  title: string;        // SEO title
  description: string;  // meta description
  intro: string;        // đoạn dẫn dưới H1
  body: string[];       // nội dung riêng của từng danh mục
  related: string[];    // slug các danh mục liên quan (link nội bộ)
  match: (p: Product) => boolean;
  slugEn: string;
  en: { h1: string; title: string; description: string; intro: string; body: string[] };
}

const cat = (id: CategoryId) => (p: Product) => p.category === id;

const base: Omit<CatPage, 'slugEn' | 'en'>[] = [
  {
    slug: 'mau-khoang-ve-tranh-lua', vi: 'Màu khoáng', enName: 'Mineral pigments',
    h1: 'Màu khoáng vẽ tranh lụa',
    title: 'Màu Khoáng Vẽ Tranh Lụa – Bột Màu Khoáng Pha Keo | Họa Cụ Tranh Lụa',
    description: 'Bột màu khoáng vẽ tranh lụa, Nihonga và công bút: Verdigris, Lapis, Malachite, đất son… Xem quy cách, bảng giá và nhắn mua trực tiếp.',
    intro: 'Bột màu khoáng dạng khô, pha keo trước khi vẽ, dùng cho tranh lụa, Nihonga và công bút. Mỗi màu có nhiều quy cách để chọn theo nhu cầu.',
    body: [
      'Màu khoáng là bột màu làm từ khoáng vật nghiền thành nhiều cấp hạt. Bột không tự bám lên bề mặt nên được nhào với keo đã tan, thêm nước ấm rồi mới vẽ. Với cùng một màu, hạt thô cho sắc đậm và rực, hạt mịn cho sắc nhạt hơn.',
      'Danh mục gồm bảng màu thiên nhiên mã MKTN (Verdigris, Lapis Lazuli, Malachite, Corallium, các loại đất son và nhiều màu khác), bảng màu khoáng nhân tạo mã MKNT và màu thô tổng hợp. Mỗi trang sản phẩm ghi rõ quy cách đóng gói, tình trạng hàng và bảng giá theo từng quy cách.',
      'Nếu mới bắt đầu, bạn có thể xem các set màu chia sẵn từng chai 10g. Khi pha màu cần keo vẽ và hồ phấn Gofun để làm nhạt, làm đục màu.',
    ],
    related: ['mau-khoang-thien-nhien', 'mau-khoang-nhan-tao', 'ho-phan-gofun', 'keo-nikawa', 'bo-ve-tranh-lua'],
    match: cat('mineral'),
  },
  {
    slug: 'mau-khoang-thien-nhien', vi: 'Màu khoáng thiên nhiên', enName: 'Natural mineral pigments',
    h1: 'Màu khoáng thiên nhiên vẽ tranh lụa',
    title: 'Màu Khoáng Thiên Nhiên Vẽ Tranh Lụa – Bảng Màu MKTN | Họa Cụ Tranh Lụa',
    description: 'Bảng màu khoáng thiên nhiên mã MKTN cho tranh lụa, Nihonga và công bút. Xem quy cách 10g đến 200g, giá và tình trạng hàng từng màu.',
    intro: 'Bảng màu bột khoáng thiên nhiên mã MKTN, mỗi màu có nhiều quy cách và bảng giá riêng.',
    body: [
      'Mỗi màu trong bảng được đánh mã MKTN kèm số (ví dụ MKTN169, MKTN30), giúp tra cứu và đặt lại đúng màu giữa các lần mua. Các màu phổ biến có tên tiếng Anh như Verdigris, Lapis Lazuli, Malachite; nhiều màu khác hiện được ghi theo mã và tên gốc tiếng Trung.',
      'Màu có các quy cách 10g, 50g, 100g và 200g. Giá tăng theo khối lượng; xem bảng giá trong trang từng màu. Tình trạng còn hàng hoặc hết hàng được ghi ở từng quy cách.',
      'Bột màu khoáng cần pha keo trước khi vẽ. Với màu cần làm nhạt hoặc làm đục, pha thêm hồ phấn Gofun.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'mau-khoang-nhan-tao', 'ho-phan-gofun', 'keo-nikawa'],
    match: (p) => p.category === 'mineral' && p.materialType.includes('thiên nhiên'),
  },
  {
    slug: 'mau-khoang-nhan-tao', vi: 'Màu khoáng nhân tạo', enName: 'Synthetic mineral pigments',
    h1: 'Màu khoáng nhân tạo vẽ tranh lụa',
    title: 'Màu Khoáng Nhân Tạo Vẽ Tranh Lụa – Bảng Màu MKNT | Họa Cụ Tranh Lụa',
    description: 'Bảng màu khoáng nhân tạo mã MKNT cho tranh lụa, Nihonga và công bút: Đỏ chu sa, Vàng khoáng, Xanh lục khoáng… Xem quy cách, giá và tình trạng hàng.',
    intro: 'Bảng màu bột khoáng nhân tạo mã MKNT, có tên màu tiếng Việt và các quy cách 10g, 50g, 100g.',
    body: [
      'Mỗi màu nhân tạo được đánh mã MKNT kèm số (ví dụ MKNT2 Đỏ chu sa, MKNT10 Vàng khoáng, MKNT30 Xanh lục khoáng) và có tên màu tiếng Việt, tên tiếng Anh để dễ chọn.',
      'Màu có các quy cách 10g, 50g và 100g; giá theo từng quy cách ghi trong trang sản phẩm. Bạn cũng có thể xem set 12 màu nhân tạo chia sẵn từng chai 10g.',
      'Cũng như màu khoáng thiên nhiên, bột màu khoáng nhân tạo được pha keo trước khi vẽ.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'mau-khoang-thien-nhien', 'keo-nikawa', 'bo-ve-tranh-lua'],
    match: (p) => p.materialType === 'Màu khoáng nhân tạo',
  },
  {
    slug: 'mau-nhat-ban', vi: 'Màu Nhật Bản', enName: 'Japanese colours',
    h1: 'Màu Nhật Bản vẽ tranh lụa',
    title: 'Màu Nhật Bản Vẽ Tranh Lụa – Màu Khoáng Nihonga | Họa Cụ Tranh Lụa',
    description: 'Màu Nhật Bản cho tranh lụa và Nihonga: màu khoáng, hồ phấn Gofun. Tra cứu quy cách, giá và liên hệ mua trực tiếp.',
    intro: 'Nhóm màu có xuất xứ Nhật Bản dùng trong hội họa Nihonga và tranh lụa, gồm các bộ màu khoáng Iwa-enogu.',
    body: [
      'Nihonga là dòng hội họa truyền thống của Nhật Bản, vẽ bằng bột màu khoáng và hồ phấn pha keo trên lụa hoặc giấy washi.',
      'Iwa-enogu là dòng sắc tố khoáng có độ lấp lánh tự nhiên như pha lê. Các sản phẩm này nhập từ Nhật theo đơn: nhắn để xác nhận tình trạng và đặt mua.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'ho-phan-gofun'],
    match: (p) => p.origin === 'Nhật Bản' && (COLOUR.includes(p.category) || p.category === 'sets'),
  },
  {
    slug: 'mau-trung-quoc', vi: 'Màu Trung Quốc', enName: 'Chinese colours',
    h1: 'Màu Trung Quốc vẽ tranh lụa và công bút',
    title: 'Màu Trung Quốc Vẽ Tranh Lụa, Công Bút | Họa Cụ Tranh Lụa',
    description: 'Màu khoáng và bột màu Trung Quốc cho tranh lụa, công bút. Tra cứu quy cách, giá và liên hệ mua trực tiếp.',
    intro: 'Nhóm màu có xuất xứ Trung Quốc dùng trong tranh lụa và hội họa công bút.',
    body: [
      'Hội họa công bút và tranh lụa truyền thống dùng bột màu khoáng pha keo, vẽ chồng nhiều lớp mỏng để tạo chiều sâu cho màu.',
      'Danh sách sản phẩm của nhóm này sẽ hiển thị khi dữ liệu xuất xứ từng sản phẩm được cập nhật. Trong lúc đó, bạn có thể xem toàn bộ màu khoáng đang có.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'co-ve-tranh-lua'],
    match: (p) => p.origin === 'Trung Quốc' && COLOUR.includes(p.category),
  },
  {
    slug: 'mau-nuoc', vi: 'Màu nước', enName: 'Watercolor',
    h1: 'Màu nước dùng cho hội họa trên lụa',
    title: 'Màu Nước Vẽ Tranh Lụa và Hội Họa | Họa Cụ Tranh Lụa',
    description: 'Màu nước dùng cho hội họa trên lụa và giấy. Tra cứu quy cách, giá và liên hệ mua trực tiếp.',
    intro: 'Màu nước pha loãng bằng nước, cho lớp màu trong và nhẹ.',
    body: [
      'Màu nước phù hợp với những lớp màu mỏng, trong. Khi vẽ trên lụa, nên thử màu trên một mảnh lụa nhỏ đã xử lý keo phèn trước khi vẽ chính thức.',
      'Sản phẩm màu nước đang được cập nhật.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'lua-ve-tranh'],
    match: cat('watercolor'),
  },
  {
    slug: 'ho-phan-gofun', vi: 'Hồ phấn Gofun', enName: 'Gofun',
    h1: 'Hồ phấn Gofun (胡粉)',
    title: 'Hồ Phấn Gofun 胡粉 – Bột Trắng Vẽ Tranh Lụa | Họa Cụ Tranh Lụa',
    description: 'Hồ phấn Gofun 胡粉 để vẽ nền trắng, đắp nổi nét, làm nhạt màu khoáng trong tranh lụa. Xem quy cách, giá và nhắn mua.',
    intro: 'Hồ phấn là bột trắng dùng vẽ nền, đắp nổi và nhấn sáng trong tranh lụa và Nihonga.',
    body: [
      'Hồ phấn được dùng để vẽ nền trắng, đắp nổi nét, nhấn sáng, lên gân, điểm nhụy hoa hoặc vẽ trang sức. Pha cùng màu khoáng, hồ phấn làm màu nhạt hơn và đục hơn.',
      'Cách dùng cơ bản: cho một lượng bột ra đĩa, thêm vài giọt keo đã tan và dùng ngón tay nhào đến khi thành khối dẻo, sau đó thêm nước ấm khuấy loãng đến độ vẽ mong muốn. Dùng khi keo còn ấm.',
      'Hồ phấn có các quy cách gói và chai để chọn theo lượng dùng; xem bảng giá trong trang từng sản phẩm.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'keo-nikawa'],
    match: cat('gofun'),
  },
  {
    slug: 'keo-nikawa', vi: 'Keo Nikawa', enName: 'Nikawa glue',
    h1: 'Keo Nikawa và keo vẽ pha màu khoáng',
    title: 'Keo Nikawa 膠 – Keo Vẽ Pha Màu Khoáng Tranh Lụa | Họa Cụ Tranh Lụa',
    description: 'Keo Nikawa và keo vẽ để pha bột màu khoáng, hồ phấn trong tranh lụa. Xem quy cách từ 10g, bảng giá và nhắn mua trực tiếp.',
    intro: 'Keo gắn bột màu khoáng và hồ phấn vào mặt lụa hoặc giấy, dùng khi còn ấm.',
    body: [
      'Nikawa (膠) là keo từ động vật dùng làm chất kết dính trong hội họa Nihonga và tranh lụa. Keo được đun ấm cho tan, dùng khi còn ấm; khi nguội keo đông lại và có thể hâm nhẹ cách thủy để dùng tiếp.',
      'Tỉ lệ keo và nước thay đổi theo màu và chất liệu nền. Nên thử trên một mảnh nhỏ trước khi vẽ chính thức.',
      'Danh mục này hiện gồm keo gelatin dùng làm keo vẽ, có nhiều quy cách từ gói nhỏ đến gói lớn.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'vat-lieu-phu-tro'],
    match: cat('binder'),
  },
  {
    slug: 'lua-ve-tranh', vi: 'Lụa vẽ tranh', enName: 'Painting silk',
    h1: 'Lụa chuyên dụng để vẽ tranh',
    title: 'Lụa Vẽ Tranh – Lụa Trắng Chuyên Dụng Bán Theo Mét | Họa Cụ Tranh Lụa',
    description: 'Lụa trắng chuyên dụng để vẽ tranh, nhiều khổ rộng, bán theo mét. Xem bảng giá theo khổ và nhắn mua trực tiếp.',
    intro: 'Lụa trắng dùng làm nền vẽ tranh, bán theo mét dài với nhiều khổ rộng.',
    body: [
      'Lụa vẽ tranh được căng lên khung trước khi vẽ. Mặt lụa thường được phủ dung dịch keo loãng (keo và phèn) để màu không loang, rồi để khô mới vẽ nét và tô màu.',
      'Lụa trắng có các khổ rộng 100, 140, 200 và 300 cm; chọn khổ theo kích thước tranh và khung căng của bạn. Eginu là dòng lụa tơ tằm dệt trơn của Nhật Bản (Nakagawa Gofun Enogu), nhập theo đơn với ba độ dày và ba khổ.',
      'Để căng lụa gọn và đều, xem khung căng lụa và bộ dụng cụ căng lụa trong mục dụng cụ.',
    ],
    related: ['dung-cu-ve-tranh-lua', 'vat-lieu-phu-tro', 'keo-nikawa'],
    match: cat('silk'),
  },
  {
    slug: 'giay-ve', vi: 'Giấy vẽ', enName: 'Paper',
    h1: 'Giấy vẽ cho hội họa truyền thống',
    title: 'Giấy Vẽ Cho Hội Họa Truyền Thống và Tranh Lụa | Họa Cụ Tranh Lụa',
    description: 'Giấy vẽ cho hội họa truyền thống và thực hành màu pha keo. Tra cứu quy cách, giá và liên hệ mua trực tiếp.',
    intro: 'Các loại giấy dùng cho hội họa truyền thống và thực hành màu pha keo.',
    body: [
      'Mỗi bề mặt nhận màu theo cách riêng: lụa, giấy dó, giấy washi. Tỉ lệ keo và nước cần điều chỉnh theo chất liệu nền.',
      'Sản phẩm giấy vẽ đang được cập nhật.',
    ],
    related: ['lua-ve-tranh', 'mau-khoang-ve-tranh-lua'],
    match: cat('paper'),
  },
  {
    slug: 'co-ve-tranh-lua', vi: 'Cọ vẽ tranh lụa', enName: 'Brushes',
    h1: 'Cọ vẽ tranh lụa',
    title: 'Cọ Vẽ Tranh Lụa – Cọ Bản, Cọ Ghép, Cọ Vẽ Nét | Họa Cụ Tranh Lụa',
    description: 'Cọ vẽ tranh lụa: cọ bản quét nền, cọ ghép, cọ vẽ nét, cọ tô màu, cọ ôi thủ. Xem quy cách, giá và nhắn mua trực tiếp.',
    intro: 'Cọ quét nền, vẽ nét, tô hồ phấn, tô màu và vờn màu cho tranh lụa.',
    body: [
      'Mỗi công đoạn tranh lụa dùng một loại cọ khác nhau: cọ bản và cọ ghép để quét, phủ nền; cọ vẽ nét và nét dài để tỉa đường; cọ tô hồ phấn, cọ tô màu để lấp màu; cọ diện tương và cọ ôi thủ để vẽ chi tiết và vờn màu.',
      'Danh mục còn có các cọ thủ công truyền thống Nhật Bản (Koppitsu, Kegaki, Kolinsky Yuin Menso, Kumadori…), nhập theo đơn.',
      'Sau khi dùng, rửa cọ sạch bằng nước, vuốt gọn đầu cọ và để khô tự nhiên; không ngâm lâu trong nước.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'dung-cu-ve-tranh-lua'],
    match: cat('brushes'),
  },
  {
    slug: 'dung-cu-ve-tranh-lua', vi: 'Dụng cụ vẽ tranh lụa', enName: 'Tools',
    h1: 'Dụng cụ vẽ tranh lụa',
    title: 'Dụng Cụ Vẽ Tranh Lụa – Khung Căng Lụa, Bộ Căng Lụa | Họa Cụ Tranh Lụa',
    description: 'Dụng cụ vẽ lụa: khung căng lụa nhiều kích thước và bộ dụng cụ căng lụa. Xem bảng giá theo kích thước và nhắn mua.',
    intro: 'Khung căng lụa và dụng cụ căng lụa để chuẩn bị mặt lụa trước khi vẽ.',
    body: [
      'Lụa phải được căng phẳng trên khung trước khi xử lý keo và vẽ. Khung căng lụa có nhiều kích thước, từ 30 × 50 cm đến 100 × 100 cm.',
      'Bộ dụng cụ căng lụa gồm keo trắng, bình xịt, cọ và đinh ghim, giúp căng lụa lên khung gọn hơn.',
    ],
    related: ['lua-ve-tranh', 'co-ve-tranh-lua', 'vat-lieu-phu-tro'],
    match: cat('tools'),
  },
  {
    slug: 'vat-lieu-phu-tro', vi: 'Vật liệu phụ trợ', enName: 'Auxiliary materials',
    h1: 'Vật liệu phụ trợ cho hội họa trên lụa',
    title: 'Vật Liệu Phụ Trợ Hội Họa Lụa – Phèn Chua, Chất Xử Lý Lụa | Họa Cụ Tranh Lụa',
    description: 'Vật liệu phụ trợ cho hội họa trên lụa như phèn chua dùng xử lý mặt lụa. Xem quy cách, giá và nhắn mua trực tiếp.',
    intro: 'Các vật liệu đi kèm để xử lý mặt lụa và chuẩn bị màu.',
    body: [
      'Phèn chua thường được pha cùng keo thành dung dịch loãng để phủ lên mặt lụa, giúp màu không loang khi vẽ.',
      'Khi dùng cùng keo và màu khoáng, nên thử trên mảnh lụa nhỏ để chỉnh tỉ lệ cho phù hợp.',
    ],
    related: ['keo-nikawa', 'lua-ve-tranh'],
    match: cat('auxiliary'),
  },
  {
    slug: 'bo-ve-tranh-lua', vi: 'Set màu và bộ vẽ', enName: 'Sets and kits',
    h1: 'Set màu khoáng và bộ vẽ tranh lụa',
    title: 'Set Màu Khoáng và Bộ Vẽ Tranh Lụa Trọn Bộ | Họa Cụ Tranh Lụa',
    description: 'Set màu khoáng bán quý 12, 24, 30 màu và bộ vẽ tranh lụa cho người mới, sinh viên, họa sĩ. Xem thành phần và bảng giá.',
    intro: 'Set màu chia sẵn từng chai 10g và các bộ vẽ tranh lụa trọn bộ theo trình độ.',
    body: [
      'Set màu bán quý có ba cấp 12, 24 và 30 màu, mỗi màu một chai 10g đựng trong hộp. Thành phần từng set ghi trong trang sản phẩm và có thể điều chỉnh nhẹ theo lô hàng có sẵn.',
      'Các bộ màu Iwa-enogu (12, 24 và 48 màu) do Nakagawa Gofun Enogu sản xuất tại Nhật Bản, nhập theo đơn. Các bộ vẽ tranh lụa dành cho người mới, sinh viên và họa sĩ gồm sẵn vật liệu cần thiết để bắt đầu.',
    ],
    related: ['mau-khoang-ve-tranh-lua', 'lua-ve-tranh'],
    match: cat('sets'),
  },
];



const EN: Record<string, Pick<CatPage, 'slugEn' | 'en'>> = {
  'mau-khoang-ve-tranh-lua': { slugEn: 'silk-painting-mineral-pigments', en: {
    h1: 'Mineral pigments for silk painting',
    title: 'Mineral Pigments for Silk Painting – Glue-Mixed Powder Colours | Silk Painting Materials',
    description: 'Mineral pigment powders for silk painting, Nihonga and gongbi: verdigris, lapis, malachite, red ochre and more. See formats, price lists and message us to order.',
    intro: 'Dry mineral pigment powders, mixed with glue before painting, for silk painting, Nihonga and gongbi. Each colour comes in several formats.',
    body: [
      'Mineral pigments are made from ground minerals in a range of grain sizes. The powder does not adhere on its own, so it is kneaded with dissolved glue and warm water before painting. For the same colour, coarse grains give a deeper, more vivid shade and fine grains a paler one.',
      'This category covers the natural pigment palette (MKTN codes: verdigris, lapis lazuli, malachite, corallium, ochres and many more), the synthetic mineral palette (MKNT codes) and synthetic coarse colours. Each product page lists its formats, availability and a price table by format.',
      'If you are starting out, look at the sets pre-portioned into 10 g bottles. When mixing you will also need painting glue and gofun to lighten or opacify colours.']}},
  'mau-khoang-thien-nhien': { slugEn: 'natural-mineral-pigments', en: {
    h1: 'Natural mineral pigments for silk painting',
    title: 'Natural Mineral Pigments for Silk Painting – MKTN Colour Chart | Silk Painting Materials',
    description: 'The MKTN natural mineral pigment chart for silk painting, Nihonga and gongbi. See formats from 10 g to 200 g, prices and availability for each colour.',
    intro: 'The natural mineral pigment chart (MKTN codes); every colour has several formats and its own price list.',
    body: [
      'Each colour carries an MKTN code and a number (for example MKTN169, MKTN30), which makes it easy to look up and reorder exactly the same colour. Popular colours have English names such as verdigris, lapis lazuli and malachite; every colour also keeps its original Chinese name.',
      'Colours come in 10 g, 50 g, 100 g and 200 g formats. Price rises with weight; see the price table on each colour page. Availability is shown per format.',
      'Mineral pigment powder must be mixed with glue before painting. To lighten or opacify a colour, mix in gofun.']}},
  'mau-khoang-nhan-tao': { slugEn: 'synthetic-mineral-pigments', en: {
    h1: 'Synthetic mineral pigments for silk painting',
    title: 'Synthetic Mineral Pigments for Silk Painting – MKNT Colour Chart | Silk Painting Materials',
    description: 'The MKNT synthetic mineral pigment chart for silk painting, Nihonga and gongbi: vermilion, mineral yellow, malachite green and more. Formats, prices, availability.',
    intro: 'The synthetic mineral pigment chart (MKNT codes), with colour names in Vietnamese and English, in 10 g, 50 g and 100 g formats.',
    body: [
      'Each synthetic colour carries an MKNT code and a number (for example MKNT2 Vermilion, MKNT10 Mineral Yellow, MKNT30 Malachite Green) and has both a Vietnamese and an English name for easier choosing.',
      'Colours come in 10 g, 50 g and 100 g formats; prices per format are on each product page. You can also look at the 12-colour synthetic set pre-portioned into 10 g bottles.',
      'Like natural mineral pigments, synthetic mineral powders are mixed with glue before painting.']}},
  'mau-nhat-ban': { slugEn: 'japanese-colours', en: {
    h1: 'Japanese colours for silk painting',
    title: 'Japanese Colours for Silk Painting – Nihonga Mineral Pigments | Silk Painting Materials',
    description: 'Japanese colours for silk painting and Nihonga: Iwa-enogu mineral pigment sets and more. Browse formats, prices and message us to order.',
    intro: 'Colours of Japanese origin for Nihonga and silk painting, including Iwa-enogu mineral pigment sets.',
    body: [
      'Nihonga is the traditional painting of Japan, made with mineral pigments and gofun mixed with glue on silk or washi paper.',
      'Iwa-enogu is a mineral pigment line with a natural crystal-like sparkle. These items are imported from Japan to order: message us to confirm availability and place an order.']}},
  'mau-trung-quoc': { slugEn: 'chinese-colours', en: {
    h1: 'Chinese colours for silk and gongbi painting',
    title: 'Chinese Colours for Silk and Gongbi Painting | Silk Painting Materials',
    description: 'Mineral and powder colours of Chinese origin for silk painting and gongbi. Browse formats, prices and message us to order.',
    intro: 'Colours of Chinese origin used in silk painting and gongbi.',
    body: [
      'Traditional gongbi and silk painting use mineral pigments mixed with glue, built up in several thin layers to give colour depth.',
      'Products in this group will appear once the origin of each product has been added. In the meantime, see all mineral pigments currently available.']}},
  'mau-nuoc': { slugEn: 'watercolour', en: {
    h1: 'Watercolour for painting on silk',
    title: 'Watercolour for Silk Painting and Art | Silk Painting Materials',
    description: 'Watercolour for painting on silk and paper. Browse formats, prices and message us to order.',
    intro: 'Watercolour is diluted with water and gives a light, transparent layer of colour.',
    body: [
      'Watercolour suits thin, transparent layers. When painting on silk, test the colour on a small piece of silk treated with glue and alum first.',
      'Watercolour products are being added.']}},
  'ho-phan-gofun': { slugEn: 'gofun-shell-white', en: {
    h1: 'Gofun (胡粉) shell white',
    title: 'Gofun 胡粉 – White Powder for Silk Painting | Silk Painting Materials',
    description: 'Gofun 胡粉 for white grounds, raised relief and lightening mineral colours in silk painting. See formats, prices and message us to order.',
    intro: 'Gofun is a white powder for grounds, raised relief and highlights in silk painting and Nihonga.',
    body: [
      'Gofun is used for white grounds, raised relief, highlights, outlining, flower stamens and jewellery. Mixed with mineral colours, it makes them paler and more opaque.',
      'Basic method: put some powder on a dish, add a few drops of dissolved glue and knead with a finger into a pliable mass, then stir in warm water to the consistency you want. Use while the glue is still warm.',
      'Gofun comes in pouch and bottle formats to suit how much you use; see the price table on each product page.']}},
  'keo-nikawa': { slugEn: 'nikawa-glue', en: {
    h1: 'Nikawa glue and painting glue for mineral pigments',
    title: 'Nikawa Glue 膠 – Painting Glue for Mineral Pigments | Silk Painting Materials',
    description: 'Nikawa and painting glue for mixing mineral pigments and gofun in silk painting. Formats from 10 g, price list, and message us to order.',
    intro: 'Glue that binds mineral pigment and gofun to silk or paper, used warm.',
    body: [
      'Nikawa (膠) is an animal-derived glue used as a binder in Nihonga and silk painting. It is warmed until dissolved and used warm; when it cools it sets, and it can be gently reheated in a water bath.',
      'The glue-to-water ratio varies with the colour and the ground. Test on a small piece before painting the final work.',
      'This category currently contains gelatin glue sold as painting glue, in several formats from small to large packs.']}},
  'lua-ve-tranh': { slugEn: 'painting-silk', en: {
    h1: 'Specialist silk for painting',
    title: 'Painting Silk – White Silk Sold by the Metre | Silk Painting Materials',
    description: 'Specialist white silk for painting in several widths, sold by the metre, plus Japanese Eginu silk. See price lists and message us to order.',
    intro: 'White silk used as a painting ground, sold by the metre in several widths, plus Japanese Eginu silk.',
    body: [
      'Painting silk is stretched on a frame before painting. The surface is usually coated with a dilute glue-and-alum solution so colour does not bleed, then left to dry before drawing lines and colouring.',
      'The white silk comes in widths of 100, 140, 200 and 300 cm; choose by the size of your painting and frame. Eginu is a Japanese plain-weave silk by Nakagawa Gofun Enogu, imported to order in three thicknesses and three sizes.',
      'For neat, even stretching, see the stretching frames and silk-stretching tool set in the tools section.']}},
  'giay-ve': { slugEn: 'paper', en: {
    h1: 'Paper for traditional painting',
    title: 'Paper for Traditional Painting and Silk Painting | Silk Painting Materials',
    description: 'Paper for traditional painting and glue-mixed colour practice. Browse formats, prices and message us to order.',
    intro: 'Papers for traditional painting and practice with colour mixed in glue.',
    body: [
      'Each surface takes colour in its own way: silk, dó paper, washi. The glue-to-water ratio must be adjusted to the ground.',
      'Paper products are being added.']}},
  'co-ve-tranh-lua': { slugEn: 'silk-painting-brushes', en: {
    h1: 'Brushes for silk painting',
    title: 'Silk Painting Brushes – Flat, Joined, Line and Japanese Brushes | Silk Painting Materials',
    description: 'Brushes for silk painting: flat ground brushes, joined brushes, line brushes, colour-filling brushes and traditional Japanese brushes. Formats, prices, message to order.',
    intro: 'Brushes for laying grounds, drawing lines, applying gofun, filling colour and blending in silk painting.',
    body: [
      'Each stage of a silk painting uses a different brush: flat and joined brushes for sweeping and laying grounds; line and long-line brushes for drawing; gofun and colour-filling brushes for applying colour; face-detail and blending brushes for fine detail and soft transitions.',
      'The range also includes traditional handmade Japanese brushes (Koppitsu, Kegaki, Kolinsky Yuin Menso, Kumadori and more), imported to order.',
      'After use, rinse the brush clean, smooth the head into shape and let it dry naturally; do not soak it for long.']}},
  'dung-cu-ve-tranh-lua': { slugEn: 'silk-painting-tools', en: {
    h1: 'Silk painting tools',
    title: 'Silk Painting Tools – Stretching Frames and Tool Sets | Silk Painting Materials',
    description: 'Silk painting tools: stretching frames in many sizes and a silk-stretching tool set. See price lists by size and message us to order.',
    intro: 'Stretching frames and tools for preparing the silk surface before painting.',
    body: [
      'Silk must be stretched flat on a frame before it is treated with glue and painted. Stretching frames come in many sizes, from 30 × 50 cm to 100 × 100 cm.',
      'The silk-stretching tool set includes white glue, a spray bottle, a brush and pins to help fix the silk onto the frame neatly.']}},
  'vat-lieu-phu-tro': { slugEn: 'auxiliary-materials', en: {
    h1: 'Auxiliary materials for painting on silk',
    title: 'Auxiliary Materials for Silk Painting – Alum and Silk Treatment | Silk Painting Materials',
    description: 'Auxiliary materials for painting on silk, such as alum used to treat the silk surface. See formats, prices and message us to order.',
    intro: 'Companion materials for treating the silk surface and preparing colour.',
    body: [
      'Alum is usually mixed with glue into a dilute solution coated on silk so colour does not bleed when painting.',
      'When using it with glue and mineral pigments, test on a small piece of silk to adjust the ratio.']}},
  'bo-ve-tranh-lua': { slugEn: 'silk-painting-sets-and-kits', en: {
    h1: 'Mineral colour sets and silk painting kits',
    title: 'Mineral Colour Sets and Complete Silk Painting Kits | Silk Painting Materials',
    description: 'Semi-precious mineral colour sets of 12, 24 and 30 colours, Iwa-enogu sets, and silk painting kits for beginners, students and artists.',
    intro: 'Colour sets pre-portioned into 10 g bottles, Japanese Iwa-enogu sets and complete silk painting kits by level.',
    body: [
      'Semi-precious colour sets come in 12, 24 and 30 colours, one 10 g bottle per colour packed in a box. The contents of each set are on its product page and may be adjusted slightly depending on the batch available.',
      'Iwa-enogu sets (12, 24 and 48 colours) are made by Nakagawa Gofun Enogu in Japan and imported to order. The silk painting kits for beginners, students and artists include the materials needed to get started.']}},
};
export const catPages: CatPage[] = base.map((c) => ({ ...c, ...EN[c.slug] }));
export const catBySlug = (slug: string) => catPages.find((c) => c.slug === slug);
export const productsOf = (c: CatPage, all: Product[]) => all.filter(c.match);
