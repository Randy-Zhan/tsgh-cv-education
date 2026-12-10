// 心房顫動衛教：圖片點擊放大（原生 <dialog>）
(function () {
  var dlg = document.querySelector('dialog.lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  var img = dlg.querySelector('img');
  var cap = dlg.querySelector('.lb-cap');
  var opener = null;

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.zoom');
    if (!btn) return;
    var thumb = btn.querySelector('img');
    var fig = btn.closest('figure');
    var fc = fig && fig.querySelector('figcaption');
    opener = btn;
    img.src = btn.getAttribute('data-full');
    img.alt = thumb ? thumb.alt : '';
    cap.textContent = fc ? fc.textContent : '';
    dlg.showModal();
  });

  // 點背景關閉
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () {
    img.removeAttribute('src');
    if (opener) opener.focus();
  });
})();
