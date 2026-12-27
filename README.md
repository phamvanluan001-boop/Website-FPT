# Tư vấn Internet FPT

Trang tĩnh, không cần cài gì. Xem bằng tiện ích Live Server trong VS Code, hoặc mở thẳng `index.html`.

Bản xem thử: https://phamvanluan001-boop.github.io/Website-FPT/. Mỗi lần đẩy lên GitHub, bản này tự đổi theo sau vài phút.

## Muốn sửa gì thì mở tệp nào

| Muốn sửa | Mở tệp |
|---|---|
| Giá, khu vực, hạn ưu đãi combo | `js/goi-cuoc.js` |
| Chữ trên trang chủ, thẻ gói, cẩm nang, câu hỏi thường gặp | `index.html` |
| Đầu trang, chân trang, số điện thoại, nút Zalo và gọi, thanh dưới điện thoại | `index.html`, rồi chạy `tao-bai-viet.cmd` và để trống tiêu đề. Công cụ chép sang mọi trang khác |
| Bài viết | Thư mục `bai-viet`, đọc `bai-viet/HUONG-DAN.txt`. Đừng sửa tệp `tin-*.html`, lần chạy sau sẽ ghi đè |
| Màu, cỡ chữ chung | `css/trang.css`. Đầu tệp có hai bảng màu: `:root` là nền sáng, `:root[data-mau="toi"]` là nền tối. Đổi màu nào thì xem cả hai nền |
| Kiểu dáng riêng trang chủ, riêng tin tức và bài viết | `css/trang-chu.css` (màu chỉ trang chủ dùng nằm ở đầu tệp), `css/tin-tuc.css` |
| Banner đầu trang chủ (ba mảnh nghiêng) | Chữ, giá, ảnh: mục `Banner` trong `index.html`. Màu, cỡ ảnh: mục `Banner` trong `css/trang-chu.css`. Thời gian tự chuyển: `CHO_DAU`, `CHO_SAU` trong `js/trang-chu.js` |
| Hiệu ứng khi rê chuột và khi bấm nút, thẻ | `css/hieu-ung.css`, các biến ở đầu tệp |
| Nút đổi nền sáng, nền tối | `js/nen-toi.js` |
| Trang tin tức: lọc theo nhóm, số bài hiện lúc đầu | `js/tin-tuc.js` |
| Nơi nhận đơn | Đầu tệp `js/form-dang-ky.js` |
| Mã đo lường | Đầu tệp `js/do-luong.js` |
| Cách gợi ý gói theo 4 câu | Hàm `chonGoi` trong `js/chung.js` |
| Phần "Cần bao nhiêu Mbps", phần tính tiền, bảng giá | `js/trang-chu.js` |

## Phải làm trước khi đưa lên mạng

1. `web3formsKey` đã điền ở đầu `js/form-dang-ky.js`, đơn gửi về Gmail đã đăng ký với Web3Forms. Còn `endpoint` (Google Sheet) đang trống. Cách cài Google Sheet: `google-sheet/HUONG-DAN-GOOGLE-SHEET.md`.
2. Có tên miền thì thêm vào phần `<head>` của `index.html` hai dòng dưới đây, đổi tên miền cho đúng và giữ dấu `/` ở cuối. Chạy `tao-bai-viet.cmd` lần nữa để có `sitemap.xml` và địa chỉ riêng cho từng bài.

   ```html
   <link rel="canonical" href="https://ten-mien.vn/">
   <meta property="og:url" content="https://ten-mien.vn/">
   ```

## Phải nhớ

- **Ưu đãi có hạn, trang tự gỡ khi qua ngày.** Combo giảm 30% hoặc 30.000 FGold: hết 31/01/2027, sửa ở `UU_DAI` trong `js/goi-cuoc.js`. Quay số tivi: hết 15/01/2027, tìm `2027-01-15` trong `index.html`. Bài viết ưu đãi có dòng `Hết hạn` riêng trong `noi-dung.txt`.
- **Giá** lấy từ bảng 27 gói của trang fptservice, 38 khu vực. Hai trang không tự đồng bộ: đổi giá ở trang này thì nhớ đổi cả trang kia. Sửa giá xong, sửa luôn ngày ở câu "Số liệu cập nhật" trong `index.html`.
- **Bài viết** viết lại từ fpt.vn, cuối mỗi bài có tên bài gốc, ngày đăng và nguồn ảnh. Đừng xóa dòng này.
- **Không dùng trên trang chủ:** "lắp đặt", "lắp mạng", "chính thức", "hỗ trợ kỹ thuật", số 1800 hoặc 1900, hướng dẫn sửa lỗi mạng, so sánh với nhà mạng khác. Trang dễ bị Google từ chối khi chạy quảng cáo.
- Chính sách bảo mật hứa giữ thông tin khách tối đa 12 tháng kể từ lần liên hệ cuối. Quá hạn thì xóa trong Gmail và Google Sheet.
- Trả trước 6 đến 12 tháng chỉ nói "có thể được áp dụng tặng camera hoặc tháng cước", vì mỗi khu vực một chính sách.
