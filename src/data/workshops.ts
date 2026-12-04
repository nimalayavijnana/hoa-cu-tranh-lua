// Workshop & lớp học. Thêm lịch bằng cách thêm một mục vào mảng `workshops`.
// Trang tự hiển thị thẻ, bộ lọc và tab khi mảng có dữ liệu; khi còn trống sẽ hiện lời mời theo dõi.
//
// Ví dụ một mục:
// {
//   slug: 'workshop-xu-ly-lua', kind: 'workshop',            // 'workshop' (1–2 buổi) hoặc 'course' (dài hạn)
//   titleVi: 'Xử lý mặt lụa và pha keo phèn', titleEn: 'Treating silk and mixing glue and alum',
//   topic: 'silk',                                           // xem `topics` bên dưới
//   audience: 'adults', language: 'vi',                      // 'adults' | 'children', 'vi' | 'en'
//   duration: '1 buổi', durationEn: '1 session',
//   schedule: 'Chủ nhật 14/02, 9:00–12:00', scheduleEn: 'Sunday 14 Feb, 9:00–12:00',
//   summaryVi: '…', summaryEn: '…', image: 'images/workshop-xu-ly-lua.jpg',
// }
export type Kind = 'workshop' | 'course';
export interface Workshop {
  slug: string; kind: Kind; titleVi: string; titleEn: string; topic: string;
  audience: 'adults' | 'children'; language: 'vi' | 'en';
  duration: string; durationEn: string; schedule: string; scheduleEn: string;
  summaryVi: string; summaryEn: string; image?: string;
}
export const topics = [
  { id: 'watercolor', vi: 'Màu nước', en: 'Watercolors' },
  { id: 'japanese', vi: 'Hội họa Nhật Bản', en: 'Japanese Painting' },
  { id: 'vn-silk', vi: 'Tranh lụa Việt Nam', en: 'Vietnamese Silk Painting' },
  { id: 'silk', vi: 'Vẽ trên lụa', en: 'Silk Painting' },
  { id: 'leaf', vi: 'Chuyên đề thếp kim loại', en: 'Metal Leaf Special' },
];
export const workshops: Workshop[] = [];
