// Riêng trang chủ: khối đầu trang, thẻ gói lật mặt, hàng danh mục, các phần tương tác trong bài viết, thẻ nhắc ưu đãi.
(() => {
  'use strict';
  const { $, $$, GOI, conUuDai, tien, chuGia, gia, sauGiam, themGoi } = window.TRANG;
  const itChuyenDong = matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- Banner: tự chuyển, hoặc bấm một mảnh, vuốt ngang, phím mũi tên để đổi nhóm gói ----------
  const manh = $$('.manh');
  function chonManh(i, layFocus) {
    const o = (i + manh.length) % manh.length;
    manh.forEach((m, k) => {
      m.setAttribute('aria-selected', k === o);
      m.tabIndex = k === o ? 0 : -1;
      document.getElementById(m.getAttribute('aria-controls')).inert = k !== o;
    });
    if (layFocus) manh[o].focus();
  }
  const dangO = () => manh.findIndex(m => m.getAttribute('aria-selected') === 'true');
  let khachChon = false; // khách đã tự chọn mảnh thì thôi tự chuyển
  const khachChonManh = (i, layFocus) => { khachChon = true; chonManh(i, layFocus); };
  manh.forEach((m, i) => m.addEventListener('click', () => khachChonManh(i)));
  $('.bia__canh').addEventListener('keydown', e => {
    const buoc = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (buoc) { e.preventDefault(); khachChonManh(dangO() + buoc, true); }
  });
  const bia = $('.bia');
  let cham = null;
  bia.addEventListener('touchstart', e => { cham = e.touches[0]; }, { passive: true });
  bia.addEventListener('touchend', e => {
    const c = e.changedTouches[0], dx = c.clientX - cham.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 2 * Math.abs(c.clientY - cham.clientY)) khachChonManh(dangO() + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // Tự chuyển: mở trang xong dừng CHO_DAU rồi chuyển lần đầu, sau đó cứ CHO_SAU chuyển một lần (mili giây).
  // Tạm dừng khi khách đang đọc hoặc sắp bấm, đang mở hộp, đang ở tab khác hoặc đã cuộn qua banner. Máy đặt giảm chuyển động thì không tự chuyển.
  const CHO_DAU = 2000, CHO_SAU = 5500;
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
    new IntersectionObserver(([d]) => { thayBia = d.intersectionRatio >= .4; henChuyen(); }, { threshold: .4 }).observe(bia);
    ['mouseleave', 'focusout', 'touchstart', 'touchend'].forEach(ten => bia.addEventListener(ten, henChuyen, { passive: true })); // đếm lại từ đầu, không chuyển ngay khi khách vừa rời tay
    document.addEventListener('visibilitychange', henChuyen);
  });

  // ---------- Mục đang xem: hàng danh mục, thanh dưới, mục lục ----------
  const theoDoi = (cac, danhDau) => {
    const mat = new IntersectionObserver(ds => ds.forEach(d => danhDau(d.target.id, d.isIntersecting)), { rootMargin: '-38% 0px -58% 0px' });
    cac.forEach(e => e && mat.observe(e));
  };
  const neo = $$('[data-neo]');
  theoDoi([...new Set(neo.map(a => a.dataset.neo))].map(id => document.getElementById(id)), (id, thay) => {
    neo.filter(a => a.dataset.neo === id).forEach(a => { thay ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  });
  const mucLuc = $('.muc-luc'), dongMuc = $$('a', mucLuc);
  theoDoi(dongMuc.map(a => $(a.getAttribute('href'))), (id, thay) => {
    const a = dongMuc.find(x => x.getAttribute('href') === '#' + id);
    thay ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  });
  const rong = matchMedia('(min-width: 1100px)');
  const moMucLuc = () => { mucLuc.open = rong.matches; };
  rong.addEventListener('change', moMucLuc);
  moMucLuc();
  mucLuc.addEventListener('click', e => { if (e.target.closest('a') && !rong.matches) mucLuc.open = false; });

  const hangMuc = $('.hang-muc');
  const veGhim = () => hangMuc.classList.toggle('ghim', hangMuc.offsetHeight > 0 && hangMuc.getBoundingClientRect().top <= $('.thanh-tren').offsetHeight + 1);
  addEventListener('scroll', veGhim, { passive: true });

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
      const khoang = parseFloat(getComputedStyle(r).columnGap) || 0, motThe = r.firstElementChild.offsetWidth + khoang;
      r.scrollBy({ left: m.dataset.huong * motThe * Math.max(1, Math.round((r.clientWidth + khoang) / motThe) - 1), behavior: 'smooth' });
    }));
    r.addEventListener('scroll', veMui, { passive: true });
  });
  addEventListener('resize', () => { veMui(); veGhim(); });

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

  // ---------- Cần bao nhiêu Mbps ----------
  const mbps = $('[data-mbps]');
  function veMbps() {
    const can = { xuong: 0, len: 0 };
    $$('.mbps__viec li', mbps).forEach(d => {
      const n = Number($('output', d).value);
      can.xuong += n * d.dataset.xuong; can.len += n * d.dataset.len;
      $('[data-buoc="-1"]', d).disabled = n <= 0; $('[data-buoc="1"]', d).disabled = n >= 20;
    });
    // Gói đầu tiên mà lúc đông nhất vẫn dùng không quá 80% tốc độ.
    const ma = ['giga', 'sky', 'meta', 'combo-speedx2'].find(m => can.xuong <= GOI[m].xuong * .8 && can.len <= GOI[m].len * .8) || 'combo-speedx10';
    const cungGia = ma === 'giga' && gia('sky') <= gia('giga');
    const g = GOI[cungGia ? 'sky' : ma], phan = k => Math.round(can[k] / g[k] * 100);
    ['xuong', 'len'].forEach(k => {
      const o = $(`[data-do="${k}"]`, mbps);
      $('[data-so]', o).textContent = can[k].toLocaleString('vi-VN') + ' Mbps';
      $('i', o).style.setProperty('--phan', Math.max(1, Math.min(100, phan(k))) + '%');
    });
    const loi = $('[data-loi]', mbps), dam = document.createElement('b'), ten = g.ten.replace('Internet ', ''), cao = Math.max(phan('xuong'), phan('len'));
    dam.textContent = cungGia ? 'Nên lấy Internet Sky.' : g.ten + ' là đủ.';
    loi.replaceChildren(dam, (cungGia ? ' Nơi bạn chọn, Sky cùng giá với Giga mà tải xuống nhanh gấp 3 lần.' : '') + (cao ? ` Lúc đông nhất, nhà bạn dùng khoảng ${cao}% tốc độ gói ${ten}.` : ''));
    $('[data-mo]', mbps).dataset.chon = g.ten;
  }
  mbps.addEventListener('click', e => {
    const nut = e.target.closest('[data-buoc]');
    if (!nut) return;
    const o = $('output', nut.parentElement);
    o.value = Math.max(0, Math.min(20, Number(o.value) + Number(nut.dataset.buoc)));
    veMbps();
  });

  // ---------- Tính tiền lần đầu và 12 tháng đầu ----------
  const PHI = 299000, tinh = $('[data-tinh]'), oGoi = $('[data-tinh-goi]', tinh), oGiam = $('[data-tinh-giam]', tinh);
  themGoi(oGoi, ['combo', 'net', 'wifi7'], ma => ma);
  oGoi.value = 'combo-sky';
  function veTinh() {
    const ma = oGoi.value, so = gia(ma), ky = Number($('[name=cach-tra]:checked', tinh).value);
    const laCombo = ma.startsWith('combo-'), giam = laCombo && !ky && conUuDai && !!oGiam?.checked;
    if (oGiam) oGiam.closest('label').hidden = !laCombo || ky > 0;
    const thang = Array.from({ length: 12 }, (_, i) => giam && i < 3 ? sauGiam(ma) : so);
    // Cột đầu là lúc bàn giao. Trả sau: mỗi tháng một lần. Trả trước: mỗi kỳ một lần.
    const cot = [{ phi: PHI, cuoc: so * ky }, ...thang.map((c, i) => ({ phi: 0, cuoc: !ky ? c : (i + 1) % ky || i === 11 ? 0 : so * ky, giam: giam && i < 3 }))];
    const cao = Math.max(...cot.map(c => c.phi + c.cuoc));
    $('[data-lich]', tinh).replaceChildren(...cot.map((c, i) => {
      const o = document.createElement('span'), nhan = document.createElement('small');
      [['phi', c.phi], [c.giam ? 'giam' : '', c.cuoc]].forEach(([lop, tienCot]) => {
        if (!tienCot) return;
        const thanh = document.createElement('i');
        thanh.className = lop; thanh.style.height = tienCot / cao * 100 + '%';
        o.append(thanh);
      });
      nhan.textContent = i ? i : 'Giao';
      o.append(nhan);
      return o;
    }));
    const tu = /speedx/.test(ma) ? 'từ ' : '';
    $('[data-kq-dau]', tinh).textContent = so ? (tu ? 'Từ ' : '') + tien(PHI + so * ky) : 'Liên hệ';
    $('[data-kq-gom]', tinh).textContent = ky ? `gồm phí hòa mạng ${tu}${tien(PHI)} và ${ky} tháng cước ${tien(so * ky)}` : 'phí hòa mạng, thu một lần';
    const tong = PHI + thang.reduce((a, b) => a + b, 0);
    $('[data-kq-sau]', tinh).textContent = !so ? 'Gói này ở khu vực bạn chọn cần nhân viên báo giá.'
      : (ky ? (ky < 12 ? `Sau đó ${ky} tháng trả một lần, mỗi lần ${tien(so * ky)}. ` : 'Trong năm đầu không phải đóng thêm cước. ')
        : giam ? `Tháng 1 đến 3: ${tien(sauGiam(ma))} mỗi tháng. Từ tháng 4: ${tien(so)}. ` : `Sau đó mỗi tháng ${tien(so)}. `) + `Tổng 12 tháng đầu khoảng ${tien(tong)}.`;
  }
  tinh.addEventListener('change', veTinh);

  // ---------- Bảng giá: lọc và xếp ----------
  const bang = $('[data-bang-gia]'), dongGoc = [...bang.children], loc = $$('[data-loc]'), xep = $('[data-xep]');
  function veBang() {
    const nhom = loc.find(n => n.getAttribute('aria-pressed') === 'true').dataset.loc;
    const so = { gia: d => gia(d.dataset.goiGia) || Infinity, xuong: d => -GOI[d.dataset.goiGia].xuong }[xep.value];
    const ds = so ? [...dongGoc].sort((a, b) => so(a) - so(b)) : dongGoc;
    ds.forEach(d => { d.hidden = !!nhom && GOI[d.dataset.goiGia].nhom !== nhom; });
    bang.append(...ds);
  }
  loc.forEach(n => n.addEventListener('click', () => { loc.forEach(x => x.setAttribute('aria-pressed', x === n)); veBang(); }));
  xep.addEventListener('change', veBang);

  // ---------- Combo hơn gói Internet bao nhiêu ----------
  function veChong() {
    const cap = $$('[data-cap]').map(d => [d, ...d.dataset.cap.split(' ').map(m => gia(m))]);
    const cao = Math.max(...cap.map(c => c[2]));
    cap.forEach(([d, goc, combo]) => {
      d.style.setProperty('--rong', (combo || goc) / cao * 100 + '%');
      d.style.setProperty('--goc', combo ? goc / combo * 100 + '%' : '100%');
      $('b', d).textContent = combo ? '+' + tien(combo - goc) : 'Liên hệ';
    });
  }

  const veHet = () => { veMbps(); veTinh(); veBang(); veChong(); veMui(); };
  addEventListener('doi-vung', veHet);
  veHet();
  veGhim();

  // ---------- Thẻ nhắc ưu đãi: hiện một lần sau 25 giây hoặc khi đã đọc một phần ba trang ----------
  const qua = $('[data-qua]');
  if (qua) {
    const DA_HIEN = 'da-hien-uu-dai';
    let daHien = false, hen;
    try { daHien = !!sessionStorage.getItem(DA_HIEN); } catch { /* bỏ qua */ }
    const thoi = () => { clearTimeout(hen); removeEventListener('scroll', khiCuon); };
    const ghiNho = () => { daHien = true; thoi(); try { sessionStorage.setItem(DA_HIEN, '1'); } catch { /* bỏ qua */ } };
    const hien = () => {
      if (daHien) return;
      if ($('dialog[open]') || document.activeElement?.matches('input, select')) { clearTimeout(hen); hen = setTimeout(hien, 8000); return; }
      ghiNho();
      qua.hidden = false;
    };
    function khiCuon() { if (scrollY > (document.documentElement.scrollHeight - innerHeight) * .35) hien(); }
    if (!daHien) { hen = setTimeout(hien, 25000); addEventListener('scroll', khiCuon, { passive: true }); }
    addEventListener('click', e => {
      if (e.target.closest?.('[data-qua-dong], [data-qua] [data-mo]')) qua.hidden = true;
      if (e.target.closest?.('[data-mo="#hop-dang-ky"]')) ghiNho(); // khách đã mở form thì không nhắc nữa
    });
  }
})();
