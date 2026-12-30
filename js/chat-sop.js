// Khung chat SOP của FPT: tin nhắn của khách về tài khoản SOP có mã bên dưới.
// Góc đứng, lời chào, ô khách phải điền, màu, giờ tự mở khung: chỉnh trong trang quản lý SOP, không nằm ở đây.
// Độ cao của bong bóng trên điện thoại: mục "Khung chat SOP" trong css/trang.css.
// Đơn đăng ký trên trang không đi qua hệ thống này, xem dòng stopImmediatePropagation trong js/form-dang-ky.js.
(() => {
  'use strict';
  const MA_SOP = '3231'; // để trống thì trang không có khung chat
  const NGUON = 'https://portal-sop.fpt.vn/livechat-service/';
  if (!MA_SOP) return;

  // Khung chat nặng, nên chỉ tải khi khách chạm, cuộn, gõ phím, hoặc 3 giây sau khi trang hiện xong.
  const DAU_HIEU = ['pointerdown', 'touchstart', 'keydown', 'scroll'];
  let daTai = false;
  const tai = () => {
    if (daTai) return;
    daTai = true;
    DAU_HIEU.forEach(ten => removeEventListener(ten, tai));
    try { localStorage.setItem('sop_id', MA_SOP); } catch { return; } // trình duyệt chặn lưu thì khung chat không chạy được
    const cho = document.createElement('div');
    cho.id = 'livechat-sop';
    const kieu = document.createElement('link');
    kieu.rel = 'stylesheet';
    kieu.href = NGUON + 'widget.css';
    const ma = document.createElement('script');
    ma.type = 'module';
    ma.crossOrigin = '';
    ma.src = NGUON + 'Widget.js';
    document.head.append(kieu);
    document.body.append(cho, ma);
  };
  DAU_HIEU.forEach(ten => addEventListener(ten, tai, { passive: true }));
  const henGio = () => setTimeout(tai, 3000);
  if (document.readyState === 'complete') henGio();
  else addEventListener('load', henGio, { once: true });
})();
