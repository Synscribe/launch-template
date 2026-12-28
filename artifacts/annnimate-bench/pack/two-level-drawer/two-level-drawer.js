'use strict';
// Two-level drawer. No GSAP: the motion is CSS, driven by data-open and
// data-level on the container, so the timing stays in one place (the tokens
// at the top of the stylesheet) rather than being split between CSS and JS.
(function () {
  function init(root) {
    const toggle = root.querySelector('[data-anm-tld-toggle]');
    const scrim = root.querySelector('[data-anm-tld-scrim]');
    const label = root.querySelector('[data-anm-tld-label]');
    const back = root.querySelector('[data-anm-tld-back]');
    if (!toggle) return null;

    function setOpen(open) {
      if (open) root.setAttribute('data-open', '');
      else { root.removeAttribute('data-open'); root.removeAttribute('data-level'); }
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    }

    toggle.addEventListener('click', () => setOpen(!root.hasAttribute('data-open')));
    if (scrim) scrim.addEventListener('click', () => setOpen(false));
    if (back) back.addEventListener('click', () => root.removeAttribute('data-level'));
    root.querySelectorAll('[data-anm-tld-into]').forEach((b) =>
      b.addEventListener('click', () => root.setAttribute('data-level', '2'))
    );
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    return { close: () => setOpen(false) };
  }

  function boot() {
    document.querySelectorAll('[data-anm-two-level-drawer]').forEach(init);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.Anm = window.Anm || {};
  window.Anm.TwoLevelDrawer = { refresh: boot };
})();
