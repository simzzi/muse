/* pages/detail.js */

import router from '../router.js';
import { samplePlaces } from '../data/sample.js';
import { showToast } from '../components/toast.js';
import { backIconSVG, shareIconSVG, BASE_PATH } from '../utils/helpers.js';

let _place = null;
let _isSaved = false;

/* ─── AI 추천 이유 생성 ─── */

const MOOD_LABEL = {
  '설렘':        '설레는 기분',
  '차분함':      '차분한 기분',
  '활기참':      '활기찬 기분',
  '휴식이 필요함': '편안함이 필요한 지금',
};

const TIME_LABEL = {
  '2시간':   '2시간',
  '반나절':   '반나절',
  '하루 종일': '하루 종일',
};

function _buildAiReasons(params, place) {
  const moodLabel = MOOD_LABEL[params.mood] || '오늘의 기분';
  const timeLabel = TIME_LABEL[params.time] || params.time || '여유로운 시간';

  const sentence1 = `오늘 선택한 '${moodLabel}'과 '${timeLabel}'에 가장 잘 어울리는 ${place.category} 공간이에요.`;
  const sentence2 = place.ai_reason || `조용한 분위기에서 여유롭게 시간을 보내기 좋은 장소입니다.`;

  return [sentence1, sentence2];
}

/* ─── Render ─── */

export function render(params = {}) {
  const place = samplePlaces.find(p => p.id === params.id) ?? samplePlaces[0];
  _place = place;
  _isSaved = false;

  const tags = place.tags.map(t => `<span class="tag tag--outlined">${t}</span>`).join('');
  const aiReasons = _buildAiReasons(params, place);
  const aiPoints = place.ai_points.map(pt => `
    <li class="ai-point-list__item">
      <span class="ai-point-list__bullet" aria-hidden="true"></span>
      <span class="ai-point-list__text">${pt}</span>
    </li>
  `).join('');
  const operatingLines = (place.operating_hours ?? '')
    .split('\n')
    .map(line => `<p class="detail__info-card-text">${line}</p>`)
    .join('');

  return `
    <section class="page page--detail" data-page="detail" aria-label="장소 세부 정보">

      <!-- Hero Image -->
      <div class="detail__hero">
        <div
          class="detail__hero-img"
          style="background: ${place.bgColor};"
          aria-label="${place.name} 대표 이미지"
        >
          ${place.image
            ? `<img class="detail__hero-photo" src="${BASE_PATH}${place.image}" alt="${place.name}" onerror="this.outerHTML='<span class=&quot;detail__hero-emoji&quot; aria-hidden=&quot;true&quot;>${place.emoji}</span>'" />`
            : `<span class="detail__hero-emoji" aria-hidden="true">${place.emoji}</span>`
          }
        </div>
        <div class="detail__hero-gradient" aria-hidden="true"></div>
        <div class="detail__hero-actions">
          <button class="btn btn--icon-lg" type="button" data-action="back" aria-label="뒤로가기">
            ${_backIcon()}
          </button>
          <button class="btn btn--icon-lg" type="button" data-action="open-share" aria-label="공유하기">
            ${_shareIcon()}
          </button>
        </div>
      </div>

      <!-- Scrollable Body -->
      <div class="detail__body">

        <!-- 기본 정보: 이름 + 평점 -->
        <div class="detail__info-row">
          <div class="detail__info-left">
            <h1 class="detail__name">${place.name}</h1>
            <p class="detail__category">${place.category}</p>
          </div>
          <div class="rating-badge" aria-label="별점 ${place.rating}">
            <span class="rating-badge__star" aria-hidden="true">★</span>
            <span class="rating-badge__value">${place.rating}</span>
          </div>
        </div>

        <!-- 메타 정보: 소요 시간 · 예산 · 위치 -->
        <div class="detail__meta" aria-label="장소 기본 정보">
          <span class="detail__meta-item">
            <span aria-hidden="true">⏱</span>
            <span>${place.duration}</span>
          </span>
          <span class="detail__meta-divider" aria-hidden="true">·</span>
          <span class="detail__meta-item">
            <span aria-hidden="true">💰</span>
            <span>${place.budget}</span>
          </span>
          <span class="detail__meta-divider" aria-hidden="true">·</span>
          <span class="detail__meta-item">
            <span aria-hidden="true">📍</span>
            <span>${place.location}</span>
          </span>
        </div>

        <!-- 태그 -->
        <div class="tag-list" aria-label="장소 태그">
          ${tags}
        </div>

        <!-- AI 추천 이유 (핵심 강조 카드) -->
        <div class="detail__ai-reason" role="region" aria-labelledby="detail-ai-reason-title">
          <div class="detail__ai-reason-header">
            <span class="detail__ai-reason-icon" aria-hidden="true">✦</span>
            <h2 class="detail__ai-reason-title" id="detail-ai-reason-title">MUSE AI 추천 이유</h2>
          </div>
          <ul class="detail__ai-reason-list" aria-label="AI 추천 이유">
            ${aiReasons.map(r => `
              <li class="detail__ai-reason-item">
                <span class="detail__ai-reason-bullet" aria-hidden="true"></span>
                <span class="detail__ai-reason-text">${r}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <!-- 장소 소개 -->
        <section class="detail__section" aria-labelledby="detail-desc-title">
          <h2 class="detail__section-title" id="detail-desc-title">장소 소개</h2>
          <p class="detail__desc">${place.description}</p>
        </section>

        <!-- 운영 정보 -->
        ${place.operating_hours ? `
        <section class="detail__section" aria-labelledby="detail-hours-title">
          <h2 class="detail__section-title" id="detail-hours-title">운영 정보</h2>
          <div class="detail__info-card">
            <span class="detail__info-card-icon" aria-hidden="true">🕐</span>
            <div class="detail__info-card-content">
              ${operatingLines}
            </div>
          </div>
        </section>
        ` : ''}

        <!-- 추천 포인트 -->
        <section class="detail__section" aria-labelledby="detail-points-title">
          <h2 class="detail__section-title" id="detail-points-title">추천 포인트</h2>
          <div class="ai-point-card">
            <ul class="ai-point-list" aria-label="추천 포인트">
              ${aiPoints}
            </ul>
          </div>
        </section>

        <!-- 방문 팁 -->
        ${place.visit_tip ? `
        <section class="detail__section" aria-labelledby="detail-tip-title">
          <h2 class="detail__section-title" id="detail-tip-title">방문 팁</h2>
          <div class="detail__tip-card">
            <span class="detail__tip-card-icon" aria-hidden="true">💡</span>
            <p class="detail__tip-card-text">${place.visit_tip}</p>
          </div>
        </section>
        ` : ''}

      </div>

      <!-- Fixed Footer CTA -->
      <div class="detail__footer">
        <button
          class="btn btn--secondary detail__map-btn"
          type="button"
          data-action="view-location"
        >
          ${_locationIcon()}
          지도 보기
        </button>
        <button
          class="btn btn--primary detail__save-btn"
          type="button"
          id="btn-save-place"
          data-action="save-place"
          aria-pressed="false"
        >
          ${_heartIconOutline()}
          저장하기
        </button>
      </div>

    </section>
  `;
}

/* ─── Init / Destroy ─── */

export function init(_params = {}) {
  const page = document.querySelector('[data-page="detail"]');
  if (!page) return;

  page.addEventListener('click', _handleClick);
}

export function destroy() {
  const page = document.querySelector('[data-page="detail"]');
  if (!page) return;
  page.removeEventListener('click', _handleClick);
}

/* ─── Event Handler ─── */

function _handleClick(e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  switch (btn.dataset.action) {
    case 'back':
      router.back();
      break;
    case 'open-share':
      import('../components/modal.js').then(m => m.openShareModal(_place));
      break;
    case 'save-place':
      _toggleSave(btn);
      break;
    case 'view-location':
      showToast('준비중입니다.');
      break;
  }
}

/* ─── Save Toggle ─── */

function _toggleSave(btn) {
  _isSaved = !_isSaved;
  btn.setAttribute('aria-pressed', String(_isSaved));

  if (_isSaved) {
    btn.innerHTML = `${_heartIconFilled()} 저장됨`;
    btn.classList.add('detail__save-btn--saved');
    showToast('저장 목록에 추가했어요.');
  } else {
    btn.innerHTML = `${_heartIconOutline()} 저장하기`;
    btn.classList.remove('detail__save-btn--saved');
  }
}

/* ─── SVG Helpers ─── */

const _backIcon  = backIconSVG;
const _shareIcon = shareIconSVG;

function _heartIconOutline() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 13.5C8 13.5 1.5 9.75 1.5 5.5C1.5 3.567 3.067 2 5 2C6.063 2 7.013 2.48 7.655 3.234C8.297 2.48 9.247 2 10.5 2C12.433 2 14 3.567 14 5.5C14 9.75 8 13.5 8 13.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`;
}

function _heartIconFilled() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 13.5C8 13.5 1.5 9.75 1.5 5.5C1.5 3.567 3.067 2 5 2C6.063 2 7.013 2.48 7.655 3.234C8.297 2.48 9.247 2 10.5 2C12.433 2 14 3.567 14 5.5C14 9.75 8 13.5 8 13.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
  </svg>`;
}

function _locationIcon() {
  return `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6C3.5 9.5 8 14.5 8 14.5C8 14.5 12.5 9.5 12.5 6C12.5 3.515 10.485 1.5 8 1.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
    <circle cx="8" cy="6" r="1.5" stroke="currentColor" stroke-width="1.3"/>
  </svg>`;
}
