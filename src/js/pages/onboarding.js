/* pages/onboarding.js */

import router from '../router.js';

export function render(_params = {}) {
  return `
    <section class="page page--onboarding" data-page="onboarding" aria-label="온보딩">

      <div class="onboarding__bg" aria-hidden="true">
        <img src="src/assets/images/on.png" alt="" />
      </div>

      <div class="onboarding__content">
        <img
          class="onboarding__logo"
          src="muse_logo.svg"
          alt="MUSE"
        />
        <div class="onboarding__separator" aria-hidden="true"></div>
        <h1 class="onboarding__title">오늘 하루를<br>특별하게 만들어보세요</h1>
        <p class="onboarding__subtitle">AI LIFESTYLE CURATOR</p>
      </div>

      <div class="onboarding__actions">
        <button
          class="btn btn--primary btn--full"
          type="button"
          data-action="go-signup"
        >
          시작하기
          <span class="onboarding__btn-arrow" aria-hidden="true">→</span>
        </button>
        <button
          class="btn btn--text btn--full"
          type="button"
          data-action="go-login"
        >
          기존 계정으로 로그인
        </button>
      </div>

    </section>
  `;
}

export function init(_params = {}) {
  const page = document.querySelector('[data-page="onboarding"]');
  if (!page) return;

  page.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    if (btn.dataset.action === 'go-signup') {
      router.navigate('signup');
    } else if (btn.dataset.action === 'go-login') {
      router.navigate('login');
    }
  });
}
