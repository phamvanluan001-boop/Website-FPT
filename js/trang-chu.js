// Riêng trang chủ: khối đầu trang, hàng danh mục, các phần tính toán trong bài viết, thẻ nhắc ưu đãi. Thẻ gói và mục lục nằm ở js/the-goi.js.
(() => {
  'use strict';
  const { $, $$, GOI, conUuDai, tien, gia, sauGiam, themGoi } = window.TRANG;

  // ---------- Hàng danh mục ghim dưới đầu trang ----------
  const hangMuc = $('.hang-muc');
  const veGhim = () => hangMuc.classList.toggle('ghim', hangMuc.offsetHeight > 0 && hangMuc.getBoundingClientRect().top <= $('.thanh-tren').offsetHeight + 1);
  addEventListener('scroll', veGhim, { passive: true });
  addEventListener('resize', veGhim);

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
  const PHI = window.PHI_HOA_MANG, tinh = $('[data-tinh]'), oGoi = $('[data-tinh-goi]', tinh), oGiam = $('[data-tinh-giam]', tinh);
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

  const veHet = () => { veMbps(); veTinh(); veBang(); veChong(); };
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
      // đang mở hộp, mở khung chat hay đang gõ thì chờ
      if ($('dialog[open], #livechat-sop > [class*="show-button"]') || document.activeElement?.matches('input, select')) { clearTimeout(hen); hen = setTimeout(hien, 8000); return; }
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
