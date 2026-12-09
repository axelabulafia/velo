/* Video de ayuda del registro a la Red Velo.
   Cualquier link con la clase "js-video-registro" abre el video en una ventana.
   En pantallas verticales (celular) usa el corte 9:16; en el resto, el 16:9. */
(function () {
  var css = '' +
    '.vr-dialog{border:0;padding:0;background:transparent;max-width:none;max-height:none;overflow:visible;}' +
    '.vr-dialog::backdrop{background:rgba(22,22,44,.82);}' +
    '.vr-box{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px;}' +
    '.vr-box video{display:block;border-radius:14px;background:#372b4d;box-shadow:0 20px 60px rgba(0,0,0,.45);' +
    'max-width:92vw;max-height:84vh;}' +
    '.vr-box.v video{height:min(84vh,calc((92vw - 8px) * 16 / 9));width:auto;aspect-ratio:9/16;}' +
    '.vr-box.h video{width:min(92vw,1100px);height:auto;aspect-ratio:16/9;}' +
    '.vr-close{position:absolute;top:10px;right:10px;z-index:2;width:36px;height:36px;border-radius:50%;border:0;cursor:pointer;' +
    'background:#f6f1e7;color:#372b4d;font:600 20px/36px Inter,system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3);}' +
    '.vr-cap{color:rgba(245,241,234,.8);font:400 13px/1.4 Inter,system-ui,sans-serif;text-align:center;}' +
    '.vr-link{display:inline-flex;align-items:center;gap:6px;font-size:14px;text-decoration:underline;' +
    'text-underline-offset:3px;cursor:pointer;background:none;border:0;padding:0;color:inherit;font-family:inherit;}' +
    '.vr-link svg{width:16px;height:16px;flex:none;}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var dlg, box, vid;
  function armar() {
    dlg = document.createElement('dialog');
    dlg.className = 'vr-dialog';
    dlg.setAttribute('aria-label', 'Cómo sumarte a la Red Velo, en 1 minuto');
    dlg.innerHTML = '<div class="vr-box"><button class="vr-close" type="button" aria-label="Cerrar">×</button>' +
      '<video controls playsinline muted preload="none"></video>' +
      '<div class="vr-cap">Así es el formulario, paso a paso · Demostración con datos ficticios</div></div>';
    document.body.appendChild(dlg);
    box = dlg.querySelector('.vr-box'); vid = dlg.querySelector('video');
    dlg.querySelector('.vr-close').addEventListener('click', cerrar);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) cerrar(); });
    dlg.addEventListener('close', function () { vid.pause(); });
  }
  function abrir(e) {
    if (e) e.preventDefault();
    if (!dlg) armar();
    var vertical = window.matchMedia('(orientation: portrait)').matches;
    var n = vertical ? 'vertical' : 'horizontal';
    box.className = 'vr-box ' + (vertical ? 'v' : 'h');
    if (vid.dataset.n !== n) {
      vid.dataset.n = n;
      vid.poster = '/video/registro-' + n + '.jpg';
      vid.src = '/video/registro-' + n + '.mp4';
    }
    vid.currentTime = 0;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'red_velo_video_ayuda', origen: (e && e.currentTarget && e.currentTarget.dataset.origen) || '' });
  }
  function cerrar() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); vid.pause(); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.js-video-registro');
    if (a) { e.preventDefault(); abrir({ preventDefault: function () {}, currentTarget: a }); }
  });
})();
