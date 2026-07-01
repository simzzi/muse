/* pages/profile.js */

import router from '../router.js';
import { sampleUser } from '../data/sample.js';
import { showToast } from '../components/toast.js';

/* ─── Render ─── */

export function render(_params = {}) {
  const user = sampleUser;
  const dnaChips = user.dna
    .map(d => `<span class="tag tag--dna">${d}</span>`)
    .join('');

  return `
    <section class="page page--profile page--has-nav" data-page="profile" aria-label="마이페이지">

      <header class="mypage__header">
        <h1 class="mypage__title">마이페이지</h1>
        <button class="btn btn--icon btn--icon-surface" type="button" data-action="goto-settings" aria-label="설정">
          ${_settingsIcon()}
        </button>
      </header>

      <div class="mypage__body">

        <!-- 1. Profile Card -->
        <div class="mypage__profile">
          <div class="mypage__profile-header">
            <div class="mypage__avatar" aria-label="프로필 이미지">
              <span class="mypage__avatar-emoji" aria-hidden="true">🧑</span>
            </div>
            <div class="mypage__profile-info">
              <p class="mypage__name">${user.name}</p>
              <p class="mypage__bio">${user.bio}</p>
            </div>
          </div>
          <div class="mypage__dna-progress">
            <div class="mypage__dna-progress-header">
              <span class="mypage__dna-progress-label">DNA 완성도</span>
              <span class="mypage__dna-progress-value">${user.match_score}%</span>
            </div>
            <div
              class="mypage__dna-bar"
              role="progressbar"
              aria-valuenow="${user.match_score}"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label="DNA 완성도 ${user.match_score}%"
            >
              <div class="mypage__dna-bar-fill" style="width: ${user.match_score}%"></div>
            </div>
          </div>
        </div>

        <!-- 2. Statistics -->
        <div class="mypage__stats" aria-label="나의 통계">
          <div class="mypage__stat">
            <span class="mypage__stat-value">${user.stats.saved}</span>
            <span class="mypage__stat-label">저장한 장소</span>
          </div>
          <div class="mypage__stat-divider" aria-hidden="true"></div>
          <div class="mypage__stat">
            <span class="mypage__stat-value">${user.stats.recommended}</span>
            <span class="mypage__stat-label">추천 받은 횟수</span>
          </div>
          <div class="mypage__stat-divider" aria-hidden="true"></div>
          <div class="mypage__stat">
            <span class="mypage__stat-value">${user.stats.visited}</span>
            <span class="mypage__stat-label">방문한 장소</span>
          </div>
        </div>

        <!-- 3. DNA Summary -->
        <section class="mypage__section" aria-labelledby="mypage-dna-title">
          <h2 class="mypage__section-title" id="mypage-dna-title">나의 DNA</h2>
          <div class="mypage__dna tag-list">
            ${dnaChips}
          </div>
        </section>

        <!-- 4. Menu List -->
        <nav class="mypage__menu" aria-label="마이페이지 메뉴">
          <button class="mypage__menu-item" type="button" data-action="goto-edit-profile">
            <span class="mypage__menu-icon-wrap" aria-hidden="true">${_userIcon()}</span>
            <span class="mypage__menu-label">프로필 수정</span>
            ${_chevronIcon()}
          </button>
          <button class="mypage__menu-item" type="button" data-action="go-saved">
            <span class="mypage__menu-icon-wrap" aria-hidden="true">${_heartMenuIcon()}</span>
            <span class="mypage__menu-label">저장 목록</span>
            <span class="mypage__menu-count" aria-label="${user.stats.saved}건">${user.stats.saved}</span>
            ${_chevronIcon()}
          </button>
          <button class="mypage__menu-item" type="button" data-action="goto-history">
            <span class="mypage__menu-icon-wrap" aria-hidden="true">${_bookmarkIcon()}</span>
            <span class="mypage__menu-label">추천 기록</span>
            ${_chevronIcon()}
          </button>
          <button class="mypage__menu-item" type="button" data-action="goto-settings">
            <span class="mypage__menu-icon-wrap" aria-hidden="true">${_settingsIcon()}</span>
            <span class="mypage__menu-label">앱 설정</span>
            ${_chevronIcon()}
          </button>
          <button class="mypage__menu-item" type="button" data-action="goto-help">
            <span class="mypage__menu-icon-wrap" aria-hidden="true">${_helpIcon()}</span>
            <span class="mypage__menu-label">고객센터</span>
            ${_chevronIcon()}
          </button>
        </nav>

        <!-- 5. Logout -->
        <button class="btn btn--logout" type="button" data-action="logout">
          ${_logoutIcon()}
          로그아웃
        </button>

      </div>

    </section>
  `;
}

/* ─── Init / Destroy ─── */

export function init(_params = {}) {
  const page = document.querySelector('[data-page="profile"]');
  if (!page) return;
  page.addEventListener('click', _handleClick);
}

export function destroy() {
  const page = document.querySelector('[data-page="profile"]');
  if (!page) return;
  page.removeEventListener('click', _handleClick);
}

/* ─── Event Handler ─── */

function _handleClick(e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  switch (btn.dataset.action) {
    case 'go-saved':
      router.navigate('saved');
      break;
    case 'logout':
      showToast('로그아웃되었습니다.');
      router.navigate('login');
      break;
    case 'goto-edit-profile':
    case 'goto-history':
    case 'goto-settings':
    case 'goto-help':
      showToast('준비중이에요.');
      break;
  }
}

/* ─── SVG Helpers ─── */

function _userIcon() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="5.5" r="2.5" stroke="currentColor" stroke-width="1.4"/>
    <path d="M3 14C3 11.515 5.239 9.5 8 9.5C10.761 9.5 13 11.515 13 14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;
}

function _settingsIcon() {
  return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <circle cx="9" cy="9" r="2.5" stroke="currentColor" stroke-width="1.4"/>
    <path d="M9 1.5V3M9 15V16.5M3.697 3.697L4.757 4.757M13.243 13.243L14.303 14.303M1.5 9H3M15 9H16.5M3.697 14.303L4.757 13.243M13.243 4.757L14.303 3.697" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;
}

function _bookmarkIcon() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 2H12C12.28 2 12.5 2.22 12.5 2.5V14L8 11.5L3.5 14V2.5C3.5 2.22 3.72 2 4 2Z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function _heartMenuIcon() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 13.5C8 13.5 1.5 9.75 1.5 5.5C1.5 3.567 3.067 2 5 2C6.063 2 7.013 2.48 7.655 3.234C8.297 2.48 9.247 2 10.5 2C12.433 2 14 3.567 14 5.5C14 9.75 8 13.5 8 13.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
  </svg>`;
}

function _helpIcon() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4"/>
    <path d="M6.5 6C6.5 5.172 7.172 4.5 8 4.5C8.828 4.5 9.5 5.172 9.5 6C9.5 6.828 8.828 7.5 8 7.5V9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
    <circle cx="8" cy="11" r="0.75" fill="currentColor"/>
  </svg>`;
}

function _chevronIcon() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" class="mypage__menu-chevron">
    <path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function _logoutIcon() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M6 13H3C2.45 13 2 12.55 2 12V4C2 3.45 2.45 3 3 3H6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M11 11L14 8L11 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="14" y1="8" x2="6" y2="8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;
}
