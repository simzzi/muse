/* pages/mood.js */

import router from '../router.js';
import { backIconSVG } from '../utils/helpers.js';

const MOODS = [
  { value: '설렘',       emoji: '😊' },
  { value: '차분함',     emoji: '😌' },
  { value: '활기참',     emoji: '🔥' },
  { value: '휴식이 필요함', emoji: '😴' },
];

const TIMES = ['2시간', '반나절', '하루 종일'];

const BUDGETS = ['1만원 이하', '3만원 이하', '5만원 이하', '상관없음'];

const COMPANIONS = [
  { value: '혼자', emoji: '🧍' },
  { value: '친구', emoji: '👫' },
  { value: '연인', emoji: '💑' },
];

let _selections = { mood: null, time: null, budget: null, companion: null };

export function render(_params = {}) {
  return `
    <section class="page page--mood" data-page="mood" aria-label="큐레이션 입력">

      <header class="curation__header">
        <button class="btn btn--icon" type="button" data-action="back" aria-label="뒤로가기">
          ${_backIcon()}
        </button>
        <span class="curation__badge" aria-hidden="true">✦ AI CURATION</span>
        <div style="width:2.25rem" aria-hidden="true"></div>
      </header>

      <div class="curation__body">

        <div class="curation__intro">
          <h1 class="curation__title">오늘 당신의 하루를<br>디자인해 드릴게요🎨</h1>
          <p class="curation__subtitle">지금의 기분과 상황에 맞게 AI가<br>오직 당신을 위한 큐레이션을 제안해드려요.</p>
        </div>

        <!-- Step 1: Today's Mood -->
        <div class="curation__section">
          <h2 class="curation__step-title">
            <span class="step-badge" aria-hidden="true">1</span>
            Today's Mood
          </h2>
          <div class="curation__mood-grid" role="group" aria-label="기분 선택">
            ${MOODS.map(m => `
              <button
                class="mood-card"
                type="button"
                data-group="mood"
                data-value="${m.value}"
                aria-pressed="false"
              >
                <span class="mood-card__emoji" aria-hidden="true">${m.emoji}</span>
                <span class="mood-card__label">${m.value}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Step 2: Available Time -->
        <div class="curation__section">
          <h2 class="curation__step-title">
            <span class="step-badge" aria-hidden="true">2</span>
            Available Time
          </h2>
          <div class="chip-group" role="group" aria-label="시간 선택">
            ${TIMES.map(t => `
              <button class="chip" type="button" data-group="time" data-value="${t}" aria-pressed="false">${t}</button>
            `).join('')}
          </div>
        </div>

        <!-- Step 3: Budget -->
        <div class="curation__section">
          <h2 class="curation__step-title">
            <span class="step-badge" aria-hidden="true">3</span>
            Budget
          </h2>
          <div class="chip-group" role="group" aria-label="예산 선택">
            ${BUDGETS.map(b => `
              <button class="chip" type="button" data-group="budget" data-value="${b}" aria-pressed="false">${b}</button>
            `).join('')}
          </div>
        </div>

        <!-- Step 4: Companion -->
        <div class="curation__section">
          <h2 class="curation__step-title">
            <span class="step-badge" aria-hidden="true">4</span>
            Companion
          </h2>
          <div class="curation__companion-grid" role="group" aria-label="동행 선택">
            ${COMPANIONS.map(c => `
              <button
                class="companion-card"
                type="button"
                data-group="companion"
                data-value="${c.value}"
                aria-pressed="false"
              >
                <span class="companion-card__emoji" aria-hidden="true">${c.emoji}</span>
                <span class="companion-card__label">${c.value}</span>
              </button>
            `).join('')}
          </div>
        </div>

      </div>

      <div class="curation__footer">
        <button
          class="btn btn--primary btn--full"
          type="button"
          id="btn-generate"
          data-action="generate"
          disabled
          aria-disabled="true"
        >
          ✦ AI 추천 생성하기
        </button>
      </div>

    </section>
  `;
}

export function init(_params = {}) {
  _selections = { mood: null, time: null, budget: null, companion: null };

  const page = document.querySelector('[data-page="mood"]');
  if (!page) return;

  page.addEventListener('click', _handleClick);
}

export function destroy() {
  const page = document.querySelector('[data-page="mood"]');
  if (!page) return;
  page.removeEventListener('click', _handleClick);
}

/* ─── Event Handler ─── */

function _handleClick(e) {
  const action = e.target.closest('[data-action]');
  if (action) {
    if (action.dataset.action === 'back') {
      router.navigate('home');
      return;
    }
    if (action.dataset.action === 'generate' && !action.disabled) {
      router.navigate('recommendation', { ..._selections });
      return;
    }
  }

  const selectable = e.target.closest('[data-group]');
  if (selectable) {
    _selectOption(selectable);
  }
}

/* ─── Selection ─── */

function _selectOption(el) {
  const group = el.dataset.group;
  const page = document.querySelector('[data-page="mood"]');
  if (!page) return;

  page.querySelectorAll(`[data-group="${group}"]`).forEach(item => {
    item.setAttribute('aria-pressed', 'false');
  });

  el.setAttribute('aria-pressed', 'true');
  _selections[group] = el.dataset.value;

  _updateGenerateButton();
}

function _updateGenerateButton() {
  const btn = document.getElementById('btn-generate');
  if (!btn) return;
  const allSelected = Object.values(_selections).every(v => v !== null);
  btn.disabled = !allSelected;
  btn.setAttribute('aria-disabled', String(!allSelected));
}

/* ─── SVG ─── */

const _backIcon = backIconSVG;
