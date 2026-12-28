// Riêng trang internet-fpt-ha-noi.html: ô chọn nơi ở có đủ 126 phường, xã Hà Nội từ 01/07/2025 (Nghị quyết 1656/NQ-UBTVQH15).
// Tệp này phải nằm giữa js/goi-cuoc.js và js/chung.js. Giá không ghi ở đây: mỗi nhóm trỏ tới một mã khu vực trong js/goi-cuoc.js.
// Mỗi nhóm: tên quận, huyện cũ; mã giá; văn phòng FPT Telecom gần nhất (data-vp trong trang); các phường, xã.
// Mỗi phường, xã: tên mới; tên cũ nhập trọn vào đó; tên cũ chỉ nhập một phần. Khách gõ tên cũ vẫn tìm ra nơi mới.
window.HA_NOI = [
  ['Quận Hoàn Kiếm cũ', 'ha-noi-noi-thanh', 'Hai Bà Trưng', [
    ['Hoàn Kiếm', 'Hàng Bạc, Hàng Bồ, Hàng Buồm, Hàng Đào, Hàng Gai, Hàng Mã, Lý Thái Tổ', 'Cửa Đông, Cửa Nam, Điện Biên, Đồng Xuân, Hàng Bông, Hàng Trống, Tràng Tiền'],
    ['Cửa Nam', 'Hàng Bài, Phan Chu Trinh, Trần Hưng Đạo', 'Nguyễn Du, Phạm Đình Hổ, Hàng Bông, Hàng Trống, Tràng Tiền']
  ]],
  ['Quận Ba Đình cũ', 'ha-noi-noi-thanh', 'Ba Đình', [
    ['Ba Đình', 'Quán Thánh, Trúc Bạch', 'Cửa Nam, Điện Biên, Đội Cấn, Kim Mã, Ngọc Hà, Cửa Đông, Đồng Xuân'],
    ['Ngọc Hà', 'Vĩnh Phúc, Liễu Giai', 'Cống Vị, Kim Mã, Ngọc Khánh, Nghĩa Đô, Đội Cấn'],
    ['Giảng Võ', '', 'Cát Linh, Láng Hạ, Ngọc Khánh, Thành Công, Cống Vị, Kim Mã']
  ]],
  ['Quận Hai Bà Trưng cũ', 'ha-noi-noi-thanh', 'Hai Bà Trưng', [
    ['Hai Bà Trưng', 'Đồng Nhân, Phố Huế', 'Bạch Đằng, Lê Đại Hành, Nguyễn Du, Thanh Nhàn, Phạm Đình Hổ'],
    ['Vĩnh Tuy', '', 'Mai Động, Thanh Lương, Vĩnh Hưng'],
    ['Bạch Mai', 'Bách Khoa, Quỳnh Mai', 'Minh Khai, Đồng Tâm, Lê Đại Hành, Phương Mai, Trương Định, Thanh Nhàn']
  ]],
  ['Quận Đống Đa cũ', 'ha-noi-noi-thanh', 'Đống Đa', [
    ['Đống Đa', 'Thịnh Quang', 'Quang Trung, Láng Hạ, Nam Đồng, Ô Chợ Dừa, Trung Liệt'],
    ['Kim Liên', 'Khương Thượng', 'Nam Đồng, Phương Liên - Trung Tự, Trung Liệt, Phương Mai, Quang Trung'],
    ['Văn Miếu - Quốc Tử Giám', 'Khâm Thiên, Thổ Quan, Văn Chương', 'Điện Biên, Hàng Bột, Cửa Nam, Lê Đại Hành, Nam Đồng, Nguyễn Du, Phương Liên - Trung Tự'],
    ['Láng', 'Láng Thượng', 'Láng Hạ, Ngọc Khánh'],
    ['Ô Chợ Dừa', '', 'Cát Linh, Điện Biên, Thành Công, Trung Liệt, Hàng Bột, Văn Miếu - Quốc Tử Giám']
  ]],
  ['Ven sông Hồng', 'ha-noi-noi-thanh', 'Hai Bà Trưng', [
    ['Hồng Hà', 'Chương Dương, Phúc Tân, Phúc Xá', 'Nhật Tân, Phú Thượng, Quảng An, Thanh Lương, Tứ Liên, Yên Phụ, Bạch Đằng']
  ]],
  ['Quận Hoàng Mai cũ', 'ha-noi-noi-thanh', 'Hoàng Mai', [
    ['Lĩnh Nam', '', 'Thanh Trì, Trần Phú, Thanh Lương'],
    ['Hoàng Mai', '', 'Giáp Bát, Hoàng Liệt, Hoàng Văn Thụ, Lĩnh Nam, Tân Mai, Thịnh Liệt, Tương Mai, Trần Phú, Vĩnh Hưng, Yên Sở'],
    ['Vĩnh Hưng', '', 'Lĩnh Nam, Thanh Trì, Vĩnh Tuy'],
    ['Tương Mai', '', 'Giáp Bát, Phương Liệt, Mai Động, Minh Khai, Đồng Tâm, Trương Định, Hoàng Văn Thụ, Tân Mai, Vĩnh Hưng'],
    ['Định Công', 'Đại Kim', 'Hoàng Liệt, Thịnh Liệt, Tân Triều, Thanh Liệt, Giáp Bát'],
    ['Hoàng Liệt', '', 'Văn Điển, Tam Hiệp, Thanh Liệt'],
    ['Yên Sở', '', 'Thịnh Liệt, Tứ Hiệp, Hoàng Liệt, Trần Phú']
  ]],
  ['Quận Thanh Xuân cũ', 'ha-noi-noi-thanh', 'Thanh Xuân', [
    ['Thanh Xuân', '', 'Nhân Chính, Thanh Xuân Bắc, Thanh Xuân Trung, Thượng Đình, Trung Hòa, Trung Văn'],
    ['Khương Đình', '', 'Hạ Đình, Khương Trung, Thanh Xuân Trung, Thượng Đình'],
    ['Phương Liệt', 'Khương Mai', 'Thịnh Liệt, Định Công, Khương Đình, Khương Trung']
  ]],
  ['Quận Cầu Giấy cũ', 'ha-noi-noi-thanh', 'Cầu Giấy', [
    ['Cầu Giấy', '', 'Dịch Vọng, Dịch Vọng Hậu, Quan Hoa, Mỹ Đình 1, Mỹ Đình 2, Yên Hòa'],
    ['Nghĩa Đô', 'Nghĩa Tân', 'Cổ Nhuế 1, Mai Dịch, Xuân La, Xuân Tảo, Dịch Vọng, Dịch Vọng Hậu, Quan Hoa'],
    ['Yên Hòa', '', 'Mễ Trì, Nhân Chính, Trung Hòa']
  ]],
  ['Quận Tây Hồ cũ', 'ha-noi-noi-thanh', 'Ba Đình', [
    ['Tây Hồ', 'Bưởi', 'Phú Thượng, Xuân La, Nhật Tân, Quảng An, Tứ Liên, Yên Phụ, Nghĩa Đô, Thụy Khuê'],
    ['Phú Thượng', '', 'Đông Ngạc, Xuân La, Xuân Đỉnh, Xuân Tảo']
  ]],
  ['Quận Bắc Từ Liêm cũ', 'ha-noi-noi-thanh', 'Bắc Từ Liêm', [
    ['Tây Tựu', '', 'Minh Khai'],
    ['Phú Diễn', '', 'Cổ Nhuế 1, Mai Dịch, Phúc Diễn'],
    ['Xuân Đỉnh', '', 'Cổ Nhuế 1, Xuân La, Xuân Tảo'],
    ['Đông Ngạc', 'Đức Thắng', 'Cổ Nhuế 2, Thụy Phương, Xuân Đỉnh'],
    ['Thượng Cát', 'Liên Mạc', 'Cổ Nhuế 2, Thụy Phương']
  ]],
  ['Quận Nam Từ Liêm cũ', 'ha-noi-noi-thanh', 'Nam Từ Liêm', [
    ['Từ Liêm', 'Cầu Diễn', 'Mễ Trì, Phú Đô, Mai Dịch, Mỹ Đình 1, Mỹ Đình 2'],
    ['Xuân Phương', 'Phương Canh', 'Đại Mỗ, Tây Mỗ, Minh Khai, Phúc Diễn'],
    ['Tây Mỗ', '', 'Đại Mỗ, Dương Nội, An Khánh'],
    ['Đại Mỗ', '', 'Dương Nội, Mộ Lao, Mễ Trì, Nhân Chính, Trung Hòa, Phú Đô, Trung Văn']
  ]],
  ['Quận Long Biên cũ', 'ha-noi-noi-thanh', 'Long Biên', [
    ['Long Biên', '', 'Cự Khối, Phúc Đồng, Thạch Bàn, Bát Tràng'],
    ['Bồ Đề', 'Ngọc Lâm', 'Đức Giang, Gia Thụy, Thượng Thanh, Ngọc Thụy, Long Biên'],
    ['Việt Hưng', '', 'Giang Biên, Phúc Đồng, Gia Thụy, Đức Giang, Thượng Thanh'],
    ['Phúc Lợi', '', 'Thạch Bàn, Cổ Bi, Giang Biên, Việt Hưng, Phúc Đồng']
  ]],
  ['Quận Hà Đông cũ', 'ha-noi-noi-thanh', 'Hà Đông', [
    ['Hà Đông', 'Phúc La, Vạn Phúc', 'Quang Trung, Đại Mỗ, Hà Cầu, La Khê, Văn Quán, Tân Triều, Mộ Lao'],
    ['Dương Nội', '', 'Phú La, Yên Nghĩa, La Phù, Đại Mỗ, La Khê'],
    ['Yên Nghĩa', '', 'Đồng Mai'],
    ['Phú Lương', 'Phú Lãm', 'Kiến Hưng, Cự Khê, Hữu Hòa'],
    ['Kiến Hưng', '', 'Phú Lương, Quang Trung, Hà Cầu, Phú La']
  ]],
  ['Huyện Thanh Trì cũ', 'ha-noi-noi-thanh', 'Thanh Trì', [
    ['Thanh Liệt', '', 'Tả Thanh Oai, Đại Kim, Thanh Xuân Bắc, Hạ Đình, Văn Quán, Tân Triều']
  ]],
  ['Huyện Chương Mỹ cũ', 'ha-noi-noi-thanh', 'Chương Mỹ', [
    ['Chương Mỹ', 'Biên Giang, Chúc Sơn, Đại Yên, Ngọc Hòa, Phụng Châu, Tiên Phương, Thụy Hương', 'Đồng Mai']
  ]],
  ['Thị xã Sơn Tây cũ', 'ha-noi-noi-thanh', 'Sơn Tây', [
    ['Sơn Tây', 'Ngô Quyền, Phú Thịnh, Viên Sơn, Đường Lâm', 'Trung Hưng, Sơn Lộc, Thanh Mỹ'],
    ['Tùng Thiện', 'Xuân Khanh, Trung Sơn Trầm, Xuân Sơn', 'Trung Hưng, Sơn Lộc, Thanh Mỹ']
  ]],
  ['Huyện Thanh Trì cũ', 'ha-noi-ngoai-thanh', 'Thanh Trì', [
    ['Thanh Trì', 'Yên Mỹ', 'Văn Điển, Ngũ Hiệp, Vĩnh Quỳnh, Tứ Hiệp, Yên Sở'],
    ['Đại Thanh', '', 'Tam Hiệp, Hữu Hòa, Kiến Hưng, Văn Điển, Tả Thanh Oai, Vĩnh Quỳnh'],
    ['Nam Phù', 'Vạn Phúc, Đông Mỹ', 'Liên Ninh, Ninh Sở, Ngũ Hiệp, Yên Mỹ, Duyên Hà'],
    ['Ngọc Hồi', '', 'Duyên Thái, Đại Áng, Khánh Hà, Liên Ninh']
  ]],
  ['Huyện Thường Tín cũ', 'ha-noi-ngoai-thanh', 'Thường Tín', [
    ['Thượng Phúc', 'Tân Minh, Dũng Tiến, Quất Động, Nghiêm Xuyên, Nguyễn Trãi', ''],
    ['Thường Tín', 'Tiền Phong, Hiền Giang, Hòa Bình, Nhị Khê, Văn Bình, Văn Phú', 'Đại Áng, Khánh Hà'],
    ['Chương Dương', 'Lê Lợi, Thắng Lợi, Tự Nhiên', 'Tô Hiệu, Vạn Nhất'],
    ['Hồng Vân', 'Hà Hồi, Liên Phương, Vân Tảo', 'Duyên Thái, Ninh Sở, Đông Mỹ']
  ]],
  ['Huyện Phú Xuyên cũ', 'ha-noi-ngoai-thanh', 'Phú Xuyên', [
    ['Phú Xuyên', 'Phú Minh, Hồng Thái, Minh Cường, Nam Phong, Nam Tiến, Quang Hà, Văn Tự', 'Tô Hiệu, Vạn Nhất'],
    ['Phượng Dực', 'Hoàng Long, Hồng Minh, Phú Túc, Văn Hoàng', ''],
    ['Chuyên Mỹ', 'Tân Dân, Châu Can, Phú Yên, Vân Từ', ''],
    ['Đại Xuyên', 'Bạch Hạ, Khai Thái, Minh Tân, Phúc Tiến, Quang Lãng, Tri Thủy', '']
  ]],
  ['Huyện Thanh Oai cũ', 'ha-noi-ngoai-thanh', 'Thanh Oai', [
    ['Thanh Oai', 'Kim Bài, Đỗ Động, Kim An, Phương Trung, Thanh Mai', 'Kim Thư'],
    ['Bình Minh', 'Bích Hòa, Cao Viên, Thanh Cao', 'Lam Điền, Cự Khê, Phú Lương'],
    ['Tam Hưng', 'Mỹ Hưng, Thanh Thùy, Thanh Văn', ''],
    ['Dân Hòa', 'Cao Xuân Dương, Hồng Dương, Liên Châu, Tân Ước', '']
  ]],
  ['Huyện Ứng Hòa cũ', 'ha-noi-ngoai-thanh', 'Ứng Hòa', [
    ['Vân Đình', 'Cao Sơn Tiến, Phương Tú, Tảo Dương Văn', ''],
    ['Ứng Thiên', 'Hoa Viên, Liên Bạt, Quảng Phú Cầu, Trường Thịnh', ''],
    ['Hòa Xá', 'Hòa Phú, Thái Hòa, Bình Lưu Quang, Phù Lưu', ''],
    ['Ứng Hòa', 'Đại Cường, Đại Hùng, Đông Lỗ, Đồng Tân, Kim Đường, Minh Đức, Trầm Lộng, Trung Tú', '']
  ]],
  ['Huyện Mỹ Đức cũ', 'ha-noi-ngoai-thanh', 'Mỹ Đức', [
    ['Mỹ Đức', 'Đại Nghĩa, An Phú, Đại Hưng, Hợp Thanh, Phù Lưu Tế', ''],
    ['Hồng Sơn', 'Phùng Xá, An Mỹ, Hợp Tiến, Lê Thanh, Xuy Xá', ''],
    ['Phúc Sơn', 'Mỹ Xuyên, Phúc Lâm, Thượng Lâm, Tuy Lai, Đồng Tâm', ''],
    ['Hương Sơn', 'An Tiến, Hùng Tiến, Vạn Tín', '']
  ]],
  ['Huyện Chương Mỹ cũ', 'ha-noi-ngoai-thanh', 'Chương Mỹ', [
    ['Phú Nghĩa', 'Đông Phương Yên, Đông Sơn, Thanh Bình, Trung Hòa, Trường Yên', ''],
    ['Xuân Mai', 'Nam Phương Tiến, Thủy Xuân Tiên', 'Tân Tiến'],
    ['Trần Phú', 'Hoàng Văn Thụ, Hữu Văn, Mỹ Lương', 'Đồng Tâm, Tân Tiến'],
    ['Hòa Phú', 'Đồng Lạc, Hồng Phú, Thượng Vực, Văn Võ', 'Kim Thư'],
    ['Quảng Bị', 'Hoàng Diệu, Hợp Đồng, Tốt Động', 'Lam Điền']
  ]],
  ['Huyện Ba Vì cũ', 'ha-noi-ngoai-thanh', 'Ba Vì', [
    ['Minh Châu', '', ''],
    ['Quảng Oai', 'Cam Thượng, Đông Quang, Tiên Phong, Thụy An', 'Tây Đằng, Chu Minh'],
    ['Vật Lại', 'Thái Hòa, Phú Sơn, Đồng Thái, Phú Châu', ''],
    ['Cổ Đô', 'Phú Cường, Phong Vân, Phú Hồng, Phú Đông, Vạn Thắng', ''],
    ['Bất Bạt', 'Thuần Mỹ, Tòng Bạt, Sơn Đà', 'Cẩm Lĩnh, Minh Quang'],
    ['Suối Hai', 'Ba Trại, Tản Lĩnh', 'Thụy An, Cẩm Lĩnh'],
    ['Ba Vì', 'Khánh Thượng', 'Minh Quang'],
    ['Yên Bài', 'Vân Hòa', 'Thạch Hòa']
  ]],
  ['Thị xã Sơn Tây cũ', 'ha-noi-ngoai-thanh', 'Sơn Tây', [
    ['Đoài Phương', 'Kim Sơn, Sơn Đông', 'Cổ Đông']
  ]],
  ['Huyện Phúc Thọ cũ', 'ha-noi-ngoai-thanh', 'Phúc Thọ', [
    ['Phúc Thọ', 'Long Thượng, Phúc Hòa, Phụng Thượng, Tích Lộc, Trạch Mỹ Lộc', ''],
    ['Phúc Lộc', 'Nam Hà, Sen Phương, Vân Phúc, Võng Xuyên, Xuân Đình', ''],
    ['Hát Môn', 'Tam Hiệp, Hiệp Thuận, Liên Hiệp, Ngọc Tảo, Tam Thuấn, Thanh Đa', '']
  ]],
  ['Huyện Thạch Thất cũ', 'ha-noi-ngoai-thanh', 'Thạch Thất', [
    ['Thạch Thất', 'Liên Quan, Cẩm Yên, Đại Đồng, Kim Quan, Lại Thượng, Phú Kim', ''],
    ['Hạ Bằng', 'Cần Kiệm, Đồng Trúc', 'Bình Yên, Tân Xã'],
    ['Tây Phương', 'Phùng Xá, Hương Ngải, Lam Sơn, Thạch Xá', 'Quang Trung'],
    ['Hòa Lạc', '', 'Tiến Xuân, Thạch Hòa, Cổ Đông, Bình Yên, Hạ Bằng, Tân Xã'],
    ['Yên Xuân', 'Đông Xuân, Yên Bình, Yên Trung', 'Tiến Xuân, Thạch Hòa']
  ]],
  ['Huyện Quốc Oai cũ', 'ha-noi-ngoai-thanh', 'Quốc Oai', [
    ['Quốc Oai', 'Thạch Thán, Sài Sơn', 'Phượng Sơn'],
    ['Hưng Đạo', 'Cộng Hòa, Đồng Quang', ''],
    ['Kiều Phú', 'Cấn Hữu, Liệp Nghĩa, Tuyết Nghĩa', 'Ngọc Liệp, Quang Trung, Ngọc Mỹ'],
    ['Phú Cát', 'Đông Yên, Hòa Thạch, Phú Mãn', '']
  ]],
  ['Huyện Hoài Đức cũ', 'ha-noi-ngoai-thanh', 'Hoài Đức', [
    ['Hoài Đức', 'Trạm Trôi, Di Trạch, Đức Giang, Đức Thượng', 'Kim Chung'],
    ['Dương Hòa', 'Cát Quế, Dương Liễu, Đắc Sở, Minh Khai, Yên Sở', ''],
    ['Sơn Đồng', 'Lại Yên, Tiền Yên', 'An Khánh, Song Phương, Vân Côn, Vân Canh'],
    ['An Khánh', 'Đông La', 'Dương Nội, La Phù, Song Phương, Vân Côn, An Thượng']
  ]],
  ['Huyện Đan Phượng cũ', 'ha-noi-ngoai-thanh', 'Đan Phượng', [
    ['Đan Phượng', 'Phùng, Đồng Tháp, Song Phượng, Thượng Mỗ', ''],
    ['Ô Diên', 'Hạ Mỗ, Tân Hội, Liên Hà, Hồng Hà, Liên Hồng, Liên Trung', 'Tây Tựu, Tân Lập'],
    ['Liên Minh', 'Phương Đình, Trung Châu, Thọ Xuân, Thọ An', '']
  ]],
  ['Huyện Gia Lâm cũ', 'ha-noi-ngoai-thanh', 'Gia Lâm', [
    ['Gia Lâm', 'Dương Xá, Kiêu Kỵ, Trâu Quỳ', 'Thạch Bàn, Phú Sơn, Cổ Bi, Đa Tốn'],
    ['Thuận An', 'Dương Quang, Lệ Chi, Đặng Xá', 'Phú Sơn'],
    ['Bát Tràng', 'Kim Đức', 'Cự Khối, Thạch Bàn, Trâu Quỳ, Đa Tốn'],
    ['Phù Đổng', 'Yên Viên, Ninh Hiệp, Thiên Đức, Yên Thường', 'Cổ Bi, Đặng Xá']
  ]],
  ['Huyện Đông Anh cũ', 'ha-noi-ngoai-thanh', 'Đông Anh', [
    ['Thư Lâm', 'Thụy Lâm, Vân Hà, Xuân Nộn', 'Đông Anh, Liên Hà, Dục Tú, Nguyên Khê, Uy Nỗ, Việt Hùng'],
    ['Đông Anh', 'Cổ Loa, Đông Hội, Mai Lâm', 'Tàm Xá, Tiên Dương, Vĩnh Ngọc, Xuân Canh, Liên Hà, Dục Tú, Uy Nỗ, Việt Hùng'],
    ['Phúc Thịnh', 'Bắc Hồng, Nam Hồng, Vân Nội', 'Nguyên Khê, Xuân Nộn, Tiên Dương, Đông Anh'],
    ['Thiên Lộc', 'Võng La, Kim Chung, Đại Mạch, Kim Nỗ', ''],
    ['Vĩnh Thanh', '', 'Tàm Xá, Xuân Canh, Vĩnh Ngọc, Kim Chung, Hải Bối, Kim Nỗ']
  ]],
  ['Huyện Mê Linh cũ', 'ha-noi-ngoai-thanh', 'Mê Linh', [
    ['Mê Linh', 'Tráng Việt', 'Tiền Phong, Văn Khê, Liên Hà, Liên Hồng, Liên Trung, Đại Mạch'],
    ['Yên Lãng', 'Chu Phan, Hoàng Kim, Liên Mạc', 'Thạch Đà, Tiến Thịnh, Trung Châu, Thọ Xuân, Thọ An, Hồng Hà'],
    ['Tiến Thắng', 'Tam Đồng, Tự Lập', 'Đại Thịnh, Kim Hoa, Thanh Lâm, Văn Khê, Thạch Đà'],
    ['Quang Minh', 'Chi Đông', 'Mê Linh, Tiền Phong, Đại Thịnh, Kim Hoa, Thanh Lâm']
  ]],
  ['Huyện Sóc Sơn cũ', 'ha-noi-ngoai-thanh', 'Sóc Sơn', [
    ['Sóc Sơn', 'Tân Minh, Đông Xuân, Phù Lỗ, Phù Linh, Tiên Dược, Mai Đình', ''],
    ['Đa Phúc', 'Bắc Phú, Đức Hòa, Kim Lũ, Tân Hưng, Việt Long, Xuân Giang, Xuân Thu', ''],
    ['Nội Bài', 'Phú Cường, Hiền Ninh, Thanh Xuân', 'Mai Đình, Phú Minh, Quang Tiến'],
    ['Trung Giã', 'Bắc Sơn, Hồng Kỳ, Nam Sơn', ''],
    ['Kim Anh', 'Tân Dân, Minh Phú, Minh Trí', '']
  ]]
];

// Mỗi phường, xã là một lựa chọn "mã giá|tên". js/chung.js tra giá theo phần trước dấu gạch đứng.
(() => {
  const noi = new Map(), tach = chu => chu ? chu.split(', ') : [];
  window.HA_NOI.forEach(([nhom, ma, vanPhong, ds]) => ds.forEach(([ten, tron, motPhan]) => {
    noi.set(ma + '|' + ten, { nhom, vanPhong, ten: (ma === 'ha-noi-noi-thanh' ? 'Phường ' : 'Xã ') + ten, tron: tach(tron), motPhan: tach(motPhan) });
  }));
  const xaXuanMai = noi.get('ha-noi-ngoai-thanh|Xuân Mai');
  if (xaXuanMai) xaXuanMai.vanPhong = 'Xuân Mai'; // xã này có văn phòng riêng, khác các xã khác của huyện Chương Mỹ cũ
  window.NOI_O = noi;
  // Mục đầu là nơi trang mở sẵn. Đổi thứ tự hai mục này thì đổi cả $NoiMacDinh trong cong-cu/tao-bai-viet.ps1 rồi chạy tao-bai-viet.cmd.
  window.KHU_VUC = [['ha-noi-ngoai-thanh', 'Hà Nội, xã'], ['ha-noi-noi-thanh', 'Hà Nội, phường'], ...[...noi].map(([ma, n]) => [ma, n.ten + ', Hà Nội'])];
  window.CHON_VUNG = {
    ngan: { 'ha-noi-noi-thanh': 'Hà Nội' }, // tên ngắn cho ô nhỏ ở đầu trang
    ten: 'Bạn ở phường, xã nào?', tim: 'Gõ tên phường, xã mới hoặc cũ',
    loi: 'Giá chỉ khác nhau giữa phường và xã. Gõ tên cũ như “Mỹ Đình” cũng tìm ra.',
    het: 'Không thấy nơi này ở Hà Nội. Bạn chọn “Hà Nội, xã” hoặc “Hà Nội, phường”, người tư vấn sẽ tra đúng địa chỉ khi gọi lại.',
    nhom: ds => [['', ds.slice(0, 2), 'luoi'], ...[...new Set(window.HA_NOI.map(n => n[0]))].map(ten => [ten, ds.filter(x => noi.get(x.value)?.nhom === ten)])],
    dong: (x, thapNhat) => {
      const n = noi.get(x.value);
      if (!n) return { ten: x.text, phu: 'Chưa rõ tên mới', gia: 'từ ' + thapNhat(x.value), khac: [] };
      const gom = n.tron.slice(0, 3).join(', ');
      return { ten: n.ten, phu: gom ? 'gồm ' + gom + (n.tron.length > 3 ? '…' : '') : '', tim: n.nhom, khac: [...n.tron.map(t => [t + ' cũ', t]), ...n.motPhan.map(t => ['một phần ' + t + ' cũ', t])] };
    }
  };
})();
