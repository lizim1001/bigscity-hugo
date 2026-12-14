(() => {
  'use strict';

  const toggle = document.querySelector('[data-explore-toggle]');
  const dialog = document.getElementById('explore-dialog');
  if (!toggle || typeof dialog?.showModal !== 'function') return;

  function syncLabel() {
    const label = document.documentElement.dataset.lang === 'zh'
      ? toggle.dataset.labelZh
      : toggle.dataset.labelEn;
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  }

  syncLabel();
  window.addEventListener('bigscity:langchange', syncLabel);
  toggle.hidden = false;
  toggle.addEventListener('click', () => dialog.showModal());

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', () => toggle.focus({ preventScroll: true }));
})();
