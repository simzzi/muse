/* router.js */

import * as bottomNav from './components/bottomNav.js';

const ROUTES = {
  onboarding:     () => import('./pages/onboarding.js'),
  login:          () => import('./pages/login.js'),
  signup:         () => import('./pages/signup.js'),
  mood:           () => import('./pages/mood.js'),
  home:           () => import('./pages/home.js'),
  recommendation: () => import('./pages/recommendation.js'),
  detail:         () => import('./pages/detail.js'),
  saved:          () => import('./pages/saved.js'),
  profile:        () => import('./pages/profile.js'),
};

// Bottom Nav를 표시하는 페이지
const PAGES_WITH_NAV = new Set(['home', 'saved', 'profile']);

// pathname → pageId (onboarding은 '/' → '')
const PATH_TO_PAGE = {
  '':             'onboarding',
  login:          'login',
  signup:         'signup',
  mood:           'mood',
  home:           'home',
  recommendation: 'recommendation',
  detail:         'detail',
  saved:          'saved',
  profile:        'profile',
};

let _currentModule = null;

const router = {
  current: null,

  /**
   * 페이지 전환
   * @param {string} pageId - 라우트 이름 (ROUTES의 키)
   * @param {Object} params  - 페이지에 전달할 파라미터 (예: { id: 'place-001' })
   * @param {Object} options - { skipHistory: true } 이면 pushState 생략
   */
  async navigate(pageId, params = {}, options = {}) {
    const loader = ROUTES[pageId];
    if (!loader) {
      console.warn(`[Router] 알 수 없는 route: "${pageId}"`);
      return;
    }

    // 이전 페이지 정리
    if (_currentModule?.destroy) {
      _currentModule.destroy();
    }

    // 페이지 모듈 로드 및 렌더링
    const mod = await loader();
    _currentModule = mod;

    const container = document.getElementById('page-container');
    container.innerHTML = mod.render(params);

    // opacity 0 → 1 fade-in
    const pageEl = container.querySelector('.page');
    if (pageEl) {
      requestAnimationFrame(() => {
        pageEl.classList.add('page--active');
      });
    }

    // 페이지 초기화
    if (mod.init) {
      mod.init(params);
    }

    // Bottom Nav 표시/숨김
    if (PAGES_WITH_NAV.has(pageId)) {
      bottomNav.show();
      bottomNav.setActiveTab(pageId);
    } else {
      bottomNav.hide();
    }

    // 브라우저 히스토리 추가
    if (!options.skipHistory) {
      const path = pageId === 'onboarding' ? '/' : `/${pageId}`;
      history.pushState({ pageId, params }, '', path);
    }

    this.current = pageId;
  },

  /** 브라우저 뒤로가기 */
  back() {
    history.back();
  },

  /** 앱 초기화: popstate 리스너 등록 + 초기 페이지 결정 */
  init() {
    window.addEventListener('popstate', (e) => {
      const pageId = e.state?.pageId ?? 'onboarding';
      const params  = e.state?.params ?? {};
      this.navigate(pageId, params, { skipHistory: true });
    });

    // 현재 URL로 초기 페이지 결정
    const segment = window.location.pathname.replace(/^\//, '');
    const pageId  = PATH_TO_PAGE[segment] ?? 'onboarding';
    this.navigate(pageId, {}, { skipHistory: true });
  },
};

export default router;
