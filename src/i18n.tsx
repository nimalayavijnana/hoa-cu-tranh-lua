import { createContext, useContext, useEffect, useCallback, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { resolve, counterpart, type Lang } from './lib/paths';

export type { Lang };

const dict = {
  navHome: { vi: 'Trang chủ', en: 'Home' },
  navMaterials: { vi: 'Vật liệu', en: 'Materials' },
  navColour: { vi: 'Màu vẽ', en: 'Colours' },
  navSilk: { vi: 'Lụa & Giấy', en: 'Silk & Paper' },
  navTools: { vi: 'Họa cụ', en: 'Tools' },
  navAbout: { vi: 'Giới thiệu', en: 'About' },
  search: { vi: 'Tìm kiếm', en: 'Search' },
  searchPlaceholder: { vi: 'Tìm theo tên, mã màu, tên gốc…', en: 'Search by name, code or original name…' },
  searchAll: { vi: 'Xem tất cả kết quả', en: 'See all results' },
  menu: { vi: 'Menu', en: 'Menu' },
  close: { vi: 'Đóng', en: 'Close' },

  addressLabel: { vi: 'Địa chỉ', en: 'Address' },
  heroH1: { vi: 'Vật Liệu & Họa Cụ Chuyên Dụng Cho Tranh Lụa', en: 'Specialist Materials & Tools for Silk Painting' },
  relatedCats: { vi: 'Danh mục liên quan', en: 'Related categories' },
  aboutCat: { vi: 'Thông tin về danh mục này', en: 'About this category' },
  emptyCat: { vi: 'Sản phẩm của danh mục này đang được cập nhật. Bạn có thể xem toàn bộ vật liệu hoặc nhắn để hỏi.', en: 'Products in this category are being added. Browse all materials or send us a message.' },
  allMaterials: { vi: 'Tất cả vật liệu', en: 'All materials' },
  heroIntro: { vi: 'Màu khoáng, màu Nhật Bản, hồ phấn Gofun, keo Nikawa, lụa vẽ, cọ và dụng cụ cho hội họa trên lụa. Tra cứu quy cách, bảng giá và nhắn trực tiếp để đặt mua.', en: 'Mineral pigments, Japanese colours, gofun, nikawa glue, painting silk, brushes and tools for silk painting. Browse formats and prices, then message us directly to order.' },
  heroCta: { vi: 'Khám phá sản phẩm', en: 'Explore products' },

  categories: { vi: 'Danh mục vật liệu vẽ tranh lụa', en: 'Silk painting material categories' },
  soon: { vi: 'Sắp có', en: 'Coming soon' },
  products: { vi: 'sản phẩm', en: 'products' },
  featured: { vi: 'Sản phẩm được tuyển chọn', en: 'Selected products' },
  viewAll: { vi: 'Xem tất cả vật liệu', en: 'View all materials' },
  studies: { vi: 'Tìm hiểu vật liệu', en: 'Know your materials' },
  studiesNote: {
    vi: 'Kiến thức tổng quan về vật liệu, không phải thông số của từng sản phẩm.',
    en: 'General notes on materials, not specifications of individual products.',
  },
  aboutTitle: { vi: 'Về Họa Cụ Tranh Lụa', en: 'About Silk Painting Materials' },
  aboutBody1: { vi: 'Họa Cụ Tranh Lụa là website giới thiệu, cung cấp và tra cứu giá màu vẽ, màu khoáng và họa cụ chuyên dụng cho hội họa trên lụa.', en: 'Silk Painting Materials introduces, supplies and lists prices for colours, mineral pigments and tools made for painting on silk.' },
  aboutBody2: { vi: 'Xem vật liệu, so sánh quy cách và giá, rồi nhắn trực tiếp qua Facebook, Instagram hoặc Zalo để hỏi tình trạng hàng và đặt mua. Website không có giỏ hàng hay thanh toán trực tuyến.', en: 'Browse materials, compare formats and prices, then message us on Facebook, Instagram or Zalo to ask about availability and to order. There is no cart or online payment.' },
  audience: { vi: 'Dành cho nghệ sĩ, họa sĩ, sinh viên mỹ thuật, người thực hành tranh lụa và người nghiên cứu vật liệu.', en: 'For artists, painters, fine-art students, silk-painting practitioners and materials researchers.' },

  catalogTitle: { vi: 'Vật liệu vẽ tranh lụa', en: 'Silk painting materials' },
  filters: { vi: 'Bộ lọc', en: 'Filters' },
  category: { vi: 'Danh mục', en: 'Category' },
  brand: { vi: 'Thương hiệu', en: 'Brand' },
  origin: { vi: 'Xuất xứ', en: 'Origin' },
  materialType: { vi: 'Loại vật liệu', en: 'Material type' },
  sort: { vi: 'Sắp xếp', en: 'Sort' },
  sortDefault: { vi: 'Mặc định', en: 'Default' },
  sortAsc: { vi: 'Giá tăng dần', en: 'Price, low to high' },
  sortDesc: { vi: 'Giá giảm dần', en: 'Price, high to low' },
  sortName: { vi: 'Tên A–Z', en: 'Name A–Z' },
  clear: { vi: 'Xóa bộ lọc', en: 'Clear filters' },
  showing: { vi: 'Hiển thị', en: 'Showing' },
  noResult: { vi: 'Không có sản phẩm phù hợp. Thử bỏ bớt bộ lọc hoặc đổi từ khóa.', en: 'No matching products. Try removing a filter or changing the keyword.' },
  viewGrid: { vi: 'Lưới', en: 'Grid' },
  viewTable: { vi: 'Bảng giá', en: 'Price list' },
  colName: { vi: 'Sản phẩm', en: 'Product' },
  colPack: { vi: 'Quy cách', en: 'Format' },
  colPrice: { vi: 'Giá', en: 'Price' },
  colStock: { vi: 'Tình trạng', en: 'Availability' },
  from: { vi: 'Từ', en: 'From' },
  searchLabel: { vi: 'Tìm trong danh mục', en: 'Search the catalogue' },

  updating: { vi: 'Đang cập nhật', en: 'Being updated' },
  priceUpdating: { vi: 'Liên hệ để biết giá', en: 'Contact for price' },
  stock_in: { vi: 'Còn hàng', en: 'In stock' },
  stock_out: { vi: 'Hết hàng', en: 'Out of stock' },
  stock_pre: { vi: 'Đặt trước', en: 'Pre-order' },
  stock_import: { vi: 'Hàng nhập từ Nhật, liên hệ để đặt mua', en: 'Imported from Japan, message us to order' },
  orderTitle: { vi: 'Liên hệ để đặt mua', en: 'Contact us to order' },
  importNote: { vi: 'Hàng nhập từ Nhật theo đơn. Nhắn qua một trong các kênh bên dưới để xác nhận giá, thời gian và đặt mua.', en: 'Imported from Japan to order. Message us on any channel below to confirm price, lead time and to order.' },
  stock_contact: { vi: 'Nhắn để xác nhận tình trạng', en: 'Message to confirm availability' },
  noImage: { vi: 'Ảnh sắp có', en: 'Photo coming' },

  home: { vi: 'Trang chủ', en: 'Home' },
  notFound: { vi: 'Không tìm thấy trang hoặc sản phẩm này.', en: 'This page or product could not be found.' },
  back: { vi: 'Về danh mục', en: 'Back to catalogue' },
  format: { vi: 'Quy cách', en: 'Format' },
  composition: { vi: 'Thành phần', en: 'Composition' },
  priceNote: { vi: 'Giá tham khảo, có thể thay đổi. Nhắn qua các kênh bên dưới để xác nhận giá và tình trạng hàng.', en: 'Reference price, subject to change. Message us below to confirm price and availability.' },
  description: { vi: 'Mô tả', en: 'Description' },
  specs: { vi: 'Thông số kỹ thuật', en: 'Specifications' },
  pigmentInfo: { vi: 'Thông tin sắc tố', en: 'Pigment data' },
  pigSource: { vi: 'Nguồn gốc', en: 'Source' },
  pigClass: { vi: 'Phân loại sắc tố', en: 'Pigment class' },
  pigChem: { vi: 'Thành phần hóa học', en: 'Chemical composition' },
  pigColour: { vi: 'Đặc tính màu sắc', en: 'Colour characteristics' },
  pigOpacity: { vi: 'Độ trong và độ đục', en: 'Transparency and opacity' },
  pigGrain: { vi: 'Kích thước hạt', en: 'Grain size' },
  pigUse: { vi: 'Khả năng ứng dụng', en: 'Applications' },
  priceTable: { vi: 'Bảng giá theo quy cách', en: 'Price by format' },
  contents: { vi: 'Bao gồm', en: 'Includes' },
  usage: { vi: 'Cách dùng', en: 'How to use' },
  notes: { vi: 'Lưu ý', en: 'Notes' },
  safety: { vi: 'An toàn', en: 'Safety' },
  related: { vi: 'Sản phẩm liên quan', en: 'Related products' },
  gallery: { vi: 'Hình ảnh sản phẩm', en: 'Product images' },
  contactTitle: { vi: 'Hỏi mua qua', en: 'Ask to buy via' },
  copied: { vi: 'Đã sao chép nội dung tin nhắn. Dán vào khung chat.', en: 'Message copied. Paste it into the chat.' },
  linkMissing: { vi: 'Đã sao chép tin nhắn. Liên kết kênh này chưa được cài đặt.', en: 'Message copied. This channel link has not been set up yet.' },

  footerContact: { vi: 'Liên hệ', en: 'Contact' },
  footerInfo: { vi: 'Thông tin', en: 'Information' },
  policyReturn: { vi: 'Hỗ trợ đổi trả nếu sản phẩm lỗi từ nhà sản xuất hoặc giao sai. Vui lòng quay video mở hộp.', en: 'Returns are supported for manufacturer defects or wrong items. Please record an unboxing video.' },
  policyNoShop: { vi: 'Website chỉ để tra cứu. Đặt mua qua Facebook, Instagram hoặc Zalo.', en: 'This site is for reference only. Order via Facebook, Instagram or Zalo.' },
  policyColour: { vi: 'Màu trên màn hình có thể khác thực tế; màu khoáng có thể chênh nhẹ giữa các lô.', en: 'Colours on screen may differ from the real material; mineral colours can vary slightly between batches.' },
} as const;

type Key = keyof typeof dict;
interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }
const I18n = createContext<Ctx>(null as never);

/** Ngôn ngữ lấy từ địa chỉ: /en/... là tiếng Anh, còn lại là tiếng Việt. */
export function I18nProvider({ children }: { children: ReactNode }) {
  const { pathname, search } = useLocation();
  const nav = useNavigate();
  const lang: Lang = resolve(pathname).lang;
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((l: Lang) => { if (l !== lang) nav(counterpart(pathname, l) + search); }, [lang, pathname, search, nav]);
  const t = (k: Key) => dict[k][lang];
  return <I18n.Provider value={{ lang, setLang, t }}>{children}</I18n.Provider>;
}
export const useI18n = () => useContext(I18n);
