export type StockStatus = 'in-stock' | 'out-of-stock' | 'preorder' | 'contact' | 'import';
export type CategoryId =
  | 'mineral' | 'watercolor' | 'gofun' | 'binder' | 'silk' | 'paper' | 'brushes' | 'tools' | 'auxiliary' | 'sets';

export interface Variant {
  sku: string;
  label: string;
  labelEn?: string;
  price: number | null; // VND, null = chưa có giá
  stockStatus: StockStatus;
}

export interface Spec {
  labelVi: string;
  labelEn: string;
  value: string | null; // null = đang cập nhật
  valueEn: string | null;
}

/** Chỉ dùng cho màu vẽ. null = chưa có dữ liệu xác thực. */
export interface PigmentInfo {
  source: string | null;       // thiên nhiên / tổng hợp
  sourceEn?: string | null;
  useEn?: string | null;
  pigmentClass: string | null; // phân loại sắc tố
  chemistry: string | null;    // thành phần hóa học
  colourTraits: string | null; // đặc tính màu sắc
  opacity: string | null;      // độ trong / độ đục
  grain: string | null;        // kích thước hạt
  use: string | null;          // khả năng ứng dụng
}

export interface Product {
  id: string;
  slug: string;
  slugEn: string;
  nameVi: string;
  nameEn: string;
  originalName: string | null; // tên gốc tiếng Trung / Nhật
  brand: string | null;
  category: CategoryId;
  materialType: string;
  origin: string | null;
  descriptionVi: string;
  descriptionEn: string;
  compositionEn: string | null;
  materialTypeEn: string;
  packagingEn: string;
  usageEn: string[];
  safetyEn: string[];
  notesEn: string[];
  extra: { titleVi: string; titleEn: string; itemsVi: string[]; itemsEn: string[] }[];
  composition: string | null;
  specifications: Spec[];
  packaging: string;
  price: number | null;        // giá thấp nhất trong các quy cách
  unit: string;
  stockStatus: StockStatus;
  images: string[];            // đường dẫn trong public/images, vd "images/verdigris-1.jpg"
  featured: boolean;
  tags: string[];
  variants: Variant[];
  usageVi: string[];
  safetyVi: string[];
  notesVi: string[];
  contents?: string[];         // thành phần set / combo
  pigment?: PigmentInfo;
}
