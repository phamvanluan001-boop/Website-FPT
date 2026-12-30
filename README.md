# Tư vấn Internet FPT

Trang tĩnh, không cần cài gì. Xem bằng tiện ích Live Server trong VS Code, hoặc mở thẳng `index.html`.

Web thật: https://fptnetwork.vn/. Mỗi lần đẩy lên nhánh `main` trên GitHub, web được kiểm tra rồi tự chép lên hosting, khoảng 6 phút là xong. Xem tiến trình ở mục Actions trên GitHub. Kiểm tra thấy lỗi thì web thật giữ nguyên bản cũ.

Bản xem thử: https://phamvanluan001-boop.github.io/Website-FPT/, cũng tự đổi theo sau vài phút.

## Muốn sửa gì thì mở tệp nào

| Muốn sửa | Mở tệp |
|---|---|
| Giá, khu vực, hạn ưu đãi combo | `js/goi-cuoc.js` |
| Chữ trên trang chủ, thẻ gói, cẩm nang, câu hỏi thường gặp | `index.html` |
| Đầu trang, chân trang, số điện thoại, nút Zalo và gọi, thanh dưới điện thoại | `index.html`, rồi chạy `tao-bai-viet.cmd` và để trống tiêu đề. Công cụ chép sang mọi trang khác |
| Trang Hà Nội, trang miền Bắc (dùng chạy quảng cáo) | Chữ, văn phòng: `internet-fpt-ha-noi.html`, `internet-fpt-mien-bac.html`. Kiểu dáng: `css/dia-phuong.css`. Phiếu báo giá, văn phòng gần khách: `js/dia-phuong.js` |
| Phường, xã Hà Nội và tên cũ, văn phòng gần từng nơi | `js/ha-noi.js`. Danh sách 14 tỉnh miền Bắc: `js/mien-bac.js` |
| Bài viết | Thư mục `bai-viet`, đọc `bai-viet/HUONG-DAN.txt`. Đừng sửa tệp `tin-*.html`, lần chạy sau sẽ ghi đè |
| Màu, cỡ chữ chung | `css/trang.css`. Đầu tệp có hai bảng màu: `:root` là nền sáng, `:root[data-mau="toi"]` là nền tối. Đổi màu nào thì xem cả hai nền |
| Kiểu dáng riêng trang chủ, riêng tin tức và bài viết | `css/trang-chu.css` (màu chỉ trang chủ dùng nằm ở đầu tệp), `css/tin-tuc.css` |
| Banner đầu trang chủ (ba mảnh nghiêng) | Chữ, giá, ảnh: mục `Banner` trong `index.html`. Màu, cỡ ảnh: mục `Banner` trong `css/trang-chu.css`. Thời gian tự chuyển: `CHO_DAU`, `CHO_SAU` trong `js/bia.js` |
| Banner của trang Hà Nội, trang miền Bắc (ba ô cửa nghiêng, đổi ba cảnh) | Chữ: ba khối `class="tam"` đầu mỗi trang. Độ cao, cỡ ảnh: đầu tệp `css/dia-phuong.css`. Cách chuyển dùng chung `js/bia.js`, lần đầu chờ lâu hơn thì sửa `data-cho-dau`. Ảnh: `cua-*.webp` là cảnh từng nơi (khách miền Bắc chọn tỉnh nào thì ô giữa hiện `cua-<mã tỉnh>.webp`), `doi-ngu*.webp` là nhóm kỹ thuật viên đã tách nền |
| Hình ba nhân viên trên trang Hà Nội, trang miền Bắc | Khối `VUNG:BA-NGUOI` trong `internet-fpt-ha-noi.html` (sửa ở đây rồi chạy `tao-bai-viet.cmd`, trang miền Bắc tự chép). Cỡ, vị trí từng người: `.ba-nguoi` trong `css/dia-phuong.css`. Ảnh đã tách nền: `assets/anh/vung/doi-*.webp` |
| Ba ảnh văn phòng trên trang Hà Nội, trang miền Bắc | Khối `class="vp-that"` trong từng trang, kèm dòng nguồn ảnh cuối trang. Ảnh: `assets/anh/vung/chi-nhanh-*.webp`, cắt khung 5:3, rộng từ 620 điểm |
| Hiệu ứng khi rê chuột và khi bấm nút, thẻ | `css/hieu-ung.css`, các biến ở đầu tệp |
| Nút đổi nền sáng, nền tối | `js/nen-toi.js` |
| Trang tin tức: lọc theo nhóm, số bài hiện lúc đầu | `js/tin-tuc.js` |
| Nơi nhận đơn | Đầu tệp `js/form-dang-ky.js` |
| Hộp cảm ơn hiện ra khi khách gửi form xong | Chữ, ảnh, hai nút Zalo và gọi điện: khối `id="hop-cam-on"` trong `index.html`, rồi chạy `tao-bai-viet.cmd` và để trống tiêu đề. Kiểu dáng: mục `Hộp cảm ơn` trong `css/trang.css`. Giấy màu: `hopCamOn` trong `js/chung.js` |
| Mã đo lường | Đầu tệp `js/do-luong.js` |
| Khung chat SOP của FPT | Mã SOP: `MA_SOP` đầu tệp `js/chat-sop.js`. Góc đứng, màu, lời chào, ô khách phải điền, giờ tự mở: trang quản lý SOP. Độ cao trên điện thoại, cỡ khi xoay ngang: mục `Khung chat SOP` trong `css/trang.css` |
| Cách gợi ý gói theo 4 câu | Hàm `chonGoi` trong `js/chung.js` |
| Phần "Cần bao nhiêu Mbps", phần tính tiền, bảng giá | `js/trang-chu.js` |
| Thẻ gói lật, mũi tên lướt ngang, mục lục, chọn gói theo căn nhà (trang chủ và hai trang vùng dùng chung) | `js/the-goi.js` |
| Trang hiện khi khách mở địa chỉ không có trên web | `404.html`. Đường dẫn trong tệp này phải bắt đầu bằng dấu `/` |
| Tệp nào được đưa lên hosting | Đầu tệp `cong-cu/dong-goi.ps1`. Có thư mục mới cho web thì thêm tên vào `$ThuMuc` |
| Chuyển về https, địa chỉ gọn không có `.html`, nén, thời gian trình duyệt giữ ảnh | `.htaccess`. Gõ sai một chữ là cả web ngừng chạy |

## Nơi nhận đơn và mã đo lường

1. **Google Sheet: đã nối ngày 28/12/2026.** Mỗi đơn gửi cùng lúc về hai nơi: Gmail qua Web3Forms (`web3formsKey`) và Google Sheet (`endpoint`), cả hai ở đầu `js/form-dang-ky.js`. Một nơi lỗi thì nơi kia vẫn nhận. Sửa mã trong Apps Script thì triển khai phiên bản mới trên bản đang dùng, để giữ nguyên địa chỉ `/exec`. Hướng dẫn: `google-sheet/HUONG-DAN-GOOGLE-SHEET.md`, thư mục này chỉ nằm trên máy tính của chủ trang, không đưa lên GitHub.
2. **Mã đo lường: đã cài Google Tag Manager `GTM-W2RJ6QCJ` ngày 28/12/2026**, điền ở `gtmId` đầu `js/do-luong.js`, bên trong có Google Analytics `G-PJSNRP26RT`. Mã của Google chỉ nằm ở đó, đừng dán thêm vào các trang HTML. Thêm công cụ đo nào thì cài trong Tag Manager, rồi sửa đoạn cuối mục "Lưu trên máy của bạn" trong `chinh-sach-bao-mat.html` cho khớp.

## Phải nhớ

- **Khung chat SOP** chỉ hiện trên tên miền đã khai trong trang quản lý SOP, tức https://fptnetwork.vn. Mở bằng Live Server thì không thấy, không phải lỗi. Đừng dán thêm đoạn mã SOP vào các trang HTML, dán hai lần là chạy hai lần.
- **Khung chat SOP có sẵn phần chép mọi form khách gửi trên trang về hệ thống của FPT.** `js/form-dang-ky.js` đang chặn việc đó, và chính sách bảo mật đã hứa như vậy. Muốn đơn vào cả SOP thì sửa cả hai chỗ.
- **Ưu đãi có hạn, trang tự gỡ khi qua ngày.** Combo giảm 30% hoặc 30.000 FGold: hết 31/01/2027, sửa ở `UU_DAI` trong `js/goi-cuoc.js`. Quay số tivi: hết 15/01/2027, tìm `2027-01-15` trong `index.html`. Bài viết ưu đãi có dòng `Hết hạn` riêng trong `noi-dung.txt`.
- **Giá** lấy từ bảng 27 gói của trang fptservice, 38 khu vực. Hai trang không tự đồng bộ: đổi giá ở trang này thì nhớ đổi cả trang kia.
- **Sửa giá xong** thì chạy `tao-bai-viet.cmd`, để trống tiêu đề: công cụ viết lại số tiền ghi sẵn trong trang chủ, trang Hà Nội, trang miền Bắc. Gõ tay ba chỗ: ngày ở câu "Số liệu cập nhật" trong `index.html`, giá trong dòng `description` ở đầu hai trang vùng, chữ "299.000đ" nếu đổi phí hòa mạng.
- **Trang Hà Nội và miền Bắc** nằm giữa các dấu `DUNG-CHUNG` và `VUNG` là phần tự chép: thẻ gói, ưu đãi, hình căn nhà lấy từ `index.html`; phần báo giá đủ, điều khoản, giấy tờ, hình ba nhân viên của trang miền Bắc lấy từ trang Hà Nội. Sửa ở trang gốc rồi chạy `tao-bai-viet.cmd`, để trống tiêu đề.
- **Đối chiếu lại giá thì sửa ngày** ở `NGAY_GIA` trong `js/goi-cuoc.js` (phiếu báo giá lấy ngày này), và ngày ở đầu cẩm nang, đầu phần văn phòng của hai trang vùng.
- **Phí hòa mạng ở hai trang vùng** chỉ ghi "thu một lần", người tư vấn báo lúc đóng, vì mỗi khu vực một khác.
- **Cách gọi:** trong lời văn dùng "nhân viên tư vấn", không gọi tên riêng. Tên, số, email chỉ để ở chân trang.
- **Ảnh:** hai kỹ thuật viên bên tủ cáp, quầy giao dịch, văn phòng Bắc Từ Liêm và Hải Phòng lấy từ fpt.vn; văn phòng Ba Đình, Cầu Giấy, Thái Bình, Bắc Ninh lấy từ chungta.vn, báo nội bộ của FPT; nhóm bốn kỹ thuật viên ở banner lấy từ trang fptservice; hình ba nhân viên tách từ poster của TINPNC do chủ trang gửi; phong cảnh lấy từ Wikimedia Commons, tên tác giả ghi ở cuối mỗi trang. Đổi ảnh nào thì sửa dòng nguồn của ảnh đó.
- **Ảnh phải nét:** xem ảnh gốc ở cỡ thật trước, thấy rõ mặt người và chữ trên biển mới dùng. Ảnh bìa có khung cam của fpt.vn thường bị bệt, đừng cắt từ đó. Tệp ảnh cần rộng ít nhất gấp rưỡi bề rộng nó hiện trên trang, nhỏ hơn thì mờ trên màn hình laptop.
- **Bài viết** viết lại từ fpt.vn, cuối mỗi bài có tên bài gốc, ngày đăng và nguồn ảnh. Đừng xóa dòng này. Chỉ gắn link trang chủ `https://fpt.vn`, vì link của từng bài sau này có thể mất. Bài nào thiếu nguồn hoặc gắn link sâu, `tao-bai-viet.cmd` sẽ nhắc.
- **Ảnh, icon, phông, video** phải là tệp nằm trong dự án, không dùng link của web khác. `cong-cu/dong-goi.ps1` thấy link ngoài thì dừng và nêu tên tệp, web thật giữ bản cũ.
- **Địa chỉ trên web thật không có `.html`:** https://fptnetwork.vn/internet-fpt-ha-noi. Trong tệp trên máy vẫn viết `internet-fpt-ha-noi.html` để xem được bằng Live Server; `cong-cu/dong-goi.ps1` bỏ đuôi khi đưa lên, `.htaccess` lo phần máy chủ. Link cũ có `.html` tự chuyển sang link gọn. Link dán vào quảng cáo thì dùng dạng gọn.
- **Tiêu đề trang** (`<title>`) không kết thúc bằng "FPT Telecom", dễ bị hiểu là trang của công ty.
- **Không dùng trên trang chủ, trang Hà Nội, trang miền Bắc:** "lắp đặt", "lắp mạng", "chính thức", "hỗ trợ kỹ thuật", số 1800 hoặc 1900, hướng dẫn sửa lỗi mạng, so sánh với nhà mạng khác. Trang dễ bị Google từ chối khi chạy quảng cáo.
- Chính sách bảo mật hứa giữ thông tin khách tối đa 12 tháng kể từ lần liên hệ cuối. Quá hạn thì xóa trong Gmail, Google Sheet và hộp chat SOP.
- Trả trước 6 đến 12 tháng chỉ nói "có thể được áp dụng tặng camera hoặc tháng cước", vì mỗi khu vực một chính sách.
