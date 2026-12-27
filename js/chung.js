// Dùng chung cho mọi trang: giá theo khu vực, hạn ưu đãi, danh sách gói trong form, hộp thoại, gợi ý gói, menu.
// Giá và khu vực nằm ở js/goi-cuoc.js.
(() => {
  'use strict';
  const $ = (s, goc = document) => goc.querySelector(s);
  const $$ = (s, goc = document) => [...goc.querySelectorAll(s)];
  const GOI = window.GOI_CUOC, UU_DAI = window.UU_DAI, NHO = 'khu-vuc-gia', CHUNG = 'toan-quoc';
  const tien = so => so.toLocaleString('vi-VN') + 'đ';
  const chuGia = so => so ? tien(so) : 'Liên hệ';

  // ---------- Hạn ưu đãi ----------
  // data-uu-dai: ẩn sau ngày UU_DAI.den. data-uu-dai="2027-01-15": ẩn sau đúng ngày ghi trong thuộc tính.
  // data-het-uu-dai thì ngược lại: chỉ hiện khi đã qua ngày đó.
  const conHan = ngay => new Date() < new Date(ngay + 'T23:59:59+07:00');
  const conUuDai = conHan(UU_DAI.den);
  $$('[data-uu-dai]').forEach(e => { if (!conUuDai || !conHan(e.dataset.uuDai || UU_DAI.den)) e.remove(); });
  $$('[data-het-uu-dai]').forEach(e => { e.hidden = conHan(e.dataset.hetUuDai || UU_DAI.den); });
  $$('[data-ngay-uu-dai]').forEach(e => { e.textContent = UU_DAI.den.split('-').reverse().join('/'); });

  // ---------- Giá theo khu vực ----------
  let vung = CHUNG;
  try { vung = sessionStorage.getItem(NHO) || CHUNG; } catch { /* máy khách chặn lưu */ }
  if (!window.KHU_VUC.some(v => v[0] === vung)) vung = CHUNG;
  const gia = (ma, noi = vung) => GOI[ma].gia[noi] ?? GOI[ma].gia[CHUNG];
  const sauGiam = ma => Math.round(gia(ma) * (1 - UU_DAI.giam));

  $$('select[data-chon-vung]').forEach(o => {
    window.KHU_VUC.forEach(([ma, ten]) => o.add(new Option(ten, ma)));
    o.addEventListener('change', () => { vung = o.value; try { sessionStorage.setItem(NHO, vung); } catch { /* bỏ qua */ } veGia(); });
  });

  // Chỗ nào trên trang cần giá thì ghi thuộc tính, không ghi số cứng:
  //   data-gia-cua="sky"            giá gói Sky ở khu vực đang chọn
  //   data-gia-tai="sky ha-noi-..." giá gói Sky ở một khu vực cố định
  //   data-gia-min="giga sky"       giá thấp hơn trong các gói
  //   data-chenh="sky-f1 sky"       gói trước hơn gói sau bao nhiêu
  function veGia() {
    const tenVung = window.KHU_VUC.find(v => v[0] === vung)[1];
    $$('select[data-chon-vung]').forEach(o => { o.value = vung; });
    $$('input[data-khu-vuc]').forEach(o => { o.value = o.defaultValue = tenVung; });
    $$('[data-ten-vung]').forEach(e => { e.textContent = tenVung; });
    $$('article[data-goi]').forEach(the => {
      const ma = the.dataset.goi, so = gia(ma), giam = $('[data-giam]', the);
      $$('[data-gia]', the).forEach(e => { e.textContent = chuGia(so); });
      $$('[data-moi-thang]', the).forEach(e => { e.hidden = !so; });
      if (giam) { giam.closest('div').hidden = !so; giam.textContent = tien(sauGiam(ma)); }
    });
    $$('[data-gia-cua]').forEach(e => { e.textContent = chuGia(gia(e.dataset.giaCua)); });
    $$('[data-giam-cua]').forEach(e => { e.textContent = tien(sauGiam(e.dataset.giamCua)); });
    $$('[data-gia-tai]').forEach(e => { e.textContent = chuGia(gia(...e.dataset.giaTai.split(' '))); });
    $$('[data-gia-min]').forEach(e => { e.textContent = tien(Math.min(...e.dataset.giaMin.split(' ').map(ma => gia(ma)).filter(Boolean))); });
    $$('[data-chenh]').forEach(e => { const [a, b] = e.dataset.chenh.split(' '); e.textContent = tien(gia(a) - gia(b)); });
    goiY();
    dispatchEvent(new Event('doi-vung'));
  }

  // ---------- Danh sách gói trong ô chọn ----------
  const NHOM = { combo: 'Combo truyền hình', net: 'Internet cá nhân, gia đình', wifi7: 'WiFi 7', dn: 'Doanh nghiệp, cửa hàng', camera: 'Camera' };
  function themGoi(o, nhom, giaTri = ma => GOI[ma].ten) {
    nhom.forEach(n => {
      const g = document.createElement('optgroup');
      g.label = NHOM[n];
      Object.keys(GOI).filter(ma => GOI[ma].nhom === n).forEach(ma => g.append(new Option(GOI[ma].ten, giaTri(ma))));
      o.append(g);
    });
  }
  $$('select[name=service]').forEach(o => themGoi(o, Object.keys(NHOM)));

  // ---------- Gợi ý gói theo 4 câu ----------
  const formGoiY = $('#form-goi-y');
  function chonGoi({ nguoi, nha, may, viec }) {
    if (viec === 'tv') {
      if (nha === '3') return ['combo-speedx1-f1', 'WiFi 7 kèm thêm bộ phát, hợp với nhà nhiều tầng.'];
      if (may === '3') return ['combo-speedx1', 'Nhiều thiết bị cùng xem, WiFi 7 chia sóng tốt hơn.'];
      if (nha === '1' && nguoi === '1' && may === '1' && gia('combo-giga')) return ['combo-giga', 'Đủ cho 1 đến 2 người vừa xem truyền hình vừa lướt web.'];
      return ['combo-sky', 'Tải xuống 1 Gbps, cả nhà xem cùng lúc.'];
    }
    if (nha === '3') return ['sky-f2', 'Kèm 2 bộ Mesh để sóng tới các tầng trên.'];
    if (nha === '2') {
      if (may === '3' || nguoi === '3') return ['speedx1-f1', 'Modem và bộ phát đều là WiFi 7, nối được đến 100 thiết bị.'];
      return may === '1' && nguoi === '1' ? ['giga-f1', 'Kèm 1 bộ Mesh, đủ cho ít người dùng.'] : ['sky-f1', 'Kèm 1 bộ Mesh, đặt ở tầng trên để nối sóng.'];
    }
    if (viec === 'game') return ['f-game', 'Có sẵn UltraFast Gaming cho game trực tuyến.'];
    if (may === '3' || (viec === 'hoc' && nguoi === '3')) return ['meta', 'Tải lên 1 Gbps, họp video và gửi tệp cùng lúc.'];
    return nguoi === '1' && may === '1' ? ['giga', 'Một modem WiFi 6 là đủ cho căn hộ nhỏ.'] : ['sky', 'Tải xuống 1 Gbps, đủ cho cả nhà cùng dùng.'];
  }
  function goiY() {
    if (!formGoiY) return;
    const kq = $('#ket-qua'), [ma, lyDo] = chonGoi(Object.fromEntries(new FormData(formGoiY))), so = gia(ma);
    $('[data-kq-ten]', kq).textContent = GOI[ma].ten;
    $('[data-kq-gia]', kq).textContent = so ? tien(so) + '/tháng' : 'Liên hệ';
    $('[data-kq-ly-do]', kq).textContent = lyDo;
    $('[data-mo]', kq).dataset.chon = GOI[ma].ten;
  }
  formGoiY?.addEventListener('change', goiY);
  formGoiY?.addEventListener('submit', e => e.preventDefault());

  // ---------- Hộp thoại và menu ----------
  let nhanTrenNen = false; // khách bôi chữ trong ô rồi thả chuột ra ngoài thì không được đóng hộp
  addEventListener('pointerdown', e => { nhanTrenNen = !!e.target.matches?.('dialog[open]'); }, true);
  addEventListener('click', e => {
    const nut = e.target.closest?.('[data-mo],[data-dong]');
    if (nut?.dataset.mo) {
      const hop = $(nut.dataset.mo);
      e.preventDefault();
      $$('dialog[open]').forEach(d => { if (d !== hop) d.close(); });
      const o = $('[name=service]', hop);
      if (o) { o.value = nut.dataset.chon || ''; $('form', hop).dataset.guiDon = nut.dataset.nguon || 'popup'; $('[data-bao]', hop).textContent = ''; uuDaiHop(); }
      if (!hop.open) hop.showModal();
      // Máy tính: đặt sẵn con trỏ vào ô đầu. Điện thoại thì không, vì bàn phím sẽ che mất form.
      if (o && matchMedia('(hover: hover) and (pointer: fine)').matches) $('input[name=name]', hop).focus();
    } else if (nut) {
      nut.closest('dialog')?.close();
    } else if (nhanTrenNen && e.target.matches?.('dialog[open]')) {
      e.target.close();
    }
    const menu = $('.menu-dt');
    if (menu?.open && (!menu.contains(e.target) || e.target.closest('a'))) menu.open = false;
  });
  addEventListener('keydown', e => { const menu = $('.menu-dt'); if (e.key === 'Escape' && menu?.open) { menu.open = false; $('summary', menu).focus(); } });

  // Câu ưu đãi trong hộp đăng ký chỉ áp dụng cho combo truyền hình: khách chọn gói khác thì ẩn đi.
  function uuDaiHop() {
    const cau = $('[data-uu-dai-hop]'), ten = $('#hop-dang-ky [name=service]')?.value;
    if (cau) cau.hidden = !!ten && !Object.keys(GOI).some(ma => GOI[ma].ten === ten && ma.startsWith('combo-'));
  }
  $('#hop-dang-ky [name=service]')?.addEventListener('change', uuDaiHop);
  addEventListener('gui-don-xong', uuDaiHop);

  // Cảnh trong hộp đăng ký nghiêng nhẹ theo con trỏ chuột.
  const hopDk = $('.hop--dk'), canhDk = $('.hop__canh');
  if (canhDk && matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) hopDk.addEventListener('pointermove', e => {
    const k = hopDk.getBoundingClientRect();
    canhDk.style.setProperty('--mx', ((e.clientX - k.left) / k.width * 2 - 1).toFixed(2));
    canhDk.style.setProperty('--my', ((e.clientY - k.top) / k.height * 2 - 1).toFixed(2));
  });

  // Gửi xong form tự xóa trắng: đặt lại đúng khu vực khách đang xem.
  addEventListener('gui-don-xong', veGia);

  // Chân trang: cuộn tới đáy thì ba thiết bị lướt lên quanh logo. Cuộn đi hẳn rồi quay lại thì chạy lại.
  const canh = $('.chan__canh');
  if (canh && 'IntersectionObserver' in window) {
    canh.classList.add('chan__canh--cho');
    new IntersectionObserver(ds => {
      const { isIntersecting, intersectionRatio } = ds[ds.length - 1];
      if (isIntersecting) $$('.chan__vat', canh).forEach(a => { a.loading = 'eager'; }); // ảnh đang bị che thì trình duyệt chưa tự tải
      if (intersectionRatio >= .9) canh.classList.remove('chan__canh--cho');
      else if (!isIntersecting) canh.classList.add('chan__canh--cho');
    }, { threshold: [0, .9] }).observe(canh);
  }

  window.TRANG = { $, $$, GOI, UU_DAI, conUuDai, tien, chuGia, gia, sauGiam, themGoi };
  veGia();
})();
