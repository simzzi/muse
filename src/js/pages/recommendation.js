/* pages/recommendation.js */

import router from '../router.js';
import { getRecommendation } from '../data/sample.js';
import { backIconSVG, shareIconSVG, BASE_PATH } from '../utils/helpers.js';

let _shareData = null;

const MOOD_LABEL = {
  '설렘': '설레는',
  '차분함': '차분하고 여유로운',
  '활기참': '활기차고 에너지 넘치는',
  '휴식이 필요함': '편안하고 힐링이 필요한',
};

const COMPANION_LABEL = {
  '혼자': '혼자만의',
  '친구': '친구와 함께하는',
  '연인': '연인과 함께하는',
};

const TIME_LABEL = {
  '2시간': '짧지만 의미있는',
  '반나절': '여유로운 반나절',
  '하루 종일': '하루 종일 즐기는',
};

const BUDGET_LABEL = {
  '1만원 이하': '부담 없이',
  '3만원 이하': '적당하게',
  '5만원 이하': '여유롭게',
  '상관없음': '마음껏',
};

export function render(params = {}) {
  const rec = getRecommendation(params);
  const aiSummary = _buildAiSummary(params);
  const tags = rec.tags.map(t => `<span class="tag">${t}</span>`).join('');
  const places = rec.places.slice(0, 4);
  const timelineHTML = places.map((p, i) => _timelineItemHTML(p, i === places.length - 1)).join('');

  return `
    <section class="page page--rec" data-page="recommendation" aria-label="추천 결과">

      <header class="rec__header">
        <button class="btn btn--icon" type="button" data-action="back" aria-label="뒤로가기">
          ${_backIcon()}
        </button>
        <div class="rec__header-text">
          <p class="rec__label">오늘의 MUSE Pick</p>
          <h1 class="rec__title">${rec.title}</h1>
        </div>
        <button class="btn btn--icon-lg" type="button" data-action="open-share" aria-label="공유하기">
          ${_shareIcon()}
        </button>
      </header>

      <div class="rec__body">

        <div class="tag-list" aria-label="추천 태그">
          ${tags}
        </div>

        <div class="ai-box rec__ai-box" role="region" aria-label="AI 분석 요약">
          <div class="ai-box__header">
            <span class="ai-box__sparkle" aria-hidden="true">✦</span>
            <span class="ai-box__label">AI 분석</span>
          </div>
          <p class="ai-box__text">${aiSummary}</p>
        </div>

        <section aria-labelledby="rec-places-title">
          <h2 class="rec__section-title" id="rec-places-title">AI 추천 공간</h2>
          <div class="rec__timeline" id="rec-places" aria-label="추천 장소 타임라인">
            ${timelineHTML}
          </div>
        </section>

      </div>

      <div class="rec__footer">
        <button class="btn btn--primary btn--full" type="button" data-action="go-home">
          홈으로 이동하기
        </button>
      </div>

    </section>
  `;
}

export function init(params = {}) {
  const rec = getRecommendation(params);
  _shareData = { ...rec, params };

  const page = document.querySelector('[data-page="recommendation"]');
  if (!page) return;

  page._curationParams = params;
  page.addEventListener('click', _handleClick);
  page.addEventListener('keydown', _handleKeydown);
}

export function destroy() {
  const page = document.querySelector('[data-page="recommendation"]');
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
    const page = document.querySelector('[data-page="recommendation"]');
    const curationParams = page?._curationParams ?? {};
    router.navigate('detail', { id: card.dataset.placeId, ...curationParams });
  }
}

function _handleClick(e) {
  const btn = e.target.closest('[data-action]');
  if (btn) {
    switch (btn.dataset.action) {
      case 'back':
        router.navigate('mood');
        break;
      case 'go-home':
        router.navigate('home');
        break;
      case 'open-share':
        _openShare();
        break;
      case 'save-place': {
        e.stopPropagation();
        const placeId = btn.dataset.placeId;
        if (placeId) _toggleSave(placeId, btn);
        break;
      }
    }
    return;
  }

  const card = e.target.closest('.card[data-place-id]');
  if (card) {
    const page = document.querySelector('[data-page="recommendation"]');
    const curationParams = page?._curationParams ?? {};
    router.navigate('detail', { id: card.dataset.placeId, ...curationParams });
  }
}

/* ─── Share ─── */

function _openShare() {
  import('../components/modal.js').then(m => m.openShareModal(_shareData));
}

/* ─── Save Toggle ─── */

const _savedIds = new Set();

function _toggleSave(placeId, btn) {
  const isSaved = _savedIds.has(placeId);
  if (isSaved) {
    _savedIds.delete(placeId);
    btn.setAttribute('aria-label', '저장');
    btn.innerHTML = _heartIcon(false);
    btn.classList.remove('card__heart--saved');
  } else {
    _savedIds.add(placeId);
    btn.setAttribute('aria-label', '저장됨');
    btn.innerHTML = _heartIcon(true);
    btn.classList.add('card__heart--saved');
  }
}

/* ─── AI Summary Builder ─── */

function _buildAiSummary(params) {
  const mood      = MOOD_LABEL[params.mood]            || '특별한';
  const companion = COMPANION_LABEL[params.companion]  || '나만의';
  const time      = TIME_LABEL[params.time]            || '여유로운';
  const budget    = BUDGET_LABEL[params.budget]        || '편안하게';

  return `오늘은 ${mood} 하루를 즐기기 좋은 날이에요.<br>${companion} 시간으로, ${time} ${budget} 즐길 수 있는 감성 공간들을 큐레이션했어요.`;
}

/* ─── HTML Builders ─── */

function _timelineItemHTML(place, isLast) {
  return `
    <div class="timeline__item${isLast ? ' timeline__item--last' : ''}">
      <div class="timeline__left">
        <div class="timeline__dot" aria-hidden="true"></div>
        <time class="timeline__time">${place.time}</time>
        <div class="timeline__connector" aria-hidden="true"></div>
      </div>
      <div class="timeline__card-col">
        ${_recCardHTML(place)}
      </div>
    </div>
  `;
}

function _recCardHTML(place) {
  return `
    <article
      class="card card--rec-place"
      data-place-id="${place.id}"
      role="button"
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
          class="card__heart"
          type="button"
          data-action="save-place"
          data-place-id="${place.id}"
          aria-label="저장"
        >${_heartIcon(false)}</button>
      </div>
      <div class="card__body">
        <div class="card__header">
          <h3 class="card__title">${place.name}</h3>
          <div class="card__rating-row" aria-label="별점 ${place.rating}">
            <span class="card__rating-star" aria-hidden="true">★</span>
            <span class="card__rating-value">${place.rating}</span>
          </div>
        </div>
        <p class="card__location">${place.location}</p>
        <p class="card__desc">${place.description}</p>
      </div>
    </article>
  `;
}

/* ─── SVG Helpers ─── */

const _backIcon  = backIconSVG;
const _shareIcon = shareIconSVG;

function _heartIcon(saved) {
  if (saved) {
    return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 13.5C8 13.5 1.5 9.75 1.5 5.5C1.5 3.567 3.067 2 5 2C6.063 2 7.013 2.48 7.655 3.234C8.297 2.48 9.247 2 10.5 2C12.433 2 14 3.567 14 5.5C14 9.75 8 13.5 8 13.5Z" fill="#B79A72" stroke="#B79A72" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`;
  }
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 13.5C8 13.5 1.5 9.75 1.5 5.5C1.5 3.567 3.067 2 5 2C6.063 2 7.013 2.48 7.655 3.234C8.297 2.48 9.247 2 10.5 2C12.433 2 14 3.567 14 5.5C14 9.75 8 13.5 8 13.5Z" stroke="white" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`;
}
