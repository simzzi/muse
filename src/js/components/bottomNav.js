/* components/bottomNav.js */

const el = () => document.getElementById('bottom-nav');

export function init(router) {
  el().addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]');
    if (!tab) return;
    router.navigate(tab.dataset.tab);
  });
}

export function show() {
  el().hidden = false;
}

export function hide() {
  el().hidden = true;
}

export function setActiveTab(tabName) {
  el().querySelectorAll('.bottom-nav__tab').forEach((tab) => {
    const isActive = tab.dataset.tab === tabName;
    tab.classList.toggle('bottom-nav__tab--active', isActive);
    tab.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}
