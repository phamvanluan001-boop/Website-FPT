// BẢNG GIÁ. Sửa giá ở đây, cả trang tự đổi theo: thẻ gói, bảng giá, phần tính tiền, gợi ý gói, danh sách trong form.
// Sửa xong chạy tao-bai-viet.cmd, để trống tiêu đề: số tiền ghi sẵn trong mọi trang được viết lại theo bảng này.
// Nguồn: bảng giá 27 gói, cập nhật 25/12/2026. Đơn vị: đồng mỗi tháng, đã gồm VAT, chưa gồm phí hòa mạng.
// 'toan-quoc' là giá chung. Khu vực nào khác giá chung mới phải ghi thêm. Ghi 0 thì trang hiện "Liên hệ".
// xuong, len: tốc độ tải xuống, tải lên, tính bằng Mbps.
window.NGAY_GIA = '28/12/2026'; // ngày đối chiếu giá gần nhất, hiện trên phiếu báo giá ở trang Hà Nội và miền Bắc
window.PHI_HOA_MANG = 299000; // thu một lần. Đổi số này thì tìm và thay luôn chữ "299.000đ" trong index.html và hai trang vùng
window.GOI_CUOC = {
  // Combo truyền hình
  'combo-giga': { ten: 'Combo Giga V.VIP', nhom: 'combo', xuong: 300, len: 300, gia: { 'toan-quoc': 220000, 'ha-noi-noi-thanh': 0, 'tp-hcm-noi-thanh': 0 } },
  'combo-sky': { ten: 'Combo Sky V.VIP', nhom: 'combo', xuong: 1000, len: 300, gia: { 'toan-quoc': 239000, 'ha-noi-noi-thanh': 269000, 'tp-hcm-noi-thanh': 269000 } },
  'combo-meta': { ten: 'Combo Meta V.VIP', nhom: 'combo', xuong: 1000, len: 1000, gia: { 'toan-quoc': 339000, 'ha-noi-noi-thanh': 369000, 'tp-hcm-noi-thanh': 369000 } },
  'combo-speedx1': { ten: 'Combo SpeedX1 V.VIP', nhom: 'combo', xuong: 1000, len: 1000, gia: { 'toan-quoc': 369000 } },
  'combo-speedx2': { ten: 'Combo SpeedX2 V.VIP', nhom: 'combo', xuong: 2000, len: 2000, gia: { 'toan-quoc': 1084000 } },
  'combo-speedx10': { ten: 'Combo SpeedX10 V.VIP', nhom: 'combo', xuong: 10000, len: 10000, gia: { 'toan-quoc': 1684000 } },
  // Internet cá nhân, gia đình
  'giga': { ten: 'Internet Giga', nhom: 'net', xuong: 300, len: 300, gia: { 'toan-quoc': 195000, 'ha-noi-noi-thanh': 255000, 'ha-noi-ngoai-thanh': 200000, 'tp-hcm-noi-thanh': 255000, 'tp-hcm-ngoai-thanh': 200000 } },
  'sky': { ten: 'Internet Sky', nhom: 'net', xuong: 1000, len: 300, gia: { 'toan-quoc': 195000, 'ha-noi-noi-thanh': 260000, 'ha-noi-ngoai-thanh': 215000, 'quang-tri': 200000, 'quang-ngai': 200000, 'gia-lai': 200000, 'khanh-hoa': 200000, 'tp-hcm-noi-thanh': 265000, 'tp-hcm-ngoai-thanh': 205000 } },
  'giga-f1': { ten: 'Internet Giga F1', nhom: 'net', xuong: 300, len: 300, gia: { 'toan-quoc': 205000, 'ha-noi-noi-thanh': 275000, 'ha-noi-ngoai-thanh': 220000, 'quang-ninh': 215000, 'tp-hcm-noi-thanh': 275000, 'tp-hcm-ngoai-thanh': 220000 } },
  'sky-f1': { ten: 'Internet Sky F1', nhom: 'net', xuong: 1000, len: 300, gia: { 'toan-quoc': 210000, 'ha-noi-noi-thanh': 260000, 'ha-noi-ngoai-thanh': 235000, 'quang-ninh': 215000, 'hai-phong': 215000, 'hung-yen': 205000, 'ninh-binh': 205000, 'thanh-hoa': 205000, 'nghe-an': 205000, 'ha-tinh': 205000, 'da-nang': 225000, 'lam-dong': 215000, 'dong-nai': 225000, 'tp-hcm-noi-thanh': 285000, 'tp-hcm-ngoai-thanh': 225000, 'binh-duong': 225000, 'tay-ninh': 215000, 'dong-thap': 225000, 'vinh-long': 225000, 'an-giang': 225000, 'can-tho': 225000, 'ca-mau': 225000 } },
  'sky-f2': { ten: 'Internet Sky F2', nhom: 'net', xuong: 1000, len: 300, gia: { 'toan-quoc': 230000, 'ha-noi-noi-thanh': 280000, 'ha-noi-ngoai-thanh': 255000, 'quang-ninh': 235000, 'hai-phong': 235000, 'hung-yen': 225000, 'ninh-binh': 225000, 'thanh-hoa': 225000, 'nghe-an': 225000, 'ha-tinh': 225000, 'da-nang': 245000, 'lam-dong': 235000, 'dong-nai': 245000, 'tp-hcm-noi-thanh': 305000, 'tp-hcm-ngoai-thanh': 245000, 'binh-duong': 245000, 'tay-ninh': 235000, 'dong-thap': 245000, 'vinh-long': 245000, 'an-giang': 245000, 'can-tho': 245000, 'ca-mau': 245000 } },
  'meta': { ten: 'Internet Meta', nhom: 'net', xuong: 1000, len: 1000, gia: { 'toan-quoc': 295000, 'ha-noi-noi-thanh': 350000, 'ha-noi-ngoai-thanh': 350000, 'dien-bien': 305000, 'lai-chau': 305000, 'son-la': 305000, 'hung-yen': 305000, 'ninh-binh': 305000, 'thanh-hoa': 305000, 'nghe-an': 305000, 'ha-tinh': 305000, 'quang-tri': 330000, 'quang-ngai': 330000, 'gia-lai': 330000, 'tp-hcm-noi-thanh': 345000, 'tp-hcm-ngoai-thanh': 300000, 'binh-duong': 330000, 'tay-ninh': 300000 } },
  'meta-f1': { ten: 'Internet Meta F1', nhom: 'net', xuong: 1000, len: 1000, gia: { 'toan-quoc': 315000, 'ha-noi-noi-thanh': 370000, 'ha-noi-ngoai-thanh': 370000, 'dien-bien': 325000, 'lai-chau': 325000, 'son-la': 325000, 'hung-yen': 325000, 'ninh-binh': 325000, 'thanh-hoa': 325000, 'nghe-an': 325000, 'ha-tinh': 325000, 'quang-tri': 350000, 'quang-ngai': 350000, 'gia-lai': 350000, 'tp-hcm-noi-thanh': 365000, 'tp-hcm-ngoai-thanh': 320000, 'binh-duong': 350000, 'tay-ninh': 320000 } },
  'f-game': { ten: 'Internet F-Game', nhom: 'net', xuong: 1000, len: 300, gia: { 'toan-quoc': 265000, 'ha-noi-noi-thanh': 270000, 'ha-noi-ngoai-thanh': 245000, 'cao-bang': 235000, 'tuyen-quang': 235000, 'dien-bien': 235000, 'lai-chau': 235000, 'son-la': 235000, 'lao-cai': 235000, 'thai-nguyen': 235000, 'lang-son': 235000, 'quang-ninh': 235000, 'bac-ninh': 235000, 'phu-tho': 235000, 'hai-phong': 230000, 'hung-yen': 235000, 'ninh-binh': 235000, 'thanh-hoa': 235000, 'nghe-an': 235000, 'ha-tinh': 235000, 'quang-tri': 240000, 'hue': 240000, 'da-nang': 240000, 'quang-ngai': 240000, 'gia-lai': 240000, 'khanh-hoa': 240000, 'dak-lak': 240000, 'lam-dong': 250000, 'dong-nai': 225000, 'tp-hcm-noi-thanh': 315000, 'binh-duong': 229000, 'tay-ninh': 250000 } },
  // WiFi 7
  'combo-speedx1-f1': { ten: 'Combo SpeedX1 F1 V.VIP', nhom: 'wifi7', xuong: 1000, len: 1000, gia: { 'toan-quoc': 399000 } },
  'speedx1': { ten: 'Gói SpeedX1', nhom: 'wifi7', xuong: 1000, len: 1000, gia: { 'toan-quoc': 350000 } },
  'speedx1-f1': { ten: 'Gói SpeedX1 F1', nhom: 'wifi7', xuong: 1000, len: 1000, gia: { 'toan-quoc': 380000 } },
  // Doanh nghiệp, cửa hàng
  'super-300biz': { ten: 'Super 300Biz', nhom: 'dn', xuong: 300, len: 300, gia: { 'toan-quoc': 450000 } },
  'super-300biz-plus': { ten: 'Super 300Biz Plus', nhom: 'dn', xuong: 300, len: 300, gia: { 'toan-quoc': 750000 } },
  'super-500biz': { ten: 'Super 500Biz', nhom: 'dn', xuong: 500, len: 500, gia: { 'toan-quoc': 1400000 } },
  'super-500biz-plus': { ten: 'Super 500Biz Plus', nhom: 'dn', xuong: 500, len: 500, gia: { 'toan-quoc': 1700000 } },
  'super-600biz': { ten: 'Super 600Biz', nhom: 'dn', xuong: 600, len: 600, gia: { 'toan-quoc': 2500000 } },
  'super-600biz-plus': { ten: 'Super 600Biz Plus', nhom: 'dn', xuong: 600, len: 600, gia: { 'toan-quoc': 2800000 } },
  'super-800biz': { ten: 'Super 800Biz', nhom: 'dn', xuong: 800, len: 800, gia: { 'toan-quoc': 3400000 } },
  'super-800biz-plus': { ten: 'Super 800Biz Plus', nhom: 'dn', xuong: 800, len: 800, gia: { 'toan-quoc': 3700000 } },
  'lux500': { ten: 'Lux500', nhom: 'dn', xuong: 500, len: 500, gia: { 'toan-quoc': 800000 } },
  'lux800': { ten: 'Lux800', nhom: 'dn', xuong: 800, len: 800, gia: { 'toan-quoc': 1000000 } },
  // Camera (giá mua một lần)
  'camera-play-4': { ten: 'Camera FPT Play 4', nhom: 'camera', gia: { 'toan-quoc': 400000 } },
  'camera-iq4s': { ten: 'Camera FPT IQ4S', nhom: 'camera', gia: { 'toan-quoc': 400000 } },
  'camera-3-trong-ngoai': { ten: 'Combo 3 camera: 2 trong nhà, 1 ngoài trời', nhom: 'camera', gia: { 'toan-quoc': 999000 } },
  'camera-3-trong-nha': { ten: 'Combo 3 camera trong nhà', nhom: 'camera', gia: { 'toan-quoc': 999000 } },
  'camera-3-ngoai-troi': { ten: 'Combo 3 camera ngoài trời', nhom: 'camera', gia: { 'toan-quoc': 999000 } }
};

// Khu vực trong ô chọn vị trí. Tỉnh đã sáp nhập thì ghi kèm tên cũ để khách dễ tìm.
window.KHU_VUC = [
  ['toan-quoc', 'Toàn quốc'],
  ['ha-noi-noi-thanh', 'Hà Nội, phường'], ['ha-noi-ngoai-thanh', 'Hà Nội, xã'],
  ['tp-hcm-noi-thanh', 'TP.HCM, phường'], ['tp-hcm-ngoai-thanh', 'TP.HCM, xã'], ['binh-duong', 'TP.HCM (Bình Dương cũ)'],
  ['an-giang', 'An Giang (Kiên Giang cũ)'], ['bac-ninh', 'Bắc Ninh (Bắc Giang cũ)'], ['ca-mau', 'Cà Mau (Bạc Liêu cũ)'],
  ['can-tho', 'Cần Thơ (Hậu Giang, Sóc Trăng cũ)'], ['cao-bang', 'Cao Bằng'], ['da-nang', 'Đà Nẵng (Quảng Nam cũ)'],
  ['dak-lak', 'Đắk Lắk (Phú Yên cũ)'], ['dien-bien', 'Điện Biên'], ['dong-nai', 'Đồng Nai (Bình Phước cũ)'],
  ['dong-thap', 'Đồng Tháp (Tiền Giang cũ)'], ['gia-lai', 'Gia Lai (Bình Định cũ)'], ['ha-tinh', 'Hà Tĩnh'],
  ['hai-phong', 'Hải Phòng (Hải Dương cũ)'], ['hue', 'Huế'], ['hung-yen', 'Hưng Yên (Thái Bình cũ)'],
  ['khanh-hoa', 'Khánh Hòa (Ninh Thuận cũ)'], ['lai-chau', 'Lai Châu'], ['lam-dong', 'Lâm Đồng (Đắk Nông, Bình Thuận cũ)'],
  ['lang-son', 'Lạng Sơn'], ['lao-cai', 'Lào Cai (Yên Bái cũ)'], ['nghe-an', 'Nghệ An'],
  ['ninh-binh', 'Ninh Bình (Nam Định, Hà Nam cũ)'], ['phu-tho', 'Phú Thọ (Vĩnh Phúc, Hòa Bình cũ)'], ['quang-ngai', 'Quảng Ngãi (Kon Tum cũ)'],
  ['quang-ninh', 'Quảng Ninh'], ['quang-tri', 'Quảng Trị (Quảng Bình cũ)'], ['son-la', 'Sơn La'],
  ['tay-ninh', 'Tây Ninh (Long An cũ)'], ['thai-nguyen', 'Thái Nguyên (Bắc Kạn cũ)'], ['thanh-hoa', 'Thanh Hóa'],
  ['tuyen-quang', 'Tuyên Quang (Hà Giang cũ)'], ['vinh-long', 'Vĩnh Long (Bến Tre, Trà Vinh cũ)']
];

// Tên khách hay gõ khi tìm khu vực mà không có trong tên ở trên: thành phố thuộc tỉnh, tên gọi quen.
window.TEN_KHAC = {
  'ha-noi-noi-thanh': ['HN'], 'ha-noi-ngoai-thanh': ['HN'],
  'tp-hcm-noi-thanh': ['Sài Gòn', 'Hồ Chí Minh', 'SG'], 'tp-hcm-ngoai-thanh': ['Sài Gòn', 'Hồ Chí Minh', 'SG'],
  'binh-duong': ['Thủ Dầu Một', 'Dĩ An', 'Thuận An'], 'an-giang': ['Long Xuyên', 'Rạch Giá', 'Phú Quốc'], 'da-nang': ['Hội An', 'Tam Kỳ'],
  'dak-lak': ['Buôn Ma Thuột', 'Tuy Hòa'], 'dong-nai': ['Biên Hòa', 'Long Khánh'], 'dong-thap': ['Mỹ Tho', 'Cao Lãnh', 'Sa Đéc'],
  'gia-lai': ['Pleiku', 'Quy Nhơn'], 'hue': ['Thừa Thiên Huế'], 'khanh-hoa': ['Nha Trang', 'Cam Ranh', 'Phan Rang'],
  'lam-dong': ['Đà Lạt', 'Bảo Lộc', 'Phan Thiết', 'Gia Nghĩa'], 'nghe-an': ['Vinh'], 'quang-tri': ['Đông Hà', 'Đồng Hới'], 'tay-ninh': ['Tân An'],
  'hai-phong': ['Thủy Nguyên', 'Đồ Sơn', 'Kiến An', 'Cát Bà', 'Chí Linh', 'Kinh Môn'], 'quang-ninh': ['Hạ Long', 'Móng Cái', 'Cẩm Phả', 'Uông Bí', 'Đông Triều', 'Quảng Yên'],
  'bac-ninh': ['Từ Sơn', 'Thuận Thành', 'Quế Võ', 'Việt Yên', 'Hiệp Hòa'], 'hung-yen': ['Mỹ Hào', 'Phố Nối', 'Văn Giang', 'Phố Hiến'], 'ninh-binh': ['Tam Điệp', 'Phủ Lý', 'Duy Tiên', 'Ý Yên'],
  'phu-tho': ['Việt Trì', 'Vĩnh Yên', 'Phúc Yên', 'Lương Sơn'], 'thai-nguyen': ['Sông Công', 'Phổ Yên', 'Đại Từ'], 'tuyen-quang': ['Đồng Văn', 'Mèo Vạc', 'Sơn Dương'],
  'lao-cai': ['Sa Pa', 'Nghĩa Lộ', 'Bảo Thắng'], 'lang-son': ['Đồng Đăng', 'Hữu Lũng', 'Lộc Bình'], 'son-la': ['Mộc Châu', 'Mai Sơn'], 'dien-bien': ['Điện Biên Phủ', 'Mường Lay']
};

// Ưu đãi cho các gói combo. Qua ngày "den" thì mọi chỗ nhắc ưu đãi tự ẩn, chữ ngày trên trang cũng lấy từ đây.
window.UU_DAI = { giam: 0.3, den: '2027-01-31' };
