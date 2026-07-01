/* pages/home.js */

import router from '../router.js';
import { samplePlaces } from '../data/sample.js';
import { formatDate, timeGreeting, BASE_PATH } from '../utils/helpers.js';

const CATEGORIES = ['전체', '전시', '카페', '산책', '브런치'];

let _activeCategory = '전체';
let _savedIds = new Set();

export function render(_params = {}) {
  return `
    <section class="page page--home" data-page="home" aria-label="홈">
      ${_renderHeader()}
      <div class="home__body">
        ${_renderGreeting()}
        ${_renderCTA()}
        ${_renderCategorySection()}
        ${_renderCardSection()}
      </div>
    </section>
  `;
}

export function init(_params = {}) {
  _activeCategory = '전체';
  _savedIds = new Set();

  const page = document.querySelector('[data-page="home"]');
  if (!page) return;

  _renderCards(_activeCategory);

  page.addEventListener('click', _handleClick);
  page.addEventListener('keydown', _handleKeydown);
}

export function destroy() {
  const page = document.querySelector('[data-page="home"]');
  if (!page) return;
  page.removeEventListener('click', _handleClick);
  page.removeEventListener('keydown', _handleKeydown);
}

/* ─── Event Handlers ─── */

function _handleClick(e) {
  const heart = e.target.closest('.card__heart[data-place-id]');
  if (heart) {
    e.stopPropagation();
    _toggleSave(heart.dataset.placeId, heart);
    return;
  }

  const chip = e.target.closest('.chip[data-category]');
  if (chip) {
    _selectCategory(chip.dataset.category);
    return;
  }

  const cta = e.target.closest('.home__cta');
  if (cta) {
    router.navigate('mood');
    return;
  }

  const card = e.target.closest('.card[data-place-id]');
  if (card) {
    router.navigate('detail', { id: card.dataset.placeId });
  }
}

function _handleKeydown(e) {
  if (e.key !== 'Enter' && e.key !== ' ') return;

  const card = e.target.closest('.card[data-place-id]');
  if (card && e.target === card) {
    e.preventDefault();
    router.navigate('detail', { id: card.dataset.placeId });
  }
}

/* ─── Category Filter ─── */

function _selectCategory(category) {
  _activeCategory = category;

  const page = document.querySelector('[data-page="home"]');
  if (!page) return;

  page.querySelectorAll('.chip[data-category]').forEach((chip) => {
    const isActive = chip.dataset.category === category;
    chip.classList.toggle('chip--active', isActive);
    chip.setAttribute('aria-pressed', String(isActive));
  });

  _renderCards(category);
}

/* ─── Save Toggle ─── */

function _toggleSave(placeId, btn) {
  const isSaved = _savedIds.has(placeId);

  if (isSaved) {
    _savedIds.delete(placeId);
    btn.classList.remove('card__heart--saved');
    btn.setAttribute('aria-label', '저장');
    btn.innerHTML = _heartIcon(false);
  } else {
    _savedIds.add(placeId);
    btn.classList.add('card__heart--saved');
    btn.setAttribute('aria-label', '저장됨');
    btn.innerHTML = _heartIcon(true);
  }
}

/* ─── Dynamic Render ─── */

function _renderCards(category) {
  const list = document.getElementById('home-card-list');
  if (!list) return;

  const places =
    category === '전체'
      ? samplePlaces
      : samplePlaces.filter((p) => p.category === category);

  list.innerHTML =
    places.length > 0
      ? places.map(_cardHTML).join('')
      : _emptyHTML();
}

/* ─── Static HTML Builders ─── */

function _renderHeader() {
  const date = _formatDate(new Date());
  return `
    <header class="home__header">
      <svg class="home__logo" viewBox="0 0 58 21" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MUSE">
        <path d="M17.2972 2.14648C18.6832 0.774618 20.267 0.170442 22.1761 1.02148C25.5965 2.5456 24.5273 6.37083 24.8197 9.36133L24.9652 16.6543C25.047 19.3476 22.9537 20.8888 20.3744 20.5957C19.5933 20.5067 19.231 19.5045 19.6927 18.875C20.2462 18.1208 21.2482 18.6752 22.017 18.2842C23.1549 17.7052 22.8285 16.3219 22.8285 14.8389L22.6781 11.3623L22.6068 6.88184C22.4497 5.77595 22.8396 4.46062 22.014 3.55273C21.3006 2.76852 20.1326 2.65617 19.2748 3.28027C17.4543 5.08863 15.6996 6.96901 13.9408 8.84473L16.4662 11.5645C19.0978 14.489 17.7972 19.4068 14.0052 20.5312C9.04841 22.0009 5.19757 16.39 8.01012 12.1826C8.94338 11.009 10.0195 9.95543 11.0257 8.84473C10.3005 8.06866 9.58403 7.28223 8.85289 6.51172C7.91225 5.52056 6.85407 4.31104 5.8607 3.40723C4.57169 2.23491 2.55915 3.11863 2.40367 4.81445C2.25693 6.4169 2.4387 8.15808 2.28649 9.76758L2.21227 13.1729C2.21227 14.5266 2.12514 15.724 2.14098 16.9863C2.14909 17.629 2.66055 18.2495 3.27574 18.4004C3.97293 18.5714 4.76922 18.1871 5.27477 18.874C5.74079 19.5079 5.36433 20.5068 4.59313 20.5947C1.93567 20.8975 -0.0302524 19.3418 0.000352447 16.6152C0.0361215 13.4627 0.145686 10.2957 0.224962 7.14355C0.254826 5.95749 0.114474 4.59964 0.516954 3.47754C1.07558 1.92307 2.58747 0.766039 4.2357 0.657227C6.37613 0.516436 7.33739 1.76322 8.66832 3.14355L12.4838 7.19727C14.0866 5.514 15.6449 3.782 17.2972 2.14648ZM9.86852 13.3076C8.46217 15.1577 9.4616 17.993 11.7338 18.498C14.7806 19.175 16.868 15.5996 14.9916 13.1924L12.4838 10.4551L9.86852 13.3076ZM12.5892 0C13.2844 7.46869e-05 13.848 0.563587 13.848 1.25879C13.8478 1.95384 13.2843 2.5175 12.5892 2.51758C11.8941 2.51758 11.3306 1.95388 11.3304 1.25879C11.3304 0.563541 11.894 0 12.5892 0Z" fill="#3F5573"/>
        <path d="M45.8105 11.9416C45.7181 10.9864 44.9015 10.4318 43.6998 10.4318C42.4365 10.4318 41.6662 11.048 41.6662 11.88C41.6662 12.8198 42.6522 13.2049 43.5766 13.4206L44.6242 13.6979C46.2881 14.0831 47.8904 14.9613 47.8904 16.9025C47.8904 18.8591 46.3497 20.1994 43.669 20.1994C41.0654 20.1994 39.4323 18.9515 39.3398 16.7484H41.3119C41.4043 17.9193 42.3903 18.4893 43.6536 18.4893C44.9786 18.4893 45.8875 17.8422 45.8875 16.887C45.8875 16.0089 45.071 15.6391 43.8693 15.331L42.606 15.0075C40.7726 14.5299 39.6326 13.6055 39.6326 12.0032C39.6326 10.0312 41.3889 8.72168 43.7307 8.72168C46.1032 8.72168 47.7055 10.062 47.7363 11.9416H45.8105Z" fill="#3F5573"/>
        <path d="M34.8688 8.87598H36.8871V16.1632C36.8871 18.5512 35.0691 20.1997 32.3576 20.1997C29.6307 20.1997 27.8281 18.5512 27.8281 16.1632V8.87598H29.831V15.9937C29.831 17.3957 30.817 18.4125 32.3576 18.4125C33.8982 18.4125 34.8688 17.3957 34.8688 15.9937V8.87598Z" fill="#3F5573"/>
        <path d="M57.999 20.1484H50.5059V18.4521H57.999V20.1484ZM57.999 15.415H50.5059V13.7197H57.999V15.415ZM57.999 10.6826H50.5059V8.98633H57.999V10.6826Z" fill="#3F5573"/>
      </svg>
      <p class="home__date">${date}</p>
    </header>
  `;
}

function _renderGreeting() {
  const sub = _timeGreeting();
  return `
    <div class="home__greeting" aria-label="인사말">
      <p class="home__greeting-sub">${sub}</p>
      <h1 class="home__greeting-title">오늘 하루, 특별하게<br>만들어드릴게요</h1>
    </div>
  `;
}

function _renderCTA() {
  return `
    <button
      class="home__cta"
      type="button"
      aria-label="오늘의 큐레이션 시작하기 — 무드 입력 페이지로 이동"
    >
      <div class="home__cta-body">
        <p class="home__cta-eyebrow">AI CURATION</p>
        <p class="home__cta-title">오늘의 큐레이션<br>시작하기</p>
        <p class="home__cta-sub">지금의 기분에 맞는 하루를 제안해드려요</p>
      </div>
      <span class="home__cta-icon" aria-hidden="true">✦</span>
    </button>
  `;
}

function _renderCategorySection() {
  const chips = CATEGORIES.map((cat) => {
    const isActive = cat === '전체';
    return `
      <button
        class="chip${isActive ? ' chip--active' : ''}"
        type="button"
        data-category="${cat}"
        aria-pressed="${isActive}"
      >${cat}</button>
    `;
  }).join('');

  return `
    <section class="home__section" aria-labelledby="home-category-label">
      <h2 class="home__section-title" id="home-category-label">추천 카테고리</h2>
      <div class="chip-group home__chips" role="group" aria-label="카테고리 필터">
        ${chips}
      </div>
    </section>
  `;
}

function _renderCardSection() {
  return `
    <section class="home__section" aria-labelledby="home-rec-label">
      <h2 class="home__section-title" id="home-rec-label">오늘의 추천</h2>
      <div
        class="home__card-list"
        id="home-card-list"
        aria-live="polite"
        aria-label="추천 장소 목록"
      ></div>
    </section>
  `;
}

function _cardHTML(place) {
  const isSaved = _savedIds.has(place.id);
  return `
    <article
      class="card card--home"
      data-place-id="${place.id}"
      tabindex="0"
      aria-label="${place.name}, ${place.category}, 별점 ${place.rating}. 상세 정보 보기"
    >
      <div class="card__image-wrap">
        ${place.image
          ? `<img class="card__image" src="${BASE_PATH}${place.image}" alt="${place.name}" loading="lazy" onerror="this.outerHTML='<div class=&quot;card__img-placeholder&quot; style=&quot;background:${place.bgColor};&quot; aria-hidden=&quot;true&quot;>${place.emoji}</div>'" />`
          : `<div class="card__img-placeholder" style="background: ${place.bgColor};" aria-hidden="true">${place.emoji}</div>`
        }
        <div class="card__image-gradient" aria-hidden="true"></div>
        <span class="card__badge">${place.category}</span>
        <button
          class="card__heart${isSaved ? ' card__heart--saved' : ''}"
          type="button"
          data-place-id="${place.id}"
          aria-label="${isSaved ? '저장됨' : '저장'}"
        >${_heartIcon(isSaved)}</button>
      </div>
      <div class="card__body">
        <div class="card__header">
          <h3 class="card__title">${place.name}</h3>
          <div class="card__rating-row" aria-label="별점 ${place.rating}">
            <span class="card__rating-star" aria-hidden="true">★</span>
            <span class="card__rating-value">${place.rating}</span>
          </div>
        </div>
        <div class="card__location-row">
          <span class="card__location">${place.location}</span>
        </div>
      </div>
    </article>
  `;
}

function _emptyHTML() {
  return `
    <div class="empty-state">
      <p class="empty-state__icon" aria-hidden="true">🔍</p>
      <p class="empty-state__title">추천 장소가 없어요</p>
      <p class="empty-state__desc">다른 카테고리를 선택해보세요</p>
    </div>
  `;
}

/* ─── Heart SVG ─── */

function _heartIcon(saved) {
  if (saved) {
    return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 13.5C8 13.5 1.5 9.75 1.5 5.5C1.5 3.567 3.067 2 5 2C6.063 2 7.013 2.48 7.655 3.234C8.297 2.48 9.247 2 10.5 2C12.433 2 14 3.567 14 5.5C14 9.75 8 13.5 8 13.5Z" fill="#B79A72" stroke="#B79A72" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`;
  }
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 13.5C8 13.5 1.5 9.75 1.5 5.5C1.5 3.567 3.067 2 5 2C6.063 2 7.013 2.48 7.655 3.234C8.297 2.48 9.247 2 10.5 2C12.433 2 14 3.567 14 5.5C14 9.75 8 13.5 8 13.5Z" stroke="#6D7280" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`;
}

/* ─── Helpers ─── */

const _formatDate   = formatDate;
const _timeGreeting = timeGreeting;
