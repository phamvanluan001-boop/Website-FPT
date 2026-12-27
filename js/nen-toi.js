// Nền sáng, nền tối. Tệp này chạy trước khi trang hiện ra nên không bị nháy màu.
// Khách chưa chọn thì theo cài đặt của máy. Bấm nút mặt trăng ở đầu trang thì trang nhớ lựa chọn đó trên máy của khách.
// Bảng màu của hai nền nằm ở đầu css/trang.css.
(() => {
  'use strict';
  const goc = document.documentElement, NHO = 'nen-trang', may = matchMedia('(prefers-color-scheme: dark)');
  const THANH_TREN = { sang: '#ffffff', toi: '#161f35' }; // màu thanh địa chỉ trên điện thoại, trùng nền đầu trang

  function daChon() {
    try { const mau = localStorage.getItem(NHO); return mau in THANH_TREN ? mau : ''; } catch { return ''; } // máy khách chặn lưu
  }
  function ve(mau) {
    // Chữ, viền, nền đổi cùng lúc: tắt chuyển màu chậm của hiệu ứng rê chuột trong lúc thay bảng màu
    goc.dataset.dangDoi = '';
    goc.dataset.mau = mau;
    if (document.body) void goc.offsetWidth;
    delete goc.dataset.dangDoi;
    let the = document.querySelector('meta[name=theme-color]');
    if (!the) { the = document.createElement('meta'); the.name = 'theme-color'; document.head.append(the); }
    the.content = THANH_TREN[mau];
    document.querySelectorAll('[data-doi-mau]').forEach(nut => {
      nut.setAttribute('aria-pressed', mau === 'toi');
      nut.title = mau === 'toi' ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối';
    });
  }
  const veLai = () => ve(daChon() || (may.matches ? 'toi' : 'sang'));
  veLai();
  may.addEventListener('change', veLai);
  addEventListener('storage', e => { if (!e.key || e.key === NHO) veLai(); }); // khách mở hai cửa sổ thì cả hai cùng đổi
  document.addEventListener('DOMContentLoaded', veLai);

  document.addEventListener('click', e => {
    const nut = e.target.closest?.('[data-doi-mau]');
    if (!nut) return;
    const mau = goc.dataset.mau === 'toi' ? 'sang' : 'toi';
    try { localStorage.setItem(NHO, mau); } catch { /* vẫn đổi màu, chỉ không nhớ */ }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return ve(mau);
    // Màu mới loang ra từ nút vừa bấm
    const o = nut.getBoundingClientRect(), x = o.left + o.width / 2, y = o.top + o.height / 2;
    const xa = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => ve(mau)).ready.then(() => goc.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${xa}px at ${x}px ${y}px)`] },
      { duration: 420, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' }
    )).catch(() => { /* trình duyệt bỏ qua hiệu ứng, màu vẫn đổi */ });
  });
})();
