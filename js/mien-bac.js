// Riêng trang internet-fpt-mien-bac.html: ô chọn nơi ở chỉ còn 14 tỉnh, thành miền Bắc ngoài Hà Nội.
// Tệp này phải nằm giữa js/goi-cuoc.js và js/chung.js. Giá lấy từ js/goi-cuoc.js.
(() => {
  const TINH = ['hai-phong', 'quang-ninh', 'bac-ninh', 'hung-yen', 'ninh-binh', 'phu-tho', 'thai-nguyen', 'tuyen-quang', 'lao-cai', 'lang-son', 'cao-bang', 'son-la', 'dien-bien', 'lai-chau'];
  // Khách chưa chọn tỉnh thì xem giá thấp nhất trong 14 tỉnh, thành. Gói nào mỗi nơi một giá thì trang tự thêm chữ "từ".
  window.GIA_TU = {};
  Object.entries(window.GOI_CUOC).forEach(([ma, goi]) => {
    const cac = TINH.map(t => goi.gia[t] ?? goi.gia['toan-quoc']).filter(Boolean);
    goi.gia['mien-bac'] = cac.length ? Math.min(...cac) : 0;
    window.GIA_TU[ma] = Math.max(...cac) > Math.min(...cac);
  });
  const ten = Object.fromEntries(window.KHU_VUC);
  window.KHU_VUC = [['mien-bac', 'Các tỉnh miền Bắc'], ...TINH.map(t => [t, ten[t]])];
  window.CHON_VUNG = {
    ngan: { 'mien-bac': 'Miền Bắc' }, // tên ngắn cho ô nhỏ ở đầu trang
    ten: 'Bạn ở tỉnh, thành nào?', tim: 'Tìm tỉnh, thành phố, tên cũ', loi: 'Giá ghi kèm là cước Internet thấp nhất mỗi tháng.',
    het: 'Trang này dành cho 14 tỉnh, thành miền Bắc ngoài Hà Nội. Nơi khác, mời bạn xem giá ở trang chủ.',
    nhom: ds => [['', ds.slice(0, 1)], ['Đồng bằng và ven biển', ds.slice(1, 6)], ['Trung du và miền núi', ds.slice(6)]],
    dong: (x, thapNhat) => {
      const [, noi, cu] = x.text.match(/^(.*?)(?: \((.*)\))?$/);
      return { ten: noi, phu: cu ? 'gồm ' + cu : x.value === 'mien-bac' ? 'Chưa chọn thì xem giá từ' : '', gia: thapNhat(x.value), khac: window.TEN_KHAC[x.value] || [] };
    }
  };
})();
