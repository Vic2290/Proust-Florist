// ===== 事件追蹤：同時送到 GA4 與 Clarity =====
// 在 GA「報表 → 互動 → 事件」可以看到這些事件名稱與次數
function track(eventName, label) {
  if (typeof gtag === 'function') {
    gtag('event', eventName, { item_name: label || '' });
  }
  if (typeof clarity === 'function') {
    clarity('event', eventName);
  }
}

// ===== 商品 Modal：點「查看」時換成對應商品內容 =====
const productModal = document.getElementById('productModal');
productModal.addEventListener('show.bs.modal', function (event) {
  const btn = event.relatedTarget;
  document.getElementById('productModalLabel').textContent = btn.dataset.name;
  const img = document.getElementById('modalImg');
  img.src = btn.dataset.img;
  img.alt = btn.dataset.name;
  document.getElementById('modalDesc').textContent = btn.dataset.desc;
});

// ===== 點選單項目後，手機版自動收合選單 =====
document.querySelectorAll('#mainNav .nav-link, #mainNav .btn').forEach(function (link) {
  link.addEventListener('click', function () {
    const nav = document.getElementById('mainNav');
    if (nav.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});

// ===== 預訂表單：檢查必填欄位，送出後顯示成功訊息 =====
// （目前不會真的寄出資料；進階可串 Google Apps Script 存到 Google Sheet）
const form = document.getElementById('orderForm');
form.addEventListener('submit', function (event) {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  track('submit_order', document.getElementById('product').value);
  document.getElementById('formSuccess').classList.remove('d-none');
  form.reset();
  form.classList.remove('was-validated');
});
