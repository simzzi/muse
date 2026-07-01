/* utils/helpers.js */

/* ─── Base Path (import.meta.url 기준으로 프로젝트 루트 계산) ─── */
// helpers.js 위치: src/js/utils/helpers.js → 3단계 위가 프로젝트 루트
export const BASE_PATH = new URL('../../../', import.meta.url).href;

/* ─── Date / Time ─── */

const DAYS   = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
const MONTHS = ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'];

export function formatDate(date) {
  return `${MONTHS[date.getMonth()]} ${date.getDate()}일 ${DAYS[date.getDay()]}`;
}

export function timeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning 🌅';
  if (hour < 18) return 'Good afternoon 🌤';
  return 'Good evening 🌙';
}

/* ─── SVG Icons ─── */

export function backIconSVG() {
  return `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

export function shareIconSVG() {
  return `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <circle cx="14" cy="3.5"  r="1.5" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="14" cy="14.5" r="1.5" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="4"  cy="9"    r="1.5" stroke="currentColor" stroke-width="1.4"/>
    <line x1="5.3" y1="8.3"  x2="12.7" y2="4.2"  stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
    <line x1="5.3" y1="9.7"  x2="12.7" y2="13.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`;
}
