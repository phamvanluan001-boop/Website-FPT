// Riêng tin-tuc.html: lọc bài theo nhóm và nút "Xem thêm bài".
// Nhóm nằm trong địa chỉ (tin-tuc.html#wifi) nên bấm Quay lại, gửi liên kết cho người khác đều đúng nhóm.
// Danh sách bài do tao-bai-viet.cmd ghi sẵn vào trang, tệp này chỉ ẩn, hiện.
(() => {
  'use strict';
  const { $, $$ } = window.TRANG;
  const MOI_LAN = 12, LE = 4; // còn dưới 4 bài thì hiện luôn, khỏi bắt khách bấm thêm một lần
  const bai = $$('[data-luoi] .tin-the'), tab = $$('.nhom-tin a'), them = $('[data-them]');
  const h1 = $('#t-tin'), loi = $('[data-loi-nhom]'), muc = $('[data-muc-dang-xem]'), bao = $('[data-dem]');
  const macDinh = { ten: h1.textContent, loi: loi.textContent, muc: muc.textContent };
  let ds = bai, dangHien = 0;

  function ve(den) {
    if (ds.length - den < LE) den = ds.length;
    const moi = ds.slice(dangHien, den);
    bai.forEach(b => { b.hidden = true; });
    ds.forEach((b, i) => { b.hidden = i >= den; });
    them.hidden = den >= ds.length;
    dangHien = den;
    bao.textContent = `Đang hiện ${den} trong ${ds.length} bài`;
    return moi;
  }

  function chonNhom() {
    const chon = tab.find(t => t.hash === location.hash) || tab[0], nhom = chon.dataset.nhom;
    tab.forEach(t => { t === chon ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'); });
    const hang = chon.closest('ul'); // chỉ cuộn ngang hàng nhóm, không cuộn trang
    hang.scrollLeft = chon.offsetLeft - (hang.clientWidth - chon.offsetWidth) / 2;
    h1.textContent = nhom ? chon.textContent : macDinh.ten;
    loi.textContent = nhom ? chon.dataset.loi : macDinh.loi;
    muc.textContent = nhom ? chon.textContent : macDinh.muc;
    ds = bai.filter(b => !nhom || b.dataset.nhom === nhom);
    bai.forEach(b => { b.classList.remove('moi'); b.classList.toggle('tin-the--lon', !nhom && b === ds[0]); });
    dangHien = 0;
    ve(nhom ? MOI_LAN : MOI_LAN + 1); // xem tất cả thì có thêm một thẻ lớn
  }

  them.addEventListener('click', () => {
    const moi = ve(dangHien + MOI_LAN);
    moi.forEach((b, i) => { b.classList.add('moi'); b.style.setProperty('--thu', i); });
    moi[0].focus({ preventScroll: true }); // người dùng bàn phím đi tiếp từ bài vừa hiện
  });
  // Liên kết "Tới nội dung chính" cũng đổi phần sau dấu #, khi đó giữ nguyên nhóm đang xem
  addEventListener('hashchange', () => { if (!location.hash || tab.some(t => t.hash === location.hash)) chonNhom(); });
  chonNhom();
})();
