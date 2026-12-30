// Dùng chung cho mọi trang: giá theo khu vực, hạn ưu đãi, danh sách gói trong form, hộp thoại, gợi ý gói, menu, cảnh chân trang.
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
  // Mục đầu của KHU_VUC là mục mặc định. Trang Hà Nội có lựa chọn dạng "mã giá|tên phường" (js/ha-noi.js), trang khác chỉ lấy phần mã giá.
  const coVung = ma => window.KHU_VUC.some(v => v[0] === ma);
  let vung = null;
  try { vung = sessionStorage.getItem(NHO); } catch { /* máy khách chặn lưu */ }
  vung = [vung, vung?.split('|')[0]].find(coVung) || window.KHU_VUC[0][0];
  const nho = () => { try { sessionStorage.setItem(NHO, vung); } catch { /* bỏ qua */ } };
  if (window.CHON_VUNG) nho(); // từ trang của một vùng qua trang chủ thì vẫn thấy đúng giá vùng đó
  const gia = (ma, noi = vung) => GOI[ma].gia[noi.split('|')[0]] ?? GOI[ma].gia[CHUNG];
  const sauGiam = ma => Math.round(gia(ma) * (1 - UU_DAI.giam));

  $$('select[data-chon-vung]').forEach(o => {
    window.KHU_VUC.forEach(([ma, ten]) => o.add(new Option(ten, ma)));
    o.addEventListener('change', () => { vung = o.value; nho(); veGia(); });
  });

  // Chỗ nào trên trang cần giá thì ghi thuộc tính, không ghi số cứng:
  //   data-gia-cua="sky"            giá gói Sky ở khu vực đang chọn
  //   data-gia-tai="sky ha-noi-..." giá gói Sky ở một khu vực cố định
  //   data-gia-min="giga sky"       giá thấp hơn trong các gói
  //   data-chenh="sky-f1 sky"       gói trước hơn gói sau bao nhiêu, thêm mã khu vực ở cuối nếu muốn cố định một nơi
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
    $$('[data-chenh]').forEach(e => { const [a, b, noi] = e.dataset.chenh.split(' '); e.textContent = tien(gia(a, noi) - gia(b, noi)); });
    goiY();
    veO();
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

  // ---------- Bảng chọn thay cho danh sách xổ xuống của trình duyệt ----------
  // Thẻ select vẫn nằm trong trang (ẩn đi) và giữ giá trị, nên form và phần tính giá không phải biết có bảng này.
  // Máy tính: bảng mở ngay dưới ô. Điện thoại: bảng trượt lên từ mép dưới.
  const boDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();
  const tao = (the, lop, chu) => { const e = document.createElement(the); if (lop) e.className = lop; if (chu) e.textContent = chu; return e; };
  const tocDo = so => so >= 1000 ? so / 1000 + ' Gbps' : so + ' Mbps';
  const oChon = $$('select').map(goc => {
    const nhan = goc.closest('label'), nut = tao('button', 'o-chon');
    nut.type = 'button';
    nut.setAttribute('aria-haspopup', 'dialog');
    goc.hidden = true;
    goc.after(nut);
    const o = { goc, nut, khung: nhan.matches('.vung-tren, .tra-gia__vung, .chon-vung') ? nhan : nut, ten: goc.getAttribute('aria-label') || ($('span', nhan) || nhan.firstChild).textContent.trim() };
    nhan.addEventListener('click', e => { e.preventDefault(); moChon(o); });
    nut.addEventListener('keydown', e => { if (/^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); moChon(o); } });
    goc.addEventListener('change', veO);
    return o;
  });
  // Ghi lựa chọn hiện tại lên nút. Ô nhỏ ở đầu trang bỏ tên tỉnh cũ, bỏ chữ "Phường ..., Hà Nội" cho vừa chỗ.
  function veO() {
    oChon.forEach(({ goc, nut, khung, ten }) => {
      const chu = goc.selectedOptions[0]?.text || '';
      nut.textContent = khung.matches('.vung-tren') && !chu.startsWith('TP.HCM') ? window.CHON_VUNG?.ngan?.[goc.value] || chu.replace(/ \(.*/, '').replace(/^(?:Phường|Xã) (.*), Hà Nội$/, '$1') : chu;
      nut.setAttribute('aria-label', ten + ': ' + chu);
    });
  }
  addEventListener('DOMContentLoaded', veO); // js/trang-chu.js có đặt sẵn vài ô sau khi tệp này chạy

  const bangChon = tao('dialog', 'chon');
  bangChon.setAttribute('aria-labelledby', 't-chon');
  bangChon.innerHTML = `<div class="chon__trong"><h2 id="t-chon"></h2><button class="hop__dong" type="button" data-dong aria-label="Đóng"><svg class="bt" aria-hidden="true"><use href="#h-dong"/></svg></button>
    <label class="chon__tim"><svg class="bt" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4.5 4.5"/></svg><input type="text" role="combobox" aria-expanded="true" aria-controls="ds-chon" aria-autocomplete="list" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></label>
    <p class="chon__loi"></p><div class="chon__ds" id="ds-chon" role="listbox" tabindex="-1" autofocus aria-labelledby="t-chon"></div><p class="chon__het" role="status"></p></div>`;
  document.body.append(bangChon);
  const oTim = $('input', bangChon), dsChon = $('.chon__ds', bangChon);
  let dangChon = null, cacDong = [], dongTro = null;

  // Mỗi loại ô có lời dẫn riêng và thông tin phụ riêng cho từng dòng
  function loaiO(goc) {
    if (goc.matches('[data-chon-vung]')) {
      const thapNhat = ma => tien(Math.min(...['giga', 'sky'].map(g => gia(g, ma)).filter(Boolean)));
      if (window.CHON_VUNG) return { ...window.CHON_VUNG, dong: x => window.CHON_VUNG.dong(x, thapNhat) }; // trang của một vùng: js/ha-noi.js, js/mien-bac.js
      return {
        ten: 'Bạn ở khu vực nào?', tim: 'Tìm tỉnh, thành phố, tên cũ', loi: 'Giá ghi kèm là cước Internet thấp nhất mỗi tháng.',
        het: 'Chưa có nơi này trong bảng giá. Bạn chọn “Toàn quốc”, nhân viên sẽ báo đúng giá khi gọi lại.',
        nhom: ds => [['', ds.slice(0, 1)], ['Hà Nội và TP.HCM', ds.slice(1, 6), 'luoi'], ['Tỉnh, thành phố khác', ds.slice(6)]],
        dong: x => {
          const [, ten, cu] = x.text.match(/^(.*?)(?: \((.*)\))?$/);
          return { ten, phu: cu ? 'gồm ' + cu : x.value === CHUNG ? 'Chưa rõ thì chọn mục này' : '', gia: thapNhat(x.value), khac: window.TEN_KHAC[x.value] || [] };
        }
      };
    }
    if (goc.matches('[name=service], [data-tinh-goi]')) return {
      ten: 'Chọn gói cước', tim: 'Tìm tên gói', loi: `Giá mỗi tháng ở khu vực: ${window.KHU_VUC.find(v => v[0] === vung)[1]}.${$('option[value^=Camera]', goc) ? ' Camera mua một lần.' : ''}`,
      het: 'Không có gói tên như vậy. Bạn xóa bớt chữ để xem lại danh sách.',
      dong: x => {
        const ma = GOI[x.value] ? x.value : Object.keys(GOI).find(m => GOI[m].ten === x.value), g = GOI[ma];
        return g ? { ten: g.ten, phu: g.xuong ? `Tải xuống ${tocDo(g.xuong)}, tải lên ${tocDo(g.len)}` : '', gia: chuGia(gia(ma)), khac: [] } : { ten: x.text, phu: 'Nhân viên gợi ý khi gọi lại', khac: [] };
      }
    };
    return { ten: '', dong: x => ({ ten: x.text, khac: [] }) };
  }

  function moChon(o) {
    if (bangChon.open) return;
    dangChon = o;
    const loai = loaiO(o.goc), con = [...o.goc.children];
    const nhom = loai.nhom ? loai.nhom(con) : con.some(x => x.label && x.matches('optgroup')) ? con.map(x => x.matches('optgroup') ? [x.label, [...x.children]] : ['', [x]]) : [['', con]];
    $('h2', bangChon).textContent = loai.ten || o.ten;
    $('.chon__loi', bangChon).textContent = loai.loi || '';
    $('.chon__het', bangChon).dataset.loi = loai.het || '';
    oTim.value = ''; oTim.placeholder = loai.tim || '';
    oTim.setAttribute('aria-label', loai.tim || '');
    bangChon.classList.toggle('chon--gon', !loai.tim);
    cacDong = [];
    dsChon.replaceChildren(...nhom.map(([ten, ds, kieu], i) => {
      const khoi = tao('div', kieu ? 'chon__nhom chon__nhom--' + kieu : 'chon__nhom');
      khoi.setAttribute('role', 'group');
      if (ten) { const t = tao('p', 'chon__ten', ten); t.id = 'nhom-chon-' + i; khoi.setAttribute('aria-labelledby', t.id); khoi.append(t); }
      ds.forEach(x => {
        const tin = loai.dong(x), dong = tao('div', 'chon__dong'), chu = tao('span'), phu = tao('small', '', tin.phu);
        dong.id = 'chon-' + cacDong.length;
        dong.setAttribute('role', 'option');
        dong.setAttribute('aria-selected', x.selected);
        chu.append(tao('b', '', tin.ten), phu);
        dong.append(chu);
        if (tin.gia) dong.append(tao('i', '', tin.gia));
        khoi.append(dong);
        cacDong.push({ dong, phu, tin, giaTri: x.value, tim: boDau([x.text, loai.nhom ? tin.tim : ten].join(' ')), khac: tin.khac.map(k => [k].flat()).map(k => [k[0], boDau(k.at(-1))]) }); // khac: tên khác để tìm, hoặc [chữ hiện ra, chữ để tìm]
      });
      return khoi;
    }));
    loc();
    o.nut.setAttribute('aria-expanded', 'true');
    bangChon.showModal();
    datCho();
    tro(cacDong.find(d => d.dong.getAttribute('aria-selected') === 'true') || cacDong[0]);
    const { dong } = dongTro;
    dsChon.scrollTop = dong.offsetTop - (dsChon.clientHeight - dong.offsetHeight) / 2;
    // Điện thoại: không đặt con trỏ vào ô tìm, vì bàn phím sẽ che mất danh sách.
    if (loai.tim && matchMedia('(hover: hover) and (pointer: fine)').matches) oTim.focus();
  }

  // Tìm không cần dấu, gõ liền hay rời đều được: "da lat", "tphcm", "kien giang".
  // Có nơi đúng cả cụm "ha dong" thì chỉ hiện nơi đó, không hiện nơi có chữ "ha" và chữ "dong" nằm rời nhau.
  const dungCum = (chu, tim) => (' ' + chu).includes(' ' + tim);
  const khopRoi = (chu, tim) => tim.split(' ').every(t => (' ' + chu).includes(' ' + t)) || (tim.length > 2 && chu.replace(/ /g, '').startsWith(tim.replace(/ /g, '')));
  function loc() {
    const tim = boDau(oTim.value), khop = cacDong.some(d => dungCum(d.tim, tim) || d.khac.some(k => dungCum(k[1], tim))) ? dungCum : khopRoi;
    let so = 0;
    cacDong.forEach(d => {
      const thayKhac = tim && !khop(d.tim, tim) ? d.khac.find(k => khop(k[1], tim)) : null, co = !tim || khop(d.tim, tim) || !!thayKhac;
      d.dong.hidden = !co; so += co;
      d.phu.textContent = thayKhac ? 'có ' + thayKhac[0] : d.tin.phu;
    });
    $$('.chon__nhom', dsChon).forEach(k => { k.hidden = !$('.chon__dong:not([hidden])', k); });
    const het = $('.chon__het', bangChon);
    het.textContent = so ? '' : het.dataset.loi;
    if (!so && cacDong[0].giaTri === window.KHU_VUC[0][0]) { cacDong[0].dong.hidden = cacDong[0].dong.parentElement.hidden = false; } // luôn còn một mục để chọn
    if (bangChon.open) { dsChon.scrollTop = 0; tro(cacDong.find(d => !d.dong.hidden)); }
  }
  function tro(d) {
    dongTro?.dong.classList.remove('dang-tro');
    dongTro = d || null;
    d?.dong.classList.add('dang-tro');
    [oTim, dsChon].forEach(e => d ? e.setAttribute('aria-activedescendant', d.dong.id) : e.removeAttribute('aria-activedescendant'));
  }
  function datCho() {
    if (!bangChon.open) return;
    const s = bangChon.style, manHinh = window.visualViewport;
    if (!matchMedia('(min-width: 700px) and (min-height: 560px)').matches) { // khi bàn phím hiện lên thì bảng nằm ngay trên bàn phím
      const cao = manHinh?.height || innerHeight;
      s.cssText = `--cao-xem: ${cao}px; bottom: ${Math.max(0, innerHeight - cao - (manHinh?.offsetTop || 0))}px`;
      return;
    }
    const k = dangChon.khung.getBoundingClientRect(), rong = Math.max(k.width, oTim.placeholder ? 380 : 230), ho = dangChon.khung.matches('.tra-gia__vung') ? 20 : 8;
    const duoi = innerHeight - k.bottom - ho - 12, tren = k.top - 20, len = duoi < 300 && tren > duoi;
    s.cssText = `width: ${rong}px; left: ${Math.max(12, Math.min(k.left, document.documentElement.clientWidth - rong - 12))}px; max-height: ${Math.min(500, len ? tren : duoi)}px; ${len ? `bottom: ${innerHeight - k.top + ho}px` : `top: ${k.bottom + ho}px`}`;
    bangChon.classList.toggle('chon--len', len);
  }
  function lay(d) {
    const { goc } = dangChon;
    goc.value = d.giaTri;
    bangChon.close();
    goc.dispatchEvent(new Event('change', { bubbles: true }));
  }
  oTim.addEventListener('input', loc);
  dsChon.addEventListener('click', e => { const d = cacDong.find(x => x.dong === e.target.closest('.chon__dong')); if (d) lay(d); });
  dsChon.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const d = cacDong.find(x => x.dong === e.target.closest('.chon__dong')); if (d && d !== dongTro) tro(d); });
  bangChon.addEventListener('keydown', e => {
    if (e.isComposing || e.target.closest('button')) return;
    const thay = cacDong.filter(d => !d.dong.hidden), i = thay.indexOf(dongTro), toi = { ArrowDown: i + 1, ArrowUp: i - 1, PageDown: i + 6, PageUp: i - 6 }[e.key];
    if (e.key === 'Enter' && dongTro) { e.preventDefault(); lay(dongTro); } else if (toi !== undefined && thay.length) {
      e.preventDefault();
      tro(thay[Math.max(0, Math.min(thay.length - 1, toi))]);
      dongTro.dong.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  });
  bangChon.addEventListener('close', () => { dangChon.nut.removeAttribute('aria-expanded'); dangChon.nut.focus({ preventScroll: true }); });
  addEventListener('resize', datCho);
  window.visualViewport?.addEventListener('resize', datCho);
  window.visualViewport?.addEventListener('scroll', datCho);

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
      if (o) { o.value = nut.dataset.chon || ''; $('form', hop).dataset.guiDon = nut.dataset.nguon || 'popup'; $('[data-bao]', hop).textContent = ''; uuDaiHop(); veO(); }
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

  // Khách gửi form xong: đóng form, mở hộp cảm ơn, nhắc lại số khách vừa để lại và tung giấy màu.
  const hopCamOn = $('#hop-cam-on');
  if (hopCamOn?.showModal) {
    addEventListener('submit', () => { $('img', hopCamOn).loading = 'eager'; }, true); // đơn đang gửi thì tải sẵn ảnh
    addEventListener('gui-don-xong', e => {
      const so = $('[data-so-khach]', hopCamOn), dau = $('.xong__dau', hopCamOn), mau = ['#2b6bf0', '#ff8a2b', '#22b455', '#ffc83d'];
      so.hidden = !e.detail?.phone;
      $('b', so).textContent = (e.detail?.phone || '').replace(/^(\d{4})(\d{3})(\d+)$/, '$1 $2 $3');
      $$('i', dau).forEach(m => m.remove());
      for (let i = 0; i < 22; i++) {
        const manh = tao('i'), goc = (i + Math.random()) / 22 * 2 * Math.PI, xa = 80 + Math.random() * 110;
        manh.style.cssText = `--x:${(Math.cos(goc) * xa * 1.25).toFixed()}px;--y:${(Math.sin(goc) * xa - 30).toFixed()}px;--r:${(Math.random() * 500 - 250).toFixed()}deg;--tre:${(.2 + Math.random() * .12).toFixed(2)}s;--m:${mau[i % 4]}`;
        dau.prepend(manh);
      }
      $('[data-bao]', e.target).textContent = ''; // đã có hộp này thì không cần dòng chữ nhỏ dưới nút
      $$('dialog[open]').forEach(d => d.close());
      hopCamOn.showModal();
    });
  }

  // Chân trang: cuộn tới logo lớn thì ba thiết bị lần lượt lướt lên rồi lơ lửng. Cuộn đi hẳn rồi quay lại thì chạy lại.
  const canh = $('.chan__canh');
  if (canh && 'IntersectionObserver' in window) {
    canh.classList.add('chan__canh--cho');
    new IntersectionObserver(ds => {
      const { isIntersecting, intersectionRatio } = ds[ds.length - 1];
      if (isIntersecting) $$('img', canh).forEach(a => { a.loading = 'eager'; }); // ảnh đang ẩn thì trình duyệt có thể chưa tự tải
      if (intersectionRatio >= .35) canh.classList.remove('chan__canh--cho');
      else if (!isIntersecting) canh.classList.add('chan__canh--cho');
    }, { threshold: [0, .35] }).observe(canh);
  }

  // Quầng sáng trong thẻ đi theo con trỏ: ở đây chỉ ghi vị trí vào --x, --y, còn màu và độ sáng nằm ở css/hieu-ung.css.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let cho = 0, chuot;
    addEventListener('pointermove', e => {
      chuot = e;
      cho = cho || requestAnimationFrame(() => {
        cho = 0;
        const the = chuot.target.closest?.('.the, .tin-the, .goi-the, .uu-dai__the');
        if (!the) return;
        const k = the.getBoundingClientRect();
        the.style.setProperty('--x', ((chuot.clientX - k.left) / k.width * 100).toFixed(1) + '%');
        the.style.setProperty('--y', ((chuot.clientY - k.top) / k.height * 100).toFixed(1) + '%');
      });
    }, { passive: true });
  }

  window.TRANG = { $, $$, GOI, conUuDai, tien, gia, sauGiam, themGoi, vung: () => vung, chonVung: ma => { vung = ma; nho(); veGia(); } };
  veGia();
})();
