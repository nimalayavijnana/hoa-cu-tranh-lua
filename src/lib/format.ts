export const vnd = (n: number | null, lang: 'vi' | 'en' = 'vi') =>
  n == null ? null : lang === 'en' ? `${new Intl.NumberFormat('en-US').format(n)}₫` : `${new Intl.NumberFormat('vi-VN').format(n)}đ`;

/** Bỏ dấu tiếng Việt để tìm kiếm không phân biệt dấu. */
export const fold = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
