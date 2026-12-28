// Dùng cho trang chủ và trang của từng vùng: hàng thẻ gói, thẻ lật, đồng hồ tốc độ, mục đang xem, mục lục bài viết, tab chọn gói theo căn nhà.
(() => {
  'use strict';
  const { $, $$, gia } = window.TRANG;
  const itChuyenDong = matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- Mục đang xem: hàng danh mục, thanh dưới, mục lục ----------
  const theoDoi = (cac, danhDau) => {
    const mat = new IntersectionObserver(ds => ds.forEach(d => danhDau(d.target.id, d.isIntersecting)), { rootMargin: '-38% 0px -58% 0px' });
    cac.forEach(e => e && mat.observe(e));
  };
  const neo = $$('[data-neo]');
  theoDoi([...new Set(neo.map(a => a.dataset.neo))].map(id => document.getElementById(id)).filter(e => !e?.matches('.the')), (id, thay) => { // neo trỏ vào một thẻ gói thì không tính là một mục
    neo.filter(a => a.dataset.neo === id).forEach(a => { thay ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  });
  const mucLuc = $('.muc-luc');
  if (mucLuc) {
    const dongMuc = $$('a', mucLuc);
    theoDoi(dongMuc.map(a => $(a.getAttribute('href'))), (id, thay) => {
      const a = dongMuc.find(x => x.getAttribute('href') === '#' + id);
      thay ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    });
    const rong = matchMedia('(min-width: 1100px)');
    const moMucLuc = () => { mucLuc.open = rong.matches; };
    rong.addEventListener('change', moMucLuc);
    moMucLuc();
    mucLuc.addEventListener('click', e => { if (e.target.closest('a') && !rong.matches) mucLuc.open = false; });
  }

  // ---------- Đồng hồ tốc độ: thẻ hiện ra thì kim quét lên, ra khỏi màn hình thì về 0 để lần sau quét lại ----------
  if (!itChuyenDong.matches) {
    const matDongHo = new IntersectionObserver(ds => ds.forEach(({ target, isIntersecting, intersectionRatio }) => {
      if (intersectionRatio >= .6) { target.classList.remove('cho'); target.classList.add('dang-xem'); }
      else if (!isIntersecting) { target.classList.add('cho'); target.classList.remove('dang-xem'); }
    }), { threshold: [0, .6] });
    $$('.toc-do[data-muc]').forEach(o => { o.classList.add('cho'); matDongHo.observe(o); });
  }

  // ---------- Hàng thẻ: mũi tên lướt ngang ----------
  function veMui() {
    $$('.hang').forEach(h => {
      const r = $('.ray', h), het = r.scrollWidth - r.clientWidth;
      $$('.mui', h).forEach(m => { m.disabled = m.dataset.huong === '1' ? r.scrollLeft >= het - 4 : r.scrollLeft <= 4; });
    });
  }
  $$('.hang').forEach(h => {
    const r = $('.ray', h);
    $$('.mui', h).forEach(m => m.addEventListener('click', () => {
      const khoang = parseFloat(getComputedStyle(r).columnGap) || 0, motThe = $('.the:not([hidden])', r).offsetWidth + khoang;
      r.scrollBy({ left: m.dataset.huong * motThe * Math.max(1, Math.round((r.clientWidth + khoang) / motThe) - 1), behavior: 'smooth' });
    }));
    r.addEventListener('scroll', veMui, { passive: true });
  });
  function veHang() {
    $$('.ray[data-an-gia-trong] .the').forEach(t => { t.hidden = !gia(t.dataset.goi); }); // gói chưa có giá ở nơi đang chọn thì không bày ra
    veMui();
  }
  addEventListener('resize', veMui);
  addEventListener('doi-vung', veHang);
  veHang();

  // ---------- Thẻ lật: bấm chỗ nào trên thẻ cũng lật, trừ nút Đăng ký và nút chữ i. Bấm lần nữa thì lật về ----------
  async function lat(the, mo, giuFocus) {
    if (the.dataset.dangLat || the.classList.contains('lat') === mo) return;
    const ray = the.closest('.ray'), huong = mo ? 1 : -1;
    const xoay = (tu, den, ms, nhip) => the.animate(
      [tu, den].map(g => ({ transform: `perspective(1100px) rotateY(${g}deg) scale(${g ? .94 : 1})` })), { duration: ms, easing: nhip }).finished;
    the.dataset.dangLat = '1';
    ray.classList.add('dang-lat'); // tạm bỏ hít mép, nếu không hàng thẻ bị giật khi thẻ xoay
    if (mo) $$('.the.lat').forEach(t => lat(t, false, true)); // mỗi lúc chỉ một thẻ lật
    try {
      if (!itChuyenDong.matches) await xoay(0, 90 * huong, 190, 'ease-in');
      the.classList.toggle('lat', mo);
      $('.the__mat', the).inert = mo; $('.the__sau', the).inert = !mo;
      if (!giuFocus) $(mo ? '.the__sau [data-lat]' : '.the__mat [data-lat]', the).focus({ preventScroll: true });
      if (!itChuyenDong.matches) await xoay(-90 * huong, 0, 250, 'ease-out');
    } finally { delete the.dataset.dangLat; ray.classList.remove('dang-lat'); }
  }
  const dongLoi = () => $$('.the__loi:not([hidden])').forEach(l => { l.hidden = true; l.previousElementSibling.setAttribute('aria-expanded', 'false'); });
  addEventListener('click', e => {
    const the = e.target.closest?.('.the'), chuY = e.target.closest?.('[data-chu-y]');
    const dangMo = chuY && !chuY.nextElementSibling.hidden;
    const vuaDong = the && $('.the__loi:not([hidden])', the); // lời giải thích giá đang mở thì cú bấm này chỉ đóng nó
    dongLoi();
    if (chuY && !dangMo) { chuY.nextElementSibling.hidden = false; chuY.setAttribute('aria-expanded', 'true'); }
    if (!the) return;
    const boiDen = String(getSelection()); // khách đang bôi đen chữ để chép thì không lật
    if (e.target.closest('[data-lat]') || (!e.target.closest('button, a') && !vuaDong && !boiDen)) lat(the, !the.classList.contains('lat'));
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { dongLoi(); $$('.the.lat').forEach(t => lat(t, false)); } });

  // ---------- Chọn gói theo căn nhà ----------
  const nha = $$('.nha__chon [role=tab]');
  const moNha = (n, focus) => nha.forEach(x => {
    const chon = x === n;
    x.setAttribute('aria-selected', chon); x.tabIndex = chon ? 0 : -1;
    document.getElementById(x.getAttribute('aria-controls')).hidden = !chon;
    if (chon && focus) x.focus();
  });
  nha.forEach((n, i) => {
    n.addEventListener('click', () => moNha(n));
    n.addEventListener('keydown', e => {
      const di = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (di) { e.preventDefault(); moNha(nha[(i + di + nha.length) % nha.length], true); }
    });
  });
})();
