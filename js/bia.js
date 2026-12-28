// Banner đầu trang: tự chuyển, hoặc bấm nút, vuốt ngang, phím mũi tên để đổi.
// Dùng cho trang chủ (ba mảnh nghiêng, css/trang-chu.css) và trang của từng vùng (ba ô cửa nghiêng, css/dia-phuong.css).
(() => {
  'use strict';
  const { $, $$ } = window.TRANG;
  const itChuyenDong = matchMedia('(prefers-reduced-motion: reduce)');
  const bia = $('.bia'), hang = $('[role=tablist]', bia), manh = $$('[role=tab]', hang);

  function chonManh(i, layFocus) {
    const o = (i + manh.length) % manh.length;
    manh.forEach((m, k) => {
      m.setAttribute('aria-selected', k === o);
      m.tabIndex = k === o ? 0 : -1;
      document.getElementById(m.getAttribute('aria-controls')).inert = k !== o;
    });
    bia.dataset.o = o;
    if (layFocus) manh[o].focus();
  }
  const dangO = () => manh.findIndex(m => m.getAttribute('aria-selected') === 'true');
  let khachChon = false; // khách đã tự chọn mảnh thì thôi tự chuyển
  const khachChonManh = (i, layFocus) => { khachChon = true; chonManh(i, layFocus); };
  manh.forEach((m, i) => m.addEventListener('click', () => khachChonManh(i)));
  hang.addEventListener('keydown', e => {
    const buoc = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (buoc) { e.preventDefault(); khachChonManh(dangO() + buoc, true); }
  });
  let cham = null;
  bia.addEventListener('touchstart', e => { cham = e.target.closest('form') ? null : e.touches[0]; }, { passive: true }); // vuốt trên phiếu báo giá thì không đổi cảnh
  bia.addEventListener('touchend', e => {
    if (!cham) return;
    const c = e.changedTouches[0], dx = c.clientX - cham.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 2 * Math.abs(c.clientY - cham.clientY)) khachChonManh(dangO() + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // Tự chuyển: mở trang xong dừng CHO_DAU rồi chuyển lần đầu, sau đó cứ CHO_SAU chuyển một lần (mili giây).
  // Trang nào muốn dừng lâu hơn thì ghi data-cho-dau, data-cho-sau vào thẻ .bia.
  // Tạm dừng khi khách đang đọc hoặc sắp bấm, đang mở hộp, đang ở tab khác hoặc đã cuộn qua banner. Máy đặt giảm chuyển động thì không tự chuyển.
  const CHO_DAU = Number(bia.dataset.choDau) || 2000, CHO_SAU = Number(bia.dataset.choSau) || 5500;
  const coChuot = matchMedia('(hover: hover)');
  let hen, daChuyen = false, thayBia = false;
  // Lần đầu chỉ chờ khi chuột nằm trên chỗ bấm được: chuột tình cờ nằm sẵn trong banner thì khách vẫn thấy banner chuyển.
  const chuotGiu = () => coChuot.matches && (daChuyen ? bia.matches(':hover') : !!$('.bia a:hover, .bia button:not([aria-selected=true]):hover'));
  const phaiCho = () => !thayBia || document.hidden || itChuyenDong.matches || !!$('dialog[open]') || bia.matches(':focus-within') || chuotGiu();
  function henChuyen() {
    clearTimeout(hen);
    if (khachChon) return;
    hen = setTimeout(() => {
      if (!khachChon && !phaiCho()) { chonManh(dangO() + 1); daChuyen = true; }
      henChuyen();
    }, daChuyen ? CHO_SAU : CHO_DAU);
  }
  addEventListener('load', () => {
    new IntersectionObserver(([d]) => { thayBia = d.intersectionRatio >= .4; bia.classList.toggle('bia--nghi', !thayBia); henChuyen(); }, { threshold: .4 }).observe($('.canh', bia) || bia); // .bia--nghi: đã cuộn qua, cho các chuyển động nền dừng lại
    ['mouseleave', 'focusout', 'touchstart', 'touchend'].forEach(ten => bia.addEventListener(ten, henChuyen, { passive: true })); // đếm lại từ đầu, không chuyển ngay khi khách vừa rời tay
    document.addEventListener('visibilitychange', henChuyen);
  });
  // Tệp khác muốn đưa banner tới một cảnh: dispatchEvent(new CustomEvent('bia-chon', { detail: 1 }))
  addEventListener('bia-chon', e => { chonManh(e.detail); henChuyen(); });
})();
