// Dùng cho trang của từng vùng (internet-fpt-ha-noi.html, internet-fpt-mien-bac.html): phiếu báo giá, văn phòng gần khách, bảng tổng tiền năm đầu.
// Giá lấy từ js/goi-cuoc.js, địa chỉ văn phòng lấy từ phần #van-phong trong chính trang đó.
(() => {
  'use strict';
  const { $, $$, GOI, conUuDai, tien, gia, sauGiam, themGoi, vung, chonVung } = window.TRANG;
  const PHI = window.PHI_HOA_MANG, noiO = window.NOI_O, giaTu = window.GIA_TU || {};
  const chuaChonTinh = () => vung() === 'mien-bac';
  const tenNoi = () => window.KHU_VUC.find(v => v[0] === vung())[1];
  const tu = ma => chuaChonTinh() && giaTu[ma] ? 'từ ' : '';
  const hoaDau = chu => chu.charAt(0).toUpperCase() + chu.slice(1);
  $$('[data-ngay-gia]').forEach(e => { e.textContent = window.NGAY_GIA; });

  // Thẻ gói: chưa chọn tỉnh mà mỗi tỉnh một giá thì thêm chữ "Từ" trước giá
  const veTu = () => $$('article[data-goi]').forEach(t => { t.toggleAttribute('data-tu', !!tu(t.dataset.goi)); });

  // ---------- Phiếu báo giá ----------
  const phieu = $('[data-phieu]'), oGoi = $('[data-tinh-goi]', phieu), o = ten => $(`[data-p="${ten}"]`, phieu);
  themGoi(oGoi, ['net', 'combo', 'wifi7'], ma => ma);
  oGoi.value = phieu.dataset.phieu || 'sky'; // gói mở sẵn, ghi ở data-phieu của form
  const thietBi = ma => /speedx(2|10)$/.test(ma) ? '2 Hub WiFi 7' : ma === 'combo-speedx1' ? 'Hub WiFi 7' : ma === 'speedx1' ? 'Modem WiFi 7' : /speedx/.test(ma) ? 'Modem, bộ phát WiFi 7'
    : /-f2$/.test(ma) ? 'Modem, 2 bộ Mesh WiFi 6' : /-f1$/.test(ma) ? 'Modem, 1 bộ Mesh WiFi 6' : 'Modem WiFi 6';
  // Số trong phiếu đổi thì trượt nhẹ vào, để khách thấy giá vừa đổi theo lựa chọn của mình
  const itChuyenDong = matchMedia('(prefers-reduced-motion: reduce)');
  let daVe = false;
  function ghi(ten, chu) {
    const e = o(ten);
    if (e.textContent === chu) return;
    e.textContent = chu;
    if (daVe && !itChuyenDong.matches) e.animate([{ translate: '0 .45em', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  }
  // Mách khách khi thêm rất ít tiền, hoặc không thêm đồng nào, mà được gói hợp hơn
  function mach(ma) {
    const hon = (a, b) => gia(a) && gia(b) ? gia(a) - gia(b) : Infinity, them = so => so ? `Thêm ${tien(so)} mỗi tháng` : 'Cùng giá này';
    if (ma === 'giga' && hon('sky', 'giga') <= 15000) return ['sky', `${them(hon('sky', 'giga'))}, Internet Sky tải xuống nhanh gấp 3 lần.`];
    if (ma === 'sky' && hon('sky-f1', 'sky') <= 20000) return ['sky-f1', `${them(hon('sky-f1', 'sky'))}, Sky F1 có thêm một bộ Mesh cho nhà từ 2 tầng.`];
    if (ma === 'meta' && hon('speedx1', 'meta') === 0) return ['speedx1', 'Cùng giá này, SpeedX1 dùng modem WiFi 7.'];
    return null;
  }
  function vePhieu() {
    const ma = oGoi.value, so = gia(ma), giam = conUuDai && ma.startsWith('combo-') && so, speedx = /speedx/.test(ma) ? 'từ ' : '';
    ghi('cuoc', so ? hoaDau(tu(ma) + tien(so)) : 'Liên hệ');
    o('giam').closest('div').hidden = !giam;
    ghi('giam', giam ? tu(ma) + tien(sauGiam(ma)) : '');
    ghi('may', thietBi(ma));
    ghi('phi', speedx + tien(PHI) + ', thu\u00a0một\u00a0lần');
    o('ten-tong').textContent = giam ? 'Tổng 12 tháng đầu, đã giảm' : 'Tổng 12 tháng đầu';
    ghi('tong', so ? hoaDau((tu(ma) || speedx) + tien(PHI + (giam ? sauGiam(ma) * 3 + so * 9 : so * 12))) : 'Liên hệ');
    // Dòng cuối phiếu luôn có chữ để phiếu không cao lên thấp xuống: có gói hợp hơn thì mách, không thì ghi ngày của giá
    const [goiHon, loi] = mach(ma) || [], nut = $('button', o('mach'));
    $('span', o('mach')).textContent = loi || `Giá ngày ${window.NGAY_GIA}, có thể đổi theo khu vực và thời điểm.`;
    nut.hidden = !goiHon;
    if (goiHon) { nut.dataset.sang = goiHon; nut.textContent = 'Xem ' + GOI[goiHon].ten.replace('Internet ', '').replace('Gói ', ''); }
    $('[data-mo]', phieu).dataset.chon = GOI[ma].ten;
    o('bao').textContent = '';
    daVe = true;
  }
  oGoi.addEventListener('change', vePhieu);
  phieu.addEventListener('submit', e => e.preventDefault());
  $('button', o('mach')).addEventListener('click', e => { oGoi.value = e.target.dataset.sang; oGoi.dispatchEvent(new Event('change', { bubbles: true })); });
  $('[data-chep]', phieu).addEventListener('click', async () => {
    const dong = $$('dl > div:not([hidden])', phieu).map(d => ($('dt', d).textContent + ': ' + $('dd', d).textContent).replace(/\u00a0/g, ' '));
    const chu = [`Phiếu báo giá ${GOI[oGoi.value].ten}, ${tenNoi()}`, ...dong, `Giá ngày ${window.NGAY_GIA}, xem tại ${location.origin + location.pathname}`].join('\n');
    try { await navigator.clipboard.writeText(chu); o('bao').textContent = 'Đã chép. Bạn dán vào Zalo hoặc ghi chú để xem lại nhé.'; } catch { o('bao').textContent = 'Máy không cho chép. Bạn chụp màn hình phiếu này giúp nhé.'; }
  });

  // ---------- Banner: khách chọn nơi ở thì chuyển sang cảnh nơi đó ----------
  // Trang miền Bắc: ô cửa giữa đổi theo tỉnh. Tỉnh đã có sẵn trong một ô cửa bên thì đưa ô đó vào giữa.
  const oCanh = $$('[data-canh-tinh]'), canhGoc = oCanh.map(e => e.innerHTML);
  function veCanh() {
    if (!oCanh.length) return;
    const canh = [...canhGoc], co = oCanh.findIndex(e => e.dataset.canhTinh === vung());
    if (co >= 0) [canh[1], canh[co]] = [canh[co], canh[1]];
    oCanh.forEach((e, i) => { if (e.innerHTML !== canh[i]) e.innerHTML = canh[i]; });
    if (co >= 0 || chuaChonTinh()) return;
    const ten = $(`[data-tinh="${vung()}"]`).dataset.ten, anh = $('img', oCanh[1]);
    anh.removeAttribute('srcset');
    anh.src = `assets/anh/vung/cua-${vung()}.webp`;
    anh.alt = 'Phong cảnh ' + ten;
    $('b', oCanh[1]).textContent = ten;
  }

  // Nút nổi Zalo, gọi điện che mất giá trong phiếu trên điện thoại, nên chờ khách kéo qua phần đầu trang mới hiện (css/dia-phuong.css)
  new IntersectionObserver(ds => document.body.classList.toggle('dang-xem-phieu', ds.at(-1).isIntersecting), { rootMargin: '0px 0px -20% 0px' }).observe(phieu.closest('section'));

  // Ảnh ba người trong đội: cuộn tới thì ô cửa trồi lên, từng người bước ra. Cuộn qua rồi thì dừng cho nhẹ máy.
  const doi = $('.ba-nguoi');
  if (doi && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    doi.classList.add('ba-nguoi--cho');
    new IntersectionObserver(ds => {
      const d = ds.at(-1);
      if (d.intersectionRatio >= .45) doi.classList.remove('ba-nguoi--cho');
      doi.classList.toggle('ba-nguoi--nghi', !d.isIntersecting);
    }, { threshold: [0, .45] }).observe(doi);
  }

  // ---------- Tổng tiền năm đầu trong bài viết ----------
  const veTong = () => $$('[data-tong]').forEach(e => { const ma = e.dataset.tong; e.textContent = gia(ma) ? tu(ma) + tien(gia(ma) * 12 + PHI) : 'Liên hệ'; });

  // data-neu-bang="sky giga mien-bac": câu này chỉ đúng khi hai gói cùng giá. Bảng giá đổi mà hết bằng nhau thì câu tự ẩn.
  $$('[data-neu-bang]').forEach(e => { const [a, b, noi] = e.dataset.neuBang.split(' '); e.hidden = gia(a, noi) !== gia(b, noi); });

  // ---------- Văn phòng gần khách ----------
  // Trang Hà Nội: phường, xã nào gắn với văn phòng nào ghi ở js/ha-noi.js. Trang miền Bắc: lấy cả danh sách của tỉnh.
  const tenThuong = noi => noi.ten.charAt(0).toLowerCase() + noi.ten.slice(1); // "phường Từ Liêm" khi đứng giữa câu
  const nhomVp = $$('.vp-nhom'), gan = $('[data-gan]'), hep = matchMedia('(max-width: 899px)');
  if (hep.matches) nhomVp.forEach(n => { n.open = false; });
  function veGan() {
    const noi = noiO?.get(vung()), tinh = !noiO && !chuaChonTinh() && $(`[data-tinh="${vung()}"]`);
    const dong = noi ? $(`[data-vp="${noi.vanPhong}"]`) : tinh ? $('[data-vp]', tinh) : null;
    $$('.vp-gan').forEach(e => e.classList.remove('vp-gan'));
    gan.hidden = !dong;
    $$('[data-gan-chung]').forEach(e => { e.hidden = !!dong; });
    $$('[data-gan-chu]').forEach(e => { e.hidden = !dong; });
    if (!dong) return;
    const ten = 'FPT Telecom ' + dong.dataset.vp, diaChi = $('span', dong).textContent, tinhNao = tinh ? tinh.dataset.ten : 'Hà Nội', soVp = tinh ? $$('[data-vp]', tinh).length : 0;
    $$('[data-gan-chu]').forEach(e => { e.textContent = noi ? `Gần ${tenThuong(noi)} có ${ten}: ${diaChi}. Mời bạn ghé khi tiện.` : soVp > 1 ? `${tinhNao} có ${soVp} văn phòng, trong đó có ${ten}: ${diaChi}.` : `${ten}: ${diaChi}. Mời bạn ghé khi tiện.`; });
    $('[data-gan-noi]', gan).textContent = noi ? `Gần ${tenThuong(noi)}` : `Tại ${tinhNao}`;
    $('[data-gan-ten]', gan).textContent = ten;
    $('[data-gan-dia-chi]', gan).textContent = diaChi + ', ' + tinhNao;
    $('[data-gan-gio]', gan).textContent = $('small', dong)?.textContent || '';
    $('[data-gan-ban-do]', gan).href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`FPT Telecom, ${diaChi}, ${tinhNao}`);
    dong.classList.add('vp-gan');
    const nhom = dong.closest('.vp-nhom');
    if (tinh) nhom.classList.add('vp-gan');
    if (tinh || hep.matches) nhomVp.forEach(n => { n.open = n === nhom; });
  }
  // Dòng dưới giá ở banner trang Hà Nội: nói rõ giá đang hiện là giá ở đâu, bấm vào thì mở ô chọn nơi ở của phiếu
  const giaO = $('[data-gia-o]'), moNoi = $('[data-mo-noi]');
  function veGiaO() {
    if (!giaO) return;
    const noi = noiO.get(vung());
    giaO.textContent = noi ? `Giá ở ${tenThuong(noi)}.` : `Giá ghi nhận ở ${vung() === 'ha-noi-ngoai-thanh' ? 'xã' : 'phường'}.`;
    moNoi.textContent = noi ? 'Đổi khu vực' : 'Chọn khu vực bạn đang ở';
    $('[data-gia-o-duoi]').hidden = !!noi;
  }
  moNoi?.addEventListener('click', () => $('.tra-gia__vung .o-chon', phieu).click());

  // Bấm "Xem giá tại ..." trong thẻ tỉnh: đổi giá cả trang rồi đưa khách về phiếu báo giá
  addEventListener('click', e => {
    const nut = e.target.closest?.('[data-chon-tinh]');
    if (!nut) return;
    chonVung(nut.dataset.chonTinh);
    phieu.scrollIntoView();
  });

  const veHet = () => { veTu(); vePhieu(); veTong(); veGan(); veCanh(); veGiaO(); };
  addEventListener('doi-vung', () => { veHet(); dispatchEvent(new CustomEvent('bia-chon', { detail: 1 })); });
  veHet();
})();
