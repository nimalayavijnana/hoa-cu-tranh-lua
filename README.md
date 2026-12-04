# HỌA CỤ TRANH LỤA — Silk Painting Materials

Website giới thiệu và tra cứu giá màu khoáng, hồ phấn, keo, lụa vẽ, cọ và dụng cụ vẽ tranh lụa. Không có giỏ hàng hay thanh toán; khách nhắn qua Facebook, Instagram, Zalo.

## Song ngữ Việt / Anh

- Mỗi trang có hai địa chỉ riêng: tiếng Việt ở gốc (`/mau-khoang-ve-tranh-lua/`) và tiếng Anh dưới `/en/` (`/en/silk-painting-mineral-pigments/`).
- Nút VI / EN chuyển đúng sang trang tương ứng. Google nhận biết hai bản qua thẻ `hreflang` và sitemap.
- Nội dung tiếng Anh nằm trong `src/data/products.ts` (trường `nameEn`, `descriptionEn`, `usageEn`, `notesEn`, `slugEn`...) và `src/data/categories.ts` (khối `en`). Chữ giao diện ở `src/i18n.tsx`.

## Bài viết và Workshop

- Bài viết: thêm một mục vào mảng `articles` trong `src/data/articles.ts` (có bản Việt và Anh). Các chuyên đề chỉ hiện khi có bài.
- Workshop và lớp học: thêm một mục vào mảng `workshops` trong `src/data/workshops.ts` (ví dụ mẫu nằm đầu file). Khi mảng còn trống, trang hiện lời mời theo dõi và tự đặt `noindex`.
- Ảnh bài viết và workshop: bỏ file vào `public/images/` và ghi đường dẫn vào trường `image`.

## Hàng nhập từ Nhật

Sản phẩm có `"stockStatus": "import"` không hiển thị giá mà ghi "Liên hệ để nhận báo giá", kèm nút nhận báo giá qua Zalo và tin nhắn mẫu "Xin chào, tôi muốn đặt mua sản phẩm...".

## SEO đã làm sẵn

- URL thật, có từ khóa: `/mau-khoang-ve-tranh-lua/`, `/ho-phan-gofun/`, `/keo-nikawa/`, `/lua-ve-tranh/`, `/co-ve-tranh-lua/`, `/dung-cu-ve-tranh-lua/`, `/san-pham/mau-khoang-verdigris/`...
- Mỗi trang được dựng sẵn thành file HTML khi build (có title, meta description, H1, canonical, Open Graph, dữ liệu JSON-LD). Google đọc được ngay, không cần chạy JavaScript.
- Mỗi danh mục có nội dung mô tả riêng (`src/data/categories.ts`).
- Dữ liệu có cấu trúc: WebSite, Store, BreadcrumbList, CollectionPage/ItemList, Product (giá VND).
- `sitemap.xml` và `robots.txt` tự tạo khi build.
- Danh mục chưa có sản phẩm (Màu Nhật Bản, Màu Trung Quốc, Màu nước, Giấy vẽ) tự đặt `noindex` và không vào sitemap. Khi có sản phẩm, chúng tự được index.
- Trang có tham số lọc/tìm kiếm (`?q=...`) tự đặt `noindex` để tránh trùng nội dung.

Màu Nhật Bản / Màu Trung Quốc lọc theo trường `origin` của sản phẩm (`"Nhật Bản"` / `"Trung Quốc"`) trong `src/data/products.ts`.

## Sửa nội dung

| Việc cần làm | Sửa file |
|---|---|
| Link Facebook, Instagram, Zalo, email, địa chỉ, ảnh hero, ảnh chia sẻ | `src/data/site.ts` |
| Giá, thương hiệu, xuất xứ, thông số, mô tả, ảnh, tình trạng hàng | `src/data/products.ts` |
| Nội dung, title, meta description từng danh mục | `src/data/categories.ts` |
| Title / mô tả trang chủ | `src/lib/seo.ts` (HOME_TITLE, HOME_DESC, HOME_H1) |

`null` trong `products.ts` nghĩa là chưa có dữ liệu, website hiện "Đang cập nhật".

- Ảnh: bỏ file vào `public/images/`, ghi `"images": ["images/ten-file.jpg"]`. Ảnh nên đặt tên có nghĩa, vd `mau-khoang-verdigris.jpg`; alt text tự lấy từ tên sản phẩm.
- Thương hiệu / xuất xứ: điền `"brand"` và `"origin"`; bộ lọc tự hiện khi có từ 2 giá trị khác nhau.
- Tình trạng hàng: `"in-stock"` (còn hàng), `"out-of-stock"` (hết hàng, vẫn hiển thị để tra cứu), `"preorder"`, `"contact"`. Đặt ở từng quy cách trong `variants`, và ở cấp sản phẩm.
- Giá và tình trạng trong `products.ts` lấy từ file `gia_FB_IG_cho_web.csv`. Khi bảng giá đổi, gửi lại file CSV để cập nhật đồng loạt.

Không đưa giá vốn, link nhập hàng hay file Excel quản lý kho lên repo công khai.

## Chạy thử trên máy

```bash
npm install
npm run dev        # xem nhanh khi sửa
npm run build      # build đầy đủ (có dựng sẵn HTML + sitemap)
```

## Đưa lên GitHub Pages

1. Tạo repo mới trên github.com (Public), tải toàn bộ nội dung thư mục này lên (nhớ cả thư mục ẩn `.github`).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Tab **Actions**: chờ "Deploy to GitHub Pages" chạy xong. Website ở `https://TEN-GITHUB.github.io/TEN-REPO/`.

### Dùng tên miền riêng (khuyến nghị cho SEO)

1. Mua tên miền, trỏ DNS theo hướng dẫn của GitHub Pages.
2. Settings → Pages → Custom domain: nhập tên miền, bật Enforce HTTPS.
3. Settings → Secrets and variables → Actions → tab **Variables**, tạo hai biến: `SITE_URL` = `https://tenmien.vn` và `BASE_PATH` = `/`.
4. Chạy lại workflow (Actions → Deploy → Run workflow).

Nếu repo tên dạng `ten-github.github.io`, cũng đặt `BASE_PATH` = `/` và `SITE_URL` = `https://ten-github.github.io`.

### Sau khi website chạy

1. Đăng ký **Google Search Console**, thêm website, gửi `https://tenmien.vn/sitemap.xml`.
2. Kiểm tra từng loại trang bằng công cụ "URL Inspection" và Rich Results Test.
3. Google chỉ đọc `robots.txt` ở gốc tên miền, nên robots.txt chỉ có tác dụng khi dùng tên miền riêng (hoặc repo `user.github.io`). Sitemap vẫn nên gửi thủ công trong Search Console.
