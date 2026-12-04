// Bài viết / kho tri thức. Thêm bài mới bằng cách thêm một mục vào mảng `articles`.
// Nội dung dưới đây là bản nháp dựa trên thông tin vật liệu của cửa hàng; hãy đọc lại và chỉnh theo kinh nghiệm thực tế của bạn.
export type Block = { h: string } | { p: string } | { ol: string[] } | { ul: string[] };

export interface Genre { id: string; vi: string; en: string }
export const genres: Genre[] = [
  { id: 'interviews', vi: 'Phỏng vấn nghệ sĩ & nghệ nhân', en: 'Artist & Maker Interviews' },
  { id: 'binders', vi: 'Dung môi, chất kết dính & keo động vật', en: 'Binders, Mediums & Animal Glues' },
  { id: 'brushes', vi: 'Cọ vẽ', en: 'Brushes' },
  { id: 'effect', vi: 'Sắc tố hiệu ứng', en: 'Effect Pigments' },
  { id: 'inkstones', vi: 'Nghiên mực & phụ kiện', en: 'Inkstones & Accessories' },
  { id: 'materials', vi: 'Vật liệu & Kỹ thuật', en: 'Materials & Techniques' },
  { id: 'leaf', vi: 'Thếp vàng & dụng cụ thếp', en: 'Metal Leaf & Gilding Tools' },
  { id: 'media', vi: 'Chất liệu & Biểu đạt hội họa', en: 'Painting Media & Expressions' },
  { id: 'paints', vi: 'Màu vẽ & Họa phẩm', en: 'Paints & Drawing Materials' },
  { id: 'pigments', vi: 'Bột màu & Màu khoáng', en: 'Pigments' },
  { id: 'sumi', vi: 'Mực thỏi (Sumi)', en: 'Sumi Inksticks' },
  { id: 'qa', vi: 'Hỏi đáp về họa cụ', en: 'The Q&A of Art Materials' },
  { id: 'tools', vi: 'Dụng cụ & Bộ họa phẩm', en: 'Tools & Art Kits' },
  { id: 'silk', vi: 'Lụa & Bề mặt nền', en: 'Silk & Substrates' },
];

export interface Article {
  slug: string; slugEn: string; genre: string; date: string;
  titleVi: string; titleEn: string; summaryVi: string; summaryEn: string;
  bodyVi: Block[]; bodyEn: Block[];
  links: string[];   // slug các danh mục liên quan
}

export const articles: Article[] = [
  {
    slug: 'cach-pha-keo-va-mau-khoang-tren-lua', slugEn: 'mixing-glue-and-mineral-pigment-for-silk', genre: 'binders', date: '2026-12-03',
    titleVi: 'Cách pha keo và màu khoáng để vẽ trên lụa', titleEn: 'How to mix glue and mineral pigment for painting on silk',
    summaryVi: 'Từ ngâm keo, đun cách thủy đến nhào bột màu: các bước cơ bản để có màu bám đều trên mặt lụa.',
    summaryEn: 'From soaking the glue and warming it in a water bath to kneading the pigment: the basic steps for colour that adheres evenly to silk.',
    bodyVi: [
      { p: 'Bột màu khoáng không tự bám lên bề mặt. Keo là chất kết dính giữ các hạt khoáng lại với nhau và gắn chúng vào lụa. Cách pha quyết định độ bền và độ đều của lớp màu, nên đáng để làm chậm và làm kỹ.' },
      { h: 'Chuẩn bị keo' },
      { ol: ['Ngâm keo trong nước sạch cho nở.', 'Đun cách thủy (không đun sôi trực tiếp) đến khi tan hoàn toàn thành dung dịch.', 'Dùng khi còn ấm. Keo nguội sẽ đông lại; hâm nhẹ cách thủy là dùng tiếp được.'] },
      { h: 'Nhào bột màu' },
      { ol: ['Cho một lượng bột vừa đủ ra đĩa sứ.', 'Thêm vài giọt keo đã tan và dùng ngón tay nhào đến khi bột thành một khối dẻo.', 'Thêm nước ấm, khuấy đều rồi để lắng. Nếu muốn màu đậm, hạt rõ, có thể gạn bớt phần nước đục phía trên.', 'Dùng màu khi còn ấm.'] },
      { h: 'Lưu ý' },
      { ul: ['Tỉ lệ keo và nước phụ thuộc vào màu và chất liệu nền (lụa, giấy dó, washi). Hãy thử trên một mảnh nhỏ trước khi vẽ tác phẩm chính.', 'Keo đã pha dễ hỏng; nên dùng trong ngày hoặc bảo quản lạnh trong thời gian ngắn.', 'Chỉ dùng cho mục đích vẽ, không dùng cho thực phẩm.'] },
    ],
    bodyEn: [
      { p: 'Mineral pigment powder does not adhere to a surface by itself. Glue is the binder that holds the mineral grains together and fixes them to the silk. How you mix it decides how durable and even the colour layer will be, so it is worth working slowly and carefully.' },
      { h: 'Preparing the glue' },
      { ol: ['Soak the glue in clean water until it swells.', 'Warm it in a water bath (never boil it directly) until it dissolves completely into a solution.', 'Use it while warm. Cooled glue sets; gently reheating it in a water bath makes it usable again.'] },
      { h: 'Kneading the pigment' },
      { ol: ['Put enough powder on a porcelain dish.', 'Add a few drops of dissolved glue and knead with a finger until the powder forms a pliable mass.', 'Add warm water, stir well and let it settle. For a deeper colour with visible grain, you can pour off some of the cloudy water on top.', 'Use the colour while it is still warm.'] },
      { h: 'Notes' },
      { ul: ['The glue-to-water ratio depends on the colour and the ground (silk, dó paper, washi). Test on a small piece before painting the final work.', 'Mixed glue spoils easily; use it the same day or keep it chilled for a short time.', 'For painting use only, not for food.'] },
    ],
    links: ['keo-nikawa', 'mau-khoang-ve-tranh-lua', 'ho-phan-gofun'],
  },
  {
    slug: 'xu-ly-mat-lua-bang-keo-va-phen', slugEn: 'treating-silk-with-glue-and-alum', genre: 'silk', date: '2026-12-03',
    titleVi: 'Xử lý mặt lụa bằng keo và phèn trước khi vẽ', titleEn: 'Treating the silk surface with glue and alum before painting',
    summaryVi: 'Vì sao cần phủ dung dịch keo phèn lên lụa, và cách làm để màu không loang.',
    summaryEn: 'Why silk is coated with a glue-and-alum solution, and how to do it so colour does not bleed.',
    bodyVi: [
      { p: 'Lụa hút nước và màu rất nhanh. Nếu vẽ thẳng lên lụa trần, nét và mảng màu dễ loang ra ngoài ý muốn. Dung dịch keo pha phèn (thường gọi là dosa) tạo một lớp mỏng trên sợi lụa, giúp màu nằm yên ở chỗ bạn đặt cọ.' },
      { h: 'Các bước cơ bản' },
      { ol: ['Căng lụa phẳng và đều trên khung, chừa vài cm mỗi cạnh để cố định.', 'Pha phèn vào nước ấm cho tan hoàn toàn.', 'Trộn vào dung dịch keo ấm theo tỉ lệ phù hợp với loại lụa hoặc giấy bạn dùng.', 'Dùng cọ bản quét một lớp mỏng, đều lên mặt lụa đã căng.', 'Để khô hoàn toàn rồi mới vẽ.'] },
      { h: 'Điều cần nhớ' },
      { p: 'Tỉ lệ phèn và keo thay đổi theo chất liệu và thói quen vẽ của từng người. Hãy thử trên một mảnh lụa nhỏ, nhỏ thử vài giọt nước và màu để xem có loang không, rồi mới xử lý cả tấm.' },
      { p: 'Phèn chỉ dùng cho mục đích vẽ, không dùng cho thực phẩm; nếu dính vào mắt hoặc da, rửa nhiều nước sạch.' },
    ],
    bodyEn: [
      { p: 'Silk absorbs water and colour very quickly. If you paint straight onto bare silk, lines and washes tend to bleed beyond where you intended. A glue-and-alum solution (often called dosa) forms a thin layer on the silk fibres, keeping the colour where you place the brush.' },
      { h: 'Basic steps' },
      { ol: ['Stretch the silk flat and evenly on a frame, leaving a few centimetres on each edge to fix it.', 'Dissolve the alum completely in warm water.', 'Mix it into warm glue solution at a ratio suited to the silk or paper you use.', 'Use a flat brush to coat a thin, even layer on the stretched silk.', 'Let it dry completely before painting.'] },
      { h: 'Things to remember' },
      { p: 'The ratio of alum to glue varies with the material and your painting habits. Test on a small piece of silk: drip a few drops of water and colour to see whether it bleeds, then treat the whole piece.' },
      { p: 'Alum is for painting use only, not for food; if it gets in the eyes or on the skin, rinse with plenty of clean water.' },
    ],
    links: ['phen-chua', 'keo-nikawa', 'lua-ve-tranh', 'khung-cang-lua'],
  },
  {
    slug: 'cap-hat-mau-khoang-va-cach-chon', slugEn: 'mineral-pigment-grain-size-and-how-to-choose', genre: 'pigments', date: '2026-12-03',
    titleVi: 'Cấp hạt màu khoáng và cách chọn', titleEn: 'Mineral pigment grain size and how to choose',
    summaryVi: 'Hạt thô cho sắc đậm và rực, hạt mịn cho sắc nhạt và dịu: hiểu cấp hạt để chọn đúng màu cho từng việc.',
    summaryEn: 'Coarse grains give deep, vivid colour and fine grains give pale, soft colour: understanding grain size helps you choose the right colour for each job.',
    bodyVi: [
      { p: 'Màu khoáng được nghiền từ khoáng vật thành nhiều cấp hạt. Cùng một khoáng vật, cấp hạt khác nhau cho sắc độ rất khác nhau.' },
      { ul: ['Hạt thô: sắc đậm, rực, có độ lấp lánh tự nhiên; phù hợp với mảng màu cần độ đậm và hiệu ứng bề mặt. Lớp màu dày hơn và cần nhiều keo hơn để giữ hạt.', 'Hạt mịn: sắc nhạt, dịu, trải đều và dễ chồng lớp; phù hợp với chi tiết, nền dịu và các lớp màu mỏng trên lụa.', 'Pha thêm hồ phấn Gofun để làm nhạt và làm đục màu mà không đổi bản chất của sắc tố.'] },
      { p: 'Khi chọn màu, hãy nghĩ trước về việc bạn sắp làm: phủ nền rộng, vẽ chi tiết nhỏ hay chồng nhiều lớp mỏng. Các bộ màu chia sẵn từng chai 10g là cách thuận tiện để thử nhiều màu trước khi mua số lượng lớn.' },
      { p: 'Sắc độ màu khoáng thiên nhiên có thể chênh nhẹ giữa các lô khai thác, và màu trên màn hình có thể khác thực tế. Với những tác phẩm cần đồng nhất, hãy mua đủ lượng cần dùng trong một lần.' },
    ],
    bodyEn: [
      { p: 'Mineral pigments are ground from minerals into a range of grain sizes. For the same mineral, different grain sizes give very different shades.' },
      { ul: ['Coarse grain: deep, vivid colour with a natural sparkle; suited to areas that need depth and surface effect. The layer is thicker and needs more glue to hold the grains.', 'Fine grain: pale, soft colour that spreads evenly and layers easily; suited to detail, gentle grounds and thin layers on silk.', 'Mix in gofun to lighten and opacify a colour without changing the nature of the pigment.'] },
      { p: 'When choosing a colour, think first about the job: covering a wide ground, painting small details or building many thin layers. Sets pre-portioned into 10 g bottles are a convenient way to try many colours before buying larger amounts.' },
      { p: 'The shade of natural mineral pigments can vary slightly between mining batches, and colour on screen may differ from the real thing. For work that must be uniform, buy the amount you need in one purchase.' },
    ],
    links: ['mau-khoang-thien-nhien', 'mau-khoang-nhan-tao', 'bo-ve-tranh-lua', 'ho-phan-gofun'],
  },
  {
    slug: 'ho-phan-gofun-cach-nhao-va-su-dung', slugEn: 'gofun-how-to-knead-and-use', genre: 'pigments', date: '2026-12-03',
    titleVi: 'Hồ phấn Gofun: cách nhào và sử dụng', titleEn: 'Gofun: how to knead and use it',
    summaryVi: 'Bột trắng từ vỏ sò dùng vẽ nền, đắp nổi nét và làm nhạt màu khoáng.',
    summaryEn: 'A white shell powder for white grounds, raised lines and lightening mineral colours.',
    bodyVi: [
      { p: 'Hồ phấn (Gofun) là bột trắng làm từ vỏ sò nghiền mịn. Trong tranh lụa và Nihonga, hồ phấn được dùng để vẽ nền trắng, đắp nổi nét, nhấn sáng, lên gân, điểm nhụy hoa và vẽ trang sức. Pha cùng màu khoáng, hồ phấn làm màu nhạt hơn và đục hơn.' },
      { h: 'Nhào hồ phấn' },
      { ol: ['Cho lượng hồ phấn vừa đủ ra đĩa sứ và thêm keo ấm.', 'Nhào kỹ thành khối dẻo, mịn, không vón cục.', 'Thêm nước ấm đến độ đặc mong muốn; dùng cọ tô hồ phấn để đắp nét.', 'Vẽ từng lớp mỏng, chờ khô từng lớp để màu trắng đều và bền.'] },
      { p: 'Khi mở túi, cân hoặc nghiền bột, tránh hít bụi (nên đeo khẩu trang) và rửa tay sau khi dùng. Hồ phấn chỉ dùng để vẽ, không dùng cho thực phẩm, mỹ phẩm hay thuốc. Bảo quản kín nơi khô ráo, xa tầm tay trẻ em.' },
    ],
    bodyEn: [
      { p: 'Gofun is a white powder made from finely ground shells. In silk painting and Nihonga it is used for white grounds, raised lines, highlights, outlining, flower stamens and jewellery. Mixed with mineral colours, it makes them paler and more opaque.' },
      { h: 'Kneading gofun' },
      { ol: ['Put enough gofun on a porcelain dish and add warm glue.', 'Knead thoroughly into a smooth, pliable mass with no lumps.', 'Add warm water to the consistency you want; use a gofun brush to build up lines.', 'Build up in thin layers, letting each layer dry so the white is even and lasting.'] },
      { p: 'When opening the bag, weighing or grinding the powder, avoid breathing the dust (a dust mask is advised) and wash your hands afterwards. Gofun is for painting only, not for food, cosmetics or medicine. Keep it tightly closed in a dry place, out of reach of children.' },
    ],
    links: ['ho-phan-gofun', 'keo-nikawa', 'mau-khoang-ve-tranh-lua'],
  },
  {
    slug: 'chon-co-cho-tung-cong-doan-tranh-lua', slugEn: 'choosing-brushes-for-each-stage-of-silk-painting', genre: 'brushes', date: '2026-12-03',
    titleVi: 'Chọn cọ cho từng công đoạn tranh lụa', titleEn: 'Choosing brushes for each stage of silk painting',
    summaryVi: 'Cọ bản, cọ ghép, cọ vẽ nét, cọ tô màu và cọ ôi thủ: mỗi loại dành cho một việc.',
    summaryEn: 'Flat, joined, line, colour-filling and blending brushes: each is made for one job.',
    bodyVi: [
      { p: 'Một bức tranh lụa đi qua nhiều công đoạn, và mỗi công đoạn hợp với một loại cọ.' },
      { ul: ['Cọ bản và cọ ghép: quét nước, phủ nền, trải mảng màu rộng và dặm màu đều tay.', 'Cọ vẽ nét và cọ nét dài: vẽ đường viền, gân lá, sợi tóc, nếp áo, thân tre.', 'Cọ tô hồ phấn: đắp nét nổi, nhấn sáng, điểm nhụy hoa, vẽ trang sức.', 'Cọ tô màu: lấp và trải màu khoáng trên các mảng vừa.', 'Cọ diện tương: chi tiết gương mặt như mi mắt, viền mắt, khóe môi.', 'Cọ ôi thủ: dùng khi ẩm để vờn màu, làm mềm ranh giới giữa vùng có màu và vùng chưa màu.'] },
      { h: 'Chăm sóc cọ' },
      { p: 'Dùng xong, rửa sạch màu ngay (đặc biệt là hồ phấn và màu khoáng), vuốt đầu cọ theo chiều lông và để khô tự nhiên ở nơi thoáng. Không để cọ úp đầu trong cốc nước hoặc ngâm lâu, vì lông dễ cong và cán dễ nứt.' },
    ],
    bodyEn: [
      { p: 'A silk painting passes through many stages, and each stage suits a different brush.' },
      { ul: ['Flat and joined brushes: sweeping water, laying grounds, spreading wide areas of colour and blending evenly.', 'Line and long-line brushes: outlines, leaf veins, strands of hair, drapery folds and bamboo stems.', 'Gofun brush: raised lines, highlights, flower stamens and jewellery.', 'Colour-filling brush: filling and spreading mineral colour over medium areas.', 'Face-detail brush: facial detail such as eyelashes, eye outlines and the corners of the mouth.', 'Blending brush: used damp to blend colour and soften the boundary between coloured and uncoloured areas.'] },
      { h: 'Caring for brushes' },
      { p: 'After painting, rinse out the colour right away (especially gofun and mineral pigment), smooth the head into shape along the hairs and let it dry naturally in a ventilated place. Do not leave a brush standing head-down in a water cup or soak it for long, as the hairs bend and the handle can crack.' },
    ],
    links: ['co-ve-tranh-lua', 'ho-phan-gofun', 'mau-khoang-ve-tranh-lua'],
  },
  {
    slug: 'chon-kho-lua-va-khung-cang', slugEn: 'choosing-silk-width-and-stretching-frame', genre: 'silk', date: '2026-12-03',
    titleVi: 'Chọn khổ lụa và khung căng', titleEn: 'Choosing silk width and a stretching frame',
    summaryVi: 'Khổ rộng 100–300 cm, khung từ 30 × 50 đến 100 × 100 cm: chọn thế nào cho vừa tranh của bạn.',
    summaryEn: 'Widths of 100–300 cm and frames from 30 × 50 to 100 × 100 cm: how to choose for your painting.',
    bodyVi: [
      { p: 'Lụa vẽ tranh bán theo mét dài, với các khổ rộng 100, 140, 200 và 300 cm. Khung căng lụa có nhiều kích thước, từ 30 × 50 cm đến 100 × 100 cm.' },
      { ul: ['Tranh nhỏ và bài tập: khổ 100 cm là đủ.', 'Tranh lớn hoặc khung lớn: chọn khổ 140 cm trở lên.', 'Chừa vài cm mỗi cạnh để cố định lụa vào khung.', 'Chọn khung nhỏ hơn tấm lụa khoảng 5–10 cm mỗi cạnh.'] },
      { p: 'Lụa được cuộn khi vận chuyển nên có thể có nếp cuộn; các nếp này sẽ phẳng đi khi căng lên khung. Hãy kiểm tra độ căng trước khi xử lý keo phèn và vẽ. Bộ dụng cụ căng lụa (keo trắng, bình xịt, cọ, đinh ghim) giúp việc căng lụa gọn hơn.' },
    ],
    bodyEn: [
      { p: 'Painting silk is sold by the metre, in widths of 100, 140, 200 and 300 cm. Stretching frames come in many sizes, from 30 × 50 cm to 100 × 100 cm.' },
      { ul: ['Small works and practice pieces: a width of 100 cm is enough.', 'Large works or large frames: choose a width of 140 cm or more.', 'Leave a few centimetres on each edge to fix the silk to the frame.', 'Choose a frame about 5–10 cm smaller than the silk on each side.'] },
      { p: 'The silk is rolled for shipping and may have roll creases; these flatten once it is stretched on the frame. Check the tension before treating with glue and alum and painting. The silk-stretching tool set (white glue, spray bottle, brush, pins) makes stretching neater.' },
    ],
    links: ['lua-ve-tranh', 'khung-cang-lua', 'dung-cu-ve-tranh-lua'],
  },
  {
    slug: 'thu-mau-tren-lua-truoc-khi-ve', slugEn: 'testing-colour-on-silk-before-painting', genre: 'materials', date: '2026-12-03',
    titleVi: 'Thử màu trên lụa trước khi vẽ', titleEn: 'Testing colour on silk before painting',
    summaryVi: 'Một mảnh lụa nhỏ giúp bạn chọn tỉ lệ keo, kiểm tra độ loang và xem màu khô thật sự ra sao.',
    summaryEn: 'A small piece of silk helps you choose the glue ratio, check for bleeding and see how the colour really looks when dry.',
    bodyVi: [
      { p: 'Màu khoáng khi ướt và khi khô có thể khác nhau, và mỗi chất liệu nền nhận màu theo cách riêng. Thử trên một mảnh lụa nhỏ, xử lý giống như tấm lụa chính, là bước tiết kiệm nhất để tránh sai sót.' },
      { ol: ['Cắt một mảnh lụa cùng loại với tấm bạn sẽ vẽ và căng lên khung nhỏ.', 'Phủ dung dịch keo phèn giống như tấm chính, để khô.', 'Nhỏ vài giọt nước và quét thử từng màu đã pha keo, thử cả vết mỏng và vết dày.', 'Chờ khô hoàn toàn rồi so với màu bạn cần. Màu khoáng thường sáng hoặc nhạt hơn khi khô.', 'Ghi lại tỉ lệ keo và nước đã dùng để lặp lại ở những lần vẽ sau.'] },
      { p: 'Sắc độ màu thiên nhiên có thể chênh nhẹ giữa các lô, và màu trên màn hình có thể khác thực tế, nên mảnh thử cũng là cách tốt để làm quen với lô màu bạn đang có.' },
    ],
    bodyEn: [
      { p: 'Mineral colours can look different wet and dry, and every ground takes colour in its own way. Testing on a small piece of silk, treated like your main piece, is the cheapest way to avoid mistakes.' },
      { ol: ['Cut a piece of the same silk you will paint on and stretch it on a small frame.', 'Coat it with the same glue-and-alum solution as the main piece and let it dry.', 'Drip a few drops of water and try each colour mixed with glue, in both thin and thick strokes.', 'Wait until it is completely dry and compare it with the colour you need. Mineral colours often look lighter or paler when dry.', 'Write down the glue and water ratio you used so you can repeat it next time.'] },
      { p: 'The shade of natural colours can vary slightly between batches, and colour on screen may differ from the real thing, so a test piece is also a good way to get to know the batch you have.' },
    ],
    links: ['mau-khoang-ve-tranh-lua', 'lua-ve-tranh', 'phen-chua'],
  },
];

export const wordCount = (a: Article, lang: 'vi' | 'en') =>
  (lang === 'en' ? a.bodyEn : a.bodyVi).map((b) => ('p' in b ? b.p : 'h' in b ? b.h : 'ol' in b ? b.ol.join(' ') : b.ul.join(' '))).join(' ').split(/\s+/).length;
export const minutes = (a: Article, lang: 'vi' | 'en') => Math.max(2, Math.round(wordCount(a, lang) / 180));
