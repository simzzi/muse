/* pages/saved.js */

import router from '../router.js';
import { sampleSaved } from '../data/sample.js';
import { BASE_PATH } from '../utils/helpers.js';

const FILTERS = ['전체', '장소', '리스트'];

let _activeFilter = '전체';
let _savedIds = new Set(sampleSaved.map(s => s.id));

/* ─── Render ─── */

export function render(_params = {}) {
  _activeFilter = '전체';

  return `
    <section class="page page--saved page--has-nav" data-page="saved" aria-label="저장 목록">

      <header class="saved__header">
        <div class="saved__header-text">
          <h1 class="saved__title">저장 목록</h1>
          <p class="saved__count">${sampleSaved.length} Places</p>
        </div>
      </header>

      <div class="saved__body">

        <!-- View Toggle -->
        <div class="saved__filter" role="tablist" aria-label="저장 목록 보기 방식">
          ${FILTERS.map(f => `
            <button
              class="saved__filter-btn${f === _activeFilter ? ' saved__filter-btn--active' : ''}"
              type="button"
              role="tab"
              data-filter="${f}"
              aria-selected="${f === _activeFilter}"
            >${f}</button>
          `).join('')}
        </div>

        <!-- Grid View (전체 / 장소) -->
        <div
          class="saved__grid"
          id="saved-grid"
          role="tabpanel"
          aria-label="저장된 장소 그리드"
          ${_activeFilter === '리스트' ? 'hidden' : ''}
        >
          ${_gridHTML(_activeFilter === '장소'
            ? sampleSaved.filter(s => s.type === 'place')
            : sampleSaved
          )}
        </div>

        <!-- List View -->
        <div
          class="saved__list"
          id="saved-list"
          role="tabpanel"
          aria-label="저장된 장소 리스트"
          ${_activeFilter !== '리스트' ? 'hidden' : ''}
        >
          ${_listHTML(sampleSaved)}
        </div>

      </div>

    </section>
  `;
}

/* ─── Init / Destroy ─── */

export function init(_params = {}) {
  _activeFilter = '전체';
  _savedIds = new Set(sampleSaved.map(s => s.id));

  const page = document.querySelector('[data-page="saved"]');
  if (!page) return;

  page.addEventListener('click', _handleClick);
  page.addEventListener('keydown', _handleKeydown);
}

export function destroy() {
  const page = document.querySelector('[data-page="saved"]');
  if (!page) return;
  page.removeEventListener('click', _handleClick);
  page.removeEventListener('keydown', _handleKeydown);
}

/* ─── Event Handlers ─── */

function _handleKeydown(e) {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.card[data-place-id]');
  if (card && e.target === card) {
    e.preventDefault();
    router.navigate('detail', { id: card.dataset.placeId });
  }
}

function _handleClick(e) {
  const filterBtn = e.target.closest('[data-filter]');
  if (filterBtn) {
    _setFilter(filterBtn.dataset.filter);
    return;
  }

  const heart = e.target.closest('.card__heart[data-saved-id], .saved__list-heart[data-saved-id]');
  if (heart) {
    e.stopPropagation();
    _toggleSave(heart.dataset.savedId, heart);
    return;
  }

  const card = e.target.closest('.card[data-place-id]');
  if (card) {
    router.navigate('detail', { id: card.dataset.placeId });
  }
}

/* ─── Filter ─── */

function _setFilter(filter) {
  _activeFilter = filter;

  const page = document.querySelector('[data-page="saved"]');
  if (!page) return;

  // Update tab states
  page.querySelectorAll('[data-filter]').forEach(btn => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle('saved__filter-btn--active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  const grid = document.getElementById('saved-grid');
  const list = document.getElementById('saved-list');
  if (!grid || !list) return;

  if (filter === '리스트') {
    grid.hidden = true;
    list.hidden = false;
  } else {
    grid.hidden = false;
    list.hidden = true;
    const items = filter === '장소'
      ? sampleSaved.filter(s => s.type === 'place')
      : sampleSaved;
    grid.innerHTML = _gridHTML(items);
  }
}

/* ─── Save Toggle ─── */

function _toggleSave(savedId, btn) {
  if (_savedIds.has(savedId)) {
    _savedIds.delete(savedId);
    btn.setAttribute('aria-label', '저장하기');
    btn.innerHTML = _heartIcon(false);
  } else {
    _savedIds.add(savedId);
    btn.setAttribute('aria-label', '저장됨');
    btn.innerHTML = _heartIcon(true);
  }
}

/* ─── HTML Builders ─── */

function _gridHTML(items) {
  if (!items.length) return _emptyHTML();
  return `<div class="saved__grid-inner">${items.map(_gridCardHTML).join('')}</div>`;
}

function _gridCardHTML(item) {
  return `
    <article
      class="card card--grid"
      data-place-id="${item.id}"
      tabindex="0"
      aria-label="${item.name}, ${item.category}. 상세 정보 보기"
    >
      <div class="card__image-wrap">
        ${item.image
          ? `<img class="card__image" src="${BASE_PATH}${item.image}" alt="${item.name}" loading="lazy" onerror="this.outerHTML='<div class=&quot;card__img-placeholder&quot; style=&quot;background:${item.bgColor};&quot; aria-hidden=&quot;true&quot;>${item.emoji}</div>'" />`
          : `<div class="card__img-placeholder" style="background: ${item.bgColor};" aria-hidden="true">${item.emoji}</div>`
        }
        <span class="card__badge">${item.category}</span>
        <button
          class="card__heart card__heart--saved"
          type="button"
          data-saved-id="${item.id}"
          aria-label="저장됨"
        >${_heartIcon(true)}</button>
      </div>
      <div class="card__body">
        <h3 class="card__title">${item.name}</h3>
        <p class="card__location">${item.location}</p>
      </div>
    </article>
  `;
}

function _listHTML(items) {
  if (!items.length) return _emptyHTML();
  return items.map(_listCardHTML).join('');
}

function _listCardHTML(item) {
  return `
    <article
      class="card card--list"
      data-place-id="${item.id}"
      tabindex="0"
      aria-label="${item.name}, ${item.category}. 별점 ${item.rating}. 상세 정보 보기"
    >
      <div class="card__image-wrap">
        ${item.image
          ? `<img class="card__image" src="${BASE_PATH}${item.image}" alt="${item.name}" loading="lazy" onerror="this.outerHTML='<div class=&quot;card__img-placeholder&quot; style=&quot;background:${item.bgColor};&quot; aria-hidden=&quot;true&quot;>${item.emoji}</div>'" />`
          : `<div class="card__img-placeholder" style="background: ${item.bgColor};" aria-hidden="true">${item.emoji}</div>`
        }
      </div>
      <div class="card__body">
        <div class="card__header">
          <h3 class="card__title">${item.name}</h3>
          <button
            class="saved__list-heart"
            type="button"
            data-saved-id="${item.id}"
            aria-label="저장됨"
          >${_heartIcon(true)}</button>
        </div>
        <p class="card__location">${item.location}</p>
        <div class="saved__list-footer">
          <div class="tag-list saved__list-tags">
            ${(item.tags || []).slice(0, 2).map(t => `<span class="tag tag--outlined">${t}</span>`).join('')}
          </div>
          <div class="card__rating-row" aria-label="별점 ${item.rating}">
            <span class="card__rating-star" aria-hidden="true">★</span>
            <span class="card__rating-value">${item.rating}</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

function _emptyHTML() {
  return `
    <div class="empty-state">
      <p class="empty-state__icon" aria-hidden="true">🔖</p>
      <p class="empty-state__title">아직 저장한 장소가 없습니다.</p>
      <p class="empty-state__desc">마음에 드는 장소를 저장해보세요</p>
    </div>
  `;
}

/* ─── Heart SVG ─── */

function _heartIcon(saved) {
  if (saved) {
    return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 13.5C8 13.5 1.5 9.75 1.5 5.5C1.5 3.567 3.067 2 5 2C6.063 2 7.013 2.48 7.655 3.234C8.297 2.48 9.247 2 10.5 2C12.433 2 14 3.567 14 5.5C14 9.75 8 13.5 8 13.5Z" fill="#B79A72" stroke="#B79A72" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`;
  }
  return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 13.5C8 13.5 1.5 9.75 1.5 5.5C1.5 3.567 3.067 2 5 2C6.063 2 7.013 2.48 7.655 3.234C8.297 2.48 9.247 2 10.5 2C12.433 2 14 3.567 14 5.5C14 9.75 8 13.5 8 13.5Z" stroke="#6D7280" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`;
}
