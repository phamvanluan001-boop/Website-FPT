// Gửi đơn đăng ký của khách tới email (Web3Forms) và Google Sheet (Apps Script) cùng lúc.
// Một bên nhận được là thành công, nên một dịch vụ hỏng thì khách vẫn không phải gửi lại.
//
// Cách gắn vào một form có sẵn:
//   <form data-gui-don="form-dau-trang">
//     <input name="name"  data-nhan="Họ tên" required>
//     <input name="phone" data-nhan="Số điện thoại" type="tel" inputmode="tel" autocomplete="tel" required>
//     <input name="website" class="an-o-bay" tabindex="-1" autocomplete="off" aria-hidden="true">   ô bẫy bot, ẩn bằng CSS
//     <button type="submit">Đăng ký</button>
//     <p data-bao role="status" aria-live="polite"></p>
//   </form>
// Tên ô được hiểu sẵn: name, phone, email, service, address, message. Tên khác vẫn được gửi, kèm nhãn data-nhan.
// Gửi xong thì form phát ra sự kiện "gui-don-xong", js/chung.js nghe để mở hộp cảm ơn.
window.SITE_FORMS = Object.assign({
  web3formsKey: '0e1d646c-e530-4fc0-9606-48de8ddd6fcf',   // Access Key của Web3Forms. Key được phép công khai; hộp thư nhận do key quyết định.
  endpoint: 'https://script.google.com/macros/s/AKfycbyes2lGx5cM6TMIqKdNGIS1_KV_x8xDw8WwVP4rhnJ1GqSOYQkOol-wu0rkEfoBD2Dh/exec',       // Địa chỉ Google Apps Script đuôi /exec, xem HUONG-DAN-GOOGLE-SHEET.md
  siteName: 'Tư vấn Internet FPT',       // Tên hiện ở người gửi trong email báo khách
  phone: '0386655386', // Số để khách gọi khi gửi không được, viết liền: 0900000000
  zalo: '',           // Để trống thì dùng số ở trên
  thanks: 'Đã nhận yêu cầu. Nhân viên tư vấn sẽ liên hệ bạn sớm nhất.' // chỉ hiện khi trang không có hộp cảm ơn
}, window.SITE_FORMS);

(() => {
  'use strict';
  const C = window.SITE_FORMS;
  const SLOW = 8000;      // quá thời gian này chưa có trả lời thì gửi thêm lượt thứ hai, không hủy lượt đầu
  const RETRY = 1000;     // lượt đầu lỗi mạng hoặc máy chủ bận thì chờ rồi gửi lại
  const DEADLINE = 22000; // quá thời gian này thì báo khách gọi điện thay vì bắt chờ
  const KNOWN = { name: 'Họ tên', phone: 'Số điện thoại', email: 'Email', service: 'Dịch vụ', address: 'Địa chỉ', message: 'Lời nhắn' };
  const cleanPhone = value => String(value || '').replace(/\D/g, '').replace(/^84(?=\d{9,10}$)/, '0');

  // Chỉ báo có một khách đăng ký, không gửi tên, số điện thoại hay địa chỉ cho Google.
  const counted = new Set();
  function trackLead(lead) {
    if (lead.website) return; // ô bẫy bị điền: nhiều khả năng là bot
    const once = (lead.phone || lead.email) + '|' + lead.service;
    if (counted.has(once)) return; // khách bấm gửi lại cùng một yêu cầu: chỉ tính một lần
    counted.add(once);
    window.siteTrack?.('gui_form', { vi_tri: lead.source, goi_cuoc: lead.service });
  }

  function buildMail(lead) {
    const rows = [
      ...Object.keys(KNOWN).map(key => [KNOWN[key], lead[key]]),
      ...Object.entries(lead.extra),
      ['Zalo', lead.phone && 'https://zalo.me/' + lead.phone],
      ['Nguồn quảng cáo', lead.ads], ['Trang gửi', lead.page], ['Mã đơn', lead.id]
    ].filter(row => row[1]);
    return {
      access_key: C.web3formsKey,
      from_name: C.siteName || location.hostname,
      subject: (lead.website ? '[Nghi spam] ' : '') + 'Khách mới: ' + [lead.name, lead.phone, lead.service].filter(Boolean).join(', '),
      // Tên ô phải KHÔNG DẤU vì Web3Forms làm vỡ chữ có dấu ở tên ô. Nội dung có dấu thì bình thường.
      'KHACH MOI': rows.map(row => row[0] + ': ' + row[1]).join('\n')
    };
  }

  async function post(url, type, data) {
    const response = await fetch(url, {
      method: 'POST', credentials: 'omit',
      keepalive: true, // khách đóng trang ngay sau khi bấm thì trình duyệt vẫn cố gửi nốt
      headers: { 'Content-Type': type, Accept: 'application/json' }, body: JSON.stringify(data)
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok && String(result.success) === 'true') return;
    const error = new Error(result.message || result.body?.message || 'HTTP ' + response.status);
    error.permanent = response.status < 500 && response.status !== 429; // sai key, hết hạn mức: gửi lại cũng vô ích
    throw error;
  }

  // Tối đa 2 lượt. Lượt nào được nhận trước thì tính là xong.
  function send(label, attempt) {
    return new Promise((resolve, reject) => {
      let second = false, open = 0, timer;
      const go = () => {
        open++;
        attempt().then(() => { clearTimeout(timer); resolve(); }, error => {
          open--;
          console.warn('[Form]', label, error.message);
          if (error.permanent) { clearTimeout(timer); second = true; }
          else if (!second) { clearTimeout(timer); timer = setTimeout(again, RETRY); }
          if (second && !open) reject(error);
        });
      };
      const again = () => { if (!second) { second = true; go(); } };
      timer = setTimeout(again, SLOW);
      go();
    });
  }

  // Dùng riêng được: await sendLead({ name, phone, service, source, extra: { 'Khu vực': '...' } })
  window.sendLead = async input => {
    const lead = {
      name: '', email: '', service: '', address: '', message: '', website: '', source: 'form', extra: {}, ...input,
      phone: cleanPhone(input.phone), id: Date.now().toString(36).toUpperCase(),
      page: location.href.split('#')[0].slice(0, 500), ads: window.siteAdSource?.() || ''
    };
    const channels = [];
    if (C.web3formsKey) channels.push(send('Web3Forms', () => post('https://api.web3forms.com/submit', 'application/json', buildMail(lead))));
    // Apps Script không trả lời yêu cầu preflight, nên phải gửi JSON dưới dạng text/plain.
    if (C.endpoint) channels.push(send('Google Sheet', () => post(C.endpoint, 'text/plain;charset=utf-8', { ...lead, consent: true })));
    if (!channels.length) throw new Error('Chưa cài nơi nhận đơn');
    const received = Promise.any(channels);
    received.then(() => trackLead(lead), () => {}); // tính cả khi xác nhận về trễ
    let timer;
    const late = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Quá thời gian chờ')), DEADLINE); });
    try { await Promise.race([received, late]); } finally { clearTimeout(timer); }
  };

  // Chỉ lấy chữ của nhãn, không lấy chữ của các lựa chọn nằm bên trong nhãn.
  const labelText = field => [...(field.labels?.[0]?.childNodes || [])].filter(node => node.nodeType === 3 || !node.querySelector?.('input,select,textarea') && !/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(node.nodeName)).map(node => node.textContent).join(' ').replace(/\s+/g, ' ').trim();

  function readForm(form) {
    const lead = { source: form.dataset.guiDon || form.id || 'form', extra: {} };
    for (const field of form.elements) {
      const name = field.name;
      if (!name || field.disabled || /^(submit|button|reset|file|password)$/.test(field.type) || (/^(checkbox|radio)$/.test(field.type) && !field.checked)) continue;
      const value = String(field.value || '').trim();
      if (!value) continue;
      const add = old => old ? old + ', ' + value : value;
      if (name in KNOWN || name === 'website') lead[name] = add(lead[name]);
      else { const label = field.dataset.nhan || labelText(field) || field.placeholder || name; lead.extra[label] = add(lead.extra[label]); }
    }
    return lead;
  }

  function say(form, text, kind) {
    let box = form.querySelector('[data-bao]');
    if (!box) { box = document.createElement('p'); box.dataset.bao = ''; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); form.append(box); }
    box.dataset.loai = kind || '';
    box.textContent = text;
    return box;
  }

  function help(form) {
    const box = say(form, 'Chưa gửi được yêu cầu. Bạn liên hệ trực tiếp giúp chúng tôi: ', 'loi');
    const zalo = C.zalo || C.phone;
    [[C.phone && 'tel:' + C.phone, 'Gọi ngay'], [zalo && 'https://zalo.me/' + zalo, 'Nhắn Zalo']].forEach(([href, text]) => {
      if (!href) return;
      const link = document.createElement('a');
      link.href = href; link.textContent = text;
      if (href.startsWith('http')) { link.target = '_blank'; link.rel = 'noopener'; }
      box.append(' ', link);
    });
  }

  // Nghe ở window, bắt trước mọi script khác. Khung chat SOP có sẵn phần chép form khách gửi trên trang về hệ thống của FPT:
  // dừng lượt gửi tại đây để đơn chỉ tới những nơi ghi ở đầu tệp, đúng như chính sách bảo mật.
  window.addEventListener('submit', async event => {
    const form = event.target.closest?.('form[data-gui-don]');
    if (!form) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (form.dataset.dangGui) return;
    const lead = readForm(form);
    const phoneField = form.elements.phone;
    if (phoneField && (phoneField.required || lead.phone) && !/^0\d{9,10}$/.test(cleanPhone(lead.phone))) {
      say(form, 'Số điện thoại chưa đúng. Ví dụ: 0900 000 000.', 'loi');
      phoneField.setAttribute('aria-invalid', 'true'); phoneField.focus();
      return;
    }
    phoneField?.removeAttribute('aria-invalid');
    const button = event.submitter || form.querySelector('[type=submit],button:not([type])');
    form.dataset.dangGui = '1';
    if (button) button.disabled = true;
    say(form, 'Đang gửi…');
    try {
      await window.sendLead(lead);
      say(form, C.thanks, 'xong');
      form.reset();
      form.dispatchEvent(new CustomEvent('gui-don-xong', { bubbles: true, detail: { ...lead, phone: cleanPhone(lead.phone) } }));
    }
    catch (error) { console.warn('[Form]', error.message); help(form); }
    finally { delete form.dataset.dangGui; if (button) button.disabled = false; }
  }, true);
})();
