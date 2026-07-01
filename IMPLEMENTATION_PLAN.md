# MUSE — 구현 계획서 (정적 UI + 화면 전환)

> 기준: CLAUDE.md v1 / Figma 분석 2026-06-26

---

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 서비스 | MUSE — AI 라이프스타일 큐레이션 |
| 기술 스택 | HTML5 · CSS3 · Vanilla JavaScript (ES Modules) |
| 구조 | index.html 단일 파일 SPA |
| 폰트 | Pretendard (CDN), JejuMyeongjo (온보딩 헤드라인) |
| 디자인 너비 | 390px (모바일 기준) |
| 브레이크포인트 | 데스크탑에서 390px 중앙 정렬 |

---

## 2. 구현 대상 화면 목록

| # | 화면명 | Figma Node | Bottom Nav |
|---|--------|-----------|------------|
| 1 | 온보딩 | 76:1619 | ✗ |
| 2 | 로그인 | 78:1652 | ✗ |
| 3 | 회원가입 | 78:1688 | ✗ |
| 4 | 큐레이션(기분 입력) | 80:23 | ✗ |
| 5 | 홈 | 80:90 | ✓ (홈 active) |
| 6 | 추천 결과 | 81:219 | ✗ |
| 7 | 세부 화면 | 81:1122 | ✗ |
| 8 | 공유 모달 | 81:1502 | ✗ (세부 위에 오버레이) |
| 9 | 저장목록(전체) | 81:1722 | ✓ (저장 active) |
| 10 | 저장목록(리스트) | 81:1907 | ✓ (저장 active) |
| 11 | 마이페이지 | 81:1965 | ✓ (마이 active) |

---

## 3. 화면별 역할

### 온보딩
- 풀스크린 배경 이미지 + 반투명 오버레이
- MUSE 로고 (이미지 에셋)
- 헤드라인 (JejuMyeongjo): "오늘 하루를 특별하게 만들어보세요"
- 서브텍스트: "AI LIFESTYLE CURATOR" (letter-spacing 3px)
- 시작하기 버튼 → 회원가입 화면으로 이동
- "기존 계정으로 로그인" 텍스트 링크 → 로그인 화면으로 이동

### 로그인
- 이메일 + 비밀번호 입력
- 로그인 버튼 → 홈 화면으로 이동
- Google / 카카오 소셜 버튼 (정적, 클릭 시 Toast)
- 회원가입 링크

### 회원가입
- 이름 + 이메일 + 비밀번호 + 비밀번호 확인 입력
- 회원가입 버튼 → 홈 화면으로 이동
- Google / 카카오 소셜 버튼 (정적, 클릭 시 Toast) — 2열 배치
- 로그인 링크

### 큐레이션 (기분 입력)
- 4개 섹션: Today's Mood · Available Time · Budget · Companion
- Mood: 2×2 그리드 카드 (설렘 · 차분함 · 활기참 · 휴식이필요함)
- Time: 칩 선택 (2시간 · 반나절 · 하루 종일)
- Budget: 칩 선택 (1만원 이하 · 3만원 이하 · 5만원 이하 · 상관없음)
- Companion: 3칸 그리드 (혼자 · 친구 · 연인)
- "AI 추천 생성하기" 버튼 → 추천 결과 화면으로 이동 (로딩 300ms)
- 뒤로 가기 → 홈으로 이동

### 홈
- MUSE 로고 헤더
- 오늘 날짜 + 인사말
- "오늘의 큐레이션 시작하기" CTA 카드
- 최근 추천 결과 카드 (샘플 데이터)
- 저장한 장소 미리보기 카드
- Bottom Nav (홈 active)

### 추천 결과
- 타임라인 뷰: 왼쪽 시간 마커(#53657d 원형) + 수직 연결선 + 오른쪽 장소 카드
- 상단: "오늘의 MUSE Pick" 라벨 + 테마명 (Slow & Cozy ☁️)
- 태그 칩 리스트 (#차분함 #힐링타임 #감성적인 공간)
- AI 분석 박스 (황금색 라벨 + 설명 텍스트)
- 장소 카드 4개 (이미지 · 카테고리배지 · 즐겨찾기버튼 · 별점 · 위치 · 설명)
- "홈으로 이동하기" 고정 버튼 (하단)

### 세부 화면
- 히어로 이미지 (상단 전체 너비, h: 288px) + 상단 그라디언트
- 반투명 오버레이: 뒤로가기 버튼 + 공유 버튼
- 장소명 + 위치 + 별점 배지 (accent 색)
- 해시태그 칩 리스트
- 장소 소개 섹션
- AI 추천 포인트 카드 (bullet list, accent 불릿)
- 저장하기 + 위치 보기 버튼 행

### 공유 모달
- 세부 화면 위에 어두운 배경 오버레이 (rgba(0,0,0,0.4))
- 바텀시트: 둥근 상단 모서리 (24px), 드래그 핸들 (4px 바)
- 타이틀 "공유하기" + 닫기(X) 버튼
- 설명 텍스트
- MUSE PICK 공유 미리보기 카드 (다크 그라디언트 #53657d→#242f3f)
- 공유 방법 3개: 카카오(#fee500) / 링크 복사 / SNS 공유

### 저장목록 (전체 · 리스트)
- 타이틀 + 저장 개수 안내
- 필터 탭: 전체 / 장소 / 리스트 (클릭 시 뷰 전환)
- 전체/장소: 2열 그리드 카드 (이미지 · 이름 · 위치 · 하트버튼)
- 리스트: 수평 리스트 카드 (80px 썸네일 · 이름 · 별점 · 위치 · 태그 · 하트버튼)
- Bottom Nav (저장 active)

### 마이페이지
- 타이틀 + 설정 아이콘 버튼
- 프로필 아바타 (그라디언트 원 #53657d) + 닉네임 + 이메일
- 취향 일치도 카드 (87%) + "AI 분석 보기" 버튼
- 통계 행: 저장한 장소 / 방문한 장소 / 즐겨요
- 관심사 칩 리스트 (☕ 카페 · 🎨 전시 · 🌿 자연 · 🍷 와인 · 📚 독서 · 🎵 음악)
- 메뉴 리스트 (추천 기록 · 저장 목록 · 알림 설정 · 설정 · 도움말)
- 로그아웃 버튼
- Bottom Nav (마이 active)

---

## 4. 공통 컴포넌트 목록

| 컴포넌트 | 설명 |
|----------|------|
| Button | primary (dark pill #242f3f) · secondary (white border pill) · ghost (text only) |
| Input | label + field (border: #e8eaee, radius: 14px, h: 45-50px) |
| Chip/Tag | 필터칩 (선택/비선택) · 해시태그칩 · 관심사칩 |
| Card | 장소 카드 그리드형 / 리스트형 / 타임라인형 |
| TimelineMarker | 시간 원형 마커 (#53657d) + 수직 연결선 (#e8eaee) |
| BottomNav | 4탭 (홈 · 추천 · 저장 · 마이), active 상태 관리 |
| Modal/BottomSheet | 공유 바텀시트 |
| Toast | 링크 복사 완료 등 피드백 (2초 auto-dismiss) |
| Loading | AI 추천 생성 중 (pulse 애니메이션) |
| EmptyState | 저장 목록 비어 있을 때 |

---

## 5. 파일 구조

```
muse/
├── index.html
├── IMPLEMENTATION_PLAN.md
└── src/
    ├── assets/
    │   ├── icons/              # SVG 아이콘 (홈·추천·저장·마이·뒤로가기·공유 등)
    │   ├── images/             # 장소 이미지, 온보딩 배경 이미지
    │   └── fonts/              # (Pretendard CDN 사용, 로컬 불필요)
    ├── css/
    │   ├── reset.css           # 기본 초기화
    │   ├── variables.css       # CSS 커스텀 프로퍼티
    │   ├── common.css          # 공통 유틸 (visually-hidden 등)
    │   ├── layout.css          # 앱 컨테이너, 페이지 래퍼
    │   ├── animation.css       # 전환 애니메이션 (fade, slide, bottom-sheet)
    │   ├── components.css      # 공통 컴포넌트 스타일
    │   └── pages/
    │       ├── onboarding.css
    │       ├── auth.css        # 로그인 + 회원가입 공용
    │       ├── curation.css
    │       ├── home.css
    │       ├── recommendation.css
    │       ├── detail.css
    │       ├── saved.css
    │       └── mypage.css
    └── js/
        ├── main.js             # 진입점, 초기화
        ├── router.js           # 화면 전환 라우터
        ├── components/
        │   ├── bottomNav.js
        │   ├── modal.js
        │   └── toast.js
        ├── pages/
        │   ├── onboarding.js
        │   ├── auth.js         # 로그인 + 회원가입
        │   ├── curation.js
        │   ├── home.js
        │   ├── recommendation.js
        │   ├── detail.js
        │   ├── saved.js
        │   └── mypage.js
        ├── utils/
        │   └── helpers.js      # 날짜 포맷, 클립보드, formatRating 등
        ├── api/
        │   ├── places.js       # 장소 데이터 (샘플→Supabase)
        │   ├── recommendations.js
        │   ├── saved.js
        │   └── auth.js
        └── data/
            └── sample.js       # 정적 샘플 데이터
```

---

## 6. HTML Section 구조

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>MUSE</title>

  <!-- Pretendard Variable CDN -->
  <link rel="stylesheet"
    href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css" />

  <!-- CSS -->
  <link rel="stylesheet" href="src/css/reset.css" />
  <link rel="stylesheet" href="src/css/variables.css" />
  <link rel="stylesheet" href="src/css/common.css" />
  <link rel="stylesheet" href="src/css/layout.css" />
  <link rel="stylesheet" href="src/css/animation.css" />
  <link rel="stylesheet" href="src/css/components.css" />
  <link rel="stylesheet" href="src/css/pages/onboarding.css" />
  <link rel="stylesheet" href="src/css/pages/auth.css" />
  <link rel="stylesheet" href="src/css/pages/curation.css" />
  <link rel="stylesheet" href="src/css/pages/home.css" />
  <link rel="stylesheet" href="src/css/pages/recommendation.css" />
  <link rel="stylesheet" href="src/css/pages/detail.css" />
  <link rel="stylesheet" href="src/css/pages/saved.css" />
  <link rel="stylesheet" href="src/css/pages/mypage.css" />
</head>
<body>
  <div class="app" id="app">

    <!-- 1. 온보딩 -->
    <section class="page" id="page-onboarding" data-page="onboarding" aria-label="온보딩">
      <div class="onboarding__bg">
        <img src="src/assets/images/onboarding-bg.jpg" alt="" />
      </div>
      <div class="onboarding__content">
        <img class="onboarding__logo" src="src/assets/images/logo.png" alt="MUSE" />
        <p class="onboarding__subtitle">AI LIFESTYLE CURATOR</p>
        <h1 class="onboarding__title">오늘 하루를<br>특별하게 만들어보세요</h1>
      </div>
      <div class="onboarding__actions">
        <button class="btn btn--primary" data-action="go-signup">
          시작하기
          <span class="btn__icon" aria-hidden="true">→</span>
        </button>
        <button class="btn btn--ghost" data-action="go-login">기존 계정으로 로그인</button>
      </div>
    </section>

    <!-- 2. 로그인 -->
    <section class="page" id="page-login" data-page="login" aria-label="로그인">
      <header class="page__header">
        <img class="header__logo" src="src/assets/images/logo.png" alt="MUSE" />
      </header>
      <div class="auth__body">
        <h1 class="auth__title">다시 만나서<br>반가워요 👋</h1>
        <p class="auth__subtitle">로그인하고 오늘의 큐레이션을 시작해요.</p>
        <form class="auth__form" id="form-login" novalidate>
          <div class="input-group">
            <label class="input-group__label" for="login-email">이메일</label>
            <input class="input-group__field" id="login-email" type="email"
              placeholder="muse@example.com" autocomplete="email" />
          </div>
          <div class="input-group">
            <label class="input-group__label" for="login-password">비밀번호</label>
            <input class="input-group__field" id="login-password" type="password"
              placeholder="••••••••" autocomplete="current-password" />
          </div>
          <button class="btn btn--primary" type="submit">로그인</button>
        </form>
        <div class="auth__divider"><span>또는</span></div>
        <button class="btn btn--social" data-action="social-google">
          <img src="src/assets/icons/google.svg" alt="" aria-hidden="true" />
          Google로 계속하기
        </button>
        <button class="btn btn--kakao" data-action="social-kakao">
          <img src="src/assets/icons/kakao.svg" alt="" aria-hidden="true" />
          카카오로 계속하기
        </button>
        <p class="auth__link">
          계정이 없으신가요?
          <button class="btn btn--text" data-action="go-signup">회원가입</button>
        </p>
      </div>
    </section>

    <!-- 3. 회원가입 -->
    <section class="page" id="page-signup" data-page="signup" aria-label="회원가입">
      <header class="page__header">
        <img class="header__logo" src="src/assets/images/logo.png" alt="MUSE" />
      </header>
      <div class="auth__body">
        <h1 class="auth__title">새로운 하루,<br>MUSE와 시작해요✨</h1>
        <p class="auth__subtitle">회원가입하고 나만의 하루를 큐레이션해보세요.</p>
        <form class="auth__form" id="form-signup" novalidate>
          <div class="input-group">
            <label class="input-group__label" for="signup-name">이름</label>
            <input class="input-group__field" id="signup-name" type="text"
              placeholder="김뮤즈" autocomplete="name" />
          </div>
          <div class="input-group">
            <label class="input-group__label" for="signup-email">이메일</label>
            <input class="input-group__field" id="signup-email" type="email"
              placeholder="muse@example.com" autocomplete="email" />
          </div>
          <div class="input-group">
            <label class="input-group__label" for="signup-password">비밀번호</label>
            <input class="input-group__field" id="signup-password" type="password"
              placeholder="••••••••" autocomplete="new-password" />
          </div>
          <div class="input-group">
            <label class="input-group__label" for="signup-password-confirm">비밀번호 확인</label>
            <input class="input-group__field" id="signup-password-confirm" type="password"
              placeholder="••••••••" autocomplete="new-password" />
          </div>
          <button class="btn btn--primary" type="submit">회원가입</button>
        </form>
        <div class="auth__divider"><span>또는</span></div>
        <div class="auth__social-row">
          <button class="btn btn--social btn--social-sm" data-action="social-google">
            <img src="src/assets/icons/google.svg" alt="" aria-hidden="true" />
            Google로 계속하기
          </button>
          <button class="btn btn--kakao btn--kakao-sm" data-action="social-kakao">
            <img src="src/assets/icons/kakao.svg" alt="" aria-hidden="true" />
            카카오로 계속하기
          </button>
        </div>
        <p class="auth__link">
          이미 계정이 있으신가요?
          <button class="btn btn--text" data-action="go-login">로그인</button>
        </p>
      </div>
    </section>

    <!-- 4. 큐레이션 (기분 입력) -->
    <section class="page" id="page-curation" data-page="curation" aria-label="큐레이션 입력">
      <header class="page__header page__header--nav">
        <button class="btn btn--icon" data-action="back" aria-label="뒤로가기">
          <img src="src/assets/icons/arrow-left.svg" alt="" />
        </button>
        <span class="curation__badge">✦ AI CURATION</span>
      </header>
      <div class="curation__body">
        <h1 class="curation__title">오늘 당신의 하루를<br>디자인해 드릴게요🎨</h1>
        <p class="curation__subtitle">지금의 기분과 상황에 맞게 AI가<br>오직 당신을 위한 큐레이션을 제안해드려요.</p>

        <!-- Step 1: Today's Mood -->
        <div class="curation__section">
          <h2 class="curation__step">
            <span class="curation__step-num">1</span>
            Today's Mood
          </h2>
          <div class="curation__mood-grid" role="group" aria-label="기분 선택">
            <button class="mood-card" data-value="설렘" aria-pressed="false">
              <span class="mood-card__emoji">😊</span>
              <span class="mood-card__label">설렘</span>
            </button>
            <button class="mood-card" data-value="차분함" aria-pressed="false">
              <span class="mood-card__emoji">😌</span>
              <span class="mood-card__label">차분함</span>
            </button>
            <button class="mood-card" data-value="활기참" aria-pressed="false">
              <span class="mood-card__emoji">🔥</span>
              <span class="mood-card__label">활기참</span>
            </button>
            <button class="mood-card" data-value="휴식이필요함" aria-pressed="false">
              <span class="mood-card__emoji">😴</span>
              <span class="mood-card__label">휴식이 필요함</span>
            </button>
          </div>
        </div>

        <!-- Step 2: Available Time -->
        <div class="curation__section">
          <h2 class="curation__step">
            <span class="curation__step-num">2</span>
            Available Time
          </h2>
          <div class="chip-group" role="group" aria-label="시간 선택">
            <button class="chip" data-value="2시간" aria-pressed="false">2시간</button>
            <button class="chip" data-value="반나절" aria-pressed="false">반나절</button>
            <button class="chip" data-value="하루종일" aria-pressed="false">하루 종일</button>
          </div>
        </div>

        <!-- Step 3: Budget -->
        <div class="curation__section">
          <h2 class="curation__step">
            <span class="curation__step-num">3</span>
            Budget
          </h2>
          <div class="chip-group" role="group" aria-label="예산 선택">
            <button class="chip" data-value="1만원이하" aria-pressed="false">1만원 이하</button>
            <button class="chip" data-value="3만원이하" aria-pressed="false">3만원 이하</button>
            <button class="chip" data-value="5만원이하" aria-pressed="false">5만원 이하</button>
            <button class="chip" data-value="상관없음" aria-pressed="false">상관없음</button>
          </div>
        </div>

        <!-- Step 4: Companion -->
        <div class="curation__section">
          <h2 class="curation__step">
            <span class="curation__step-num">4</span>
            Companion
          </h2>
          <div class="curation__companion-grid" role="group" aria-label="동행 선택">
            <button class="companion-card" data-value="혼자" aria-pressed="false">
              <span class="companion-card__emoji">🧍</span>
              <span class="companion-card__label">혼자</span>
            </button>
            <button class="companion-card" data-value="친구" aria-pressed="false">
              <span class="companion-card__emoji">👫</span>
              <span class="companion-card__label">친구</span>
            </button>
            <button class="companion-card" data-value="연인" aria-pressed="false">
              <span class="companion-card__emoji">💑</span>
              <span class="companion-card__label">연인</span>
            </button>
          </div>
        </div>
      </div>

      <div class="curation__footer">
        <button class="btn btn--primary btn--full" id="btn-generate" data-action="generate">
          ✦ AI 추천 생성하기
        </button>
      </div>
    </section>

    <!-- 5. 홈 -->
    <section class="page" id="page-home" data-page="home" aria-label="홈">
      <header class="page__header page__header--home">
        <img class="header__logo" src="src/assets/images/logo.png" alt="MUSE" />
        <p class="header__date" id="home-date"></p>
      </header>
      <div class="home__body">
        <!-- CTA 카드 -->
        <div class="home__cta" data-action="go-curation" role="button" tabindex="0"
          aria-label="오늘의 큐레이션 시작하기">
          <p class="home__cta-label">오늘의 큐레이션 시작하기</p>
          <span class="home__cta-icon">✦</span>
        </div>
        <!-- 최근 추천 -->
        <section class="home__section" aria-labelledby="home-recent-title">
          <h2 class="home__section-title" id="home-recent-title">최근 추천</h2>
          <div class="home__cards-scroll" id="home-recent-cards"></div>
        </section>
        <!-- 저장한 장소 -->
        <section class="home__section" aria-labelledby="home-saved-title">
          <h2 class="home__section-title" id="home-saved-title">저장한 장소</h2>
          <div class="home__cards-scroll" id="home-saved-cards"></div>
        </section>
      </div>
    </section>

    <!-- 6. 추천 결과 -->
    <section class="page" id="page-recommendation" data-page="recommendation" aria-label="추천 결과">
      <header class="rec__header">
        <div class="rec__header-text">
          <p class="rec__label">오늘의 MUSE Pick</p>
          <h1 class="rec__title" id="rec-title"></h1>
        </div>
        <button class="btn btn--icon" data-action="open-share" aria-label="공유하기">
          <img src="src/assets/icons/share.svg" alt="" />
        </button>
      </header>

      <div class="rec__body">
        <div class="tag-list" id="rec-tags" aria-label="추천 태그"></div>

        <div class="rec__ai-box">
          <div class="rec__ai-label">
            <img src="src/assets/icons/sparkle.svg" alt="" aria-hidden="true" />
            AI 분석
          </div>
          <p class="rec__ai-text" id="rec-ai-text"></p>
        </div>

        <h2 class="rec__section-title">AI 추천 공간</h2>
        <div class="rec__timeline" id="rec-timeline" aria-label="추천 장소 타임라인"></div>
      </div>

      <div class="rec__footer">
        <button class="btn btn--primary btn--full" data-action="go-home">홈으로 이동하기</button>
      </div>
    </section>

    <!-- 7. 세부 화면 -->
    <section class="page" id="page-detail" data-page="detail" aria-label="장소 세부 정보">
      <div class="detail__hero">
        <img class="detail__hero-img" id="detail-hero-img" src="" alt="" />
        <div class="detail__hero-gradient" aria-hidden="true"></div>
        <div class="detail__hero-actions">
          <button class="btn btn--icon btn--glass" data-action="back" aria-label="뒤로가기">
            <img src="src/assets/icons/arrow-left.svg" alt="" />
          </button>
          <button class="btn btn--icon btn--glass" data-action="open-share" aria-label="공유하기">
            <img src="src/assets/icons/share.svg" alt="" />
          </button>
        </div>
      </div>

      <div class="detail__body">
        <div class="detail__info-row">
          <div class="detail__info-left">
            <h1 class="detail__name" id="detail-name"></h1>
            <p class="detail__location" id="detail-location"></p>
          </div>
          <div class="detail__rating" id="detail-rating"></div>
        </div>

        <div class="tag-list" id="detail-tags" aria-label="장소 태그"></div>

        <section class="detail__section" aria-labelledby="detail-desc-title">
          <h2 class="detail__section-title" id="detail-desc-title">장소 소개</h2>
          <p class="detail__desc" id="detail-desc"></p>
        </section>

        <section class="detail__section" aria-labelledby="detail-ai-title">
          <div class="detail__ai-card">
            <div class="detail__ai-header">
              <img src="src/assets/icons/sparkle.svg" alt="" aria-hidden="true" />
              <h2 class="detail__ai-title" id="detail-ai-title">AI 추천 포인트</h2>
            </div>
            <ul class="detail__ai-list" id="detail-ai-points" aria-label="AI 추천 포인트"></ul>
          </div>
        </section>

        <div class="detail__actions">
          <button class="btn btn--secondary" id="btn-save-place" data-action="save-place">
            <img src="src/assets/icons/heart.svg" alt="" aria-hidden="true" />
            저장하기
          </button>
          <button class="btn btn--primary" data-action="view-location">
            <img src="src/assets/icons/location.svg" alt="" aria-hidden="true" />
            위치 보기
          </button>
        </div>
      </div>
    </section>

    <!-- 8. 저장목록 -->
    <section class="page" id="page-saved" data-page="saved" aria-label="저장 목록">
      <header class="page__header">
        <h1 class="page__title">저장 목록</h1>
      </header>
      <div class="saved__body">
        <p class="saved__count" id="saved-count"></p>
        <div class="saved__filter" role="tablist" aria-label="저장 목록 필터">
          <button class="saved__filter-btn saved__filter-btn--active" role="tab"
            data-view="all" aria-selected="true">전체</button>
          <button class="saved__filter-btn" role="tab"
            data-view="place" aria-selected="false">장소</button>
          <button class="saved__filter-btn" role="tab"
            data-view="list" aria-selected="false">리스트</button>
        </div>
        <div class="saved__grid" id="saved-grid" role="tabpanel"></div>
        <div class="saved__list" id="saved-list" role="tabpanel" hidden></div>
      </div>
    </section>

    <!-- 9. 마이페이지 -->
    <section class="page" id="page-mypage" data-page="mypage" aria-label="마이페이지">
      <header class="page__header page__header--between">
        <h1 class="page__title">마이페이지</h1>
        <button class="btn btn--icon" aria-label="설정">
          <img src="src/assets/icons/settings.svg" alt="" />
        </button>
      </header>
      <div class="mypage__body">
        <div class="mypage__profile">
          <div class="mypage__avatar" aria-hidden="true">🧑</div>
          <div class="mypage__profile-info">
            <p class="mypage__name" id="mypage-name"></p>
            <p class="mypage__email" id="mypage-email"></p>
          </div>
        </div>
        <div class="mypage__match-card">
          <div class="mypage__match-left">
            <p class="mypage__match-label">
              <img src="src/assets/icons/sparkle.svg" alt="" aria-hidden="true" />
              취향 일치도
            </p>
            <p class="mypage__match-score" id="mypage-match"></p>
          </div>
          <button class="btn btn--chip" data-action="view-analysis">
            AI 분석 보기 &rsaquo;
          </button>
        </div>
        <div class="mypage__stats" id="mypage-stats" aria-label="나의 통계"></div>
        <section class="mypage__section" aria-labelledby="mypage-interests-title">
          <h2 class="mypage__section-title" id="mypage-interests-title">관심사</h2>
          <div class="mypage__interests" id="mypage-interests"></div>
        </section>
        <nav class="mypage__menu" aria-label="마이페이지 메뉴">
          <button class="mypage__menu-item" data-action="goto-history">
            <span class="mypage__menu-icon">
              <img src="src/assets/icons/bookmark.svg" alt="" aria-hidden="true" />
            </span>
            <span class="mypage__menu-label">추천 기록</span>
            <span class="mypage__menu-count">12</span>
            <img src="src/assets/icons/chevron-right.svg" alt="" aria-hidden="true" />
          </button>
          <button class="mypage__menu-item" data-action="go-saved">
            <span class="mypage__menu-icon">
              <img src="src/assets/icons/heart.svg" alt="" aria-hidden="true" />
            </span>
            <span class="mypage__menu-label">저장 목록</span>
            <span class="mypage__menu-count">24</span>
            <img src="src/assets/icons/chevron-right.svg" alt="" aria-hidden="true" />
          </button>
          <button class="mypage__menu-item" data-action="goto-notification">
            <span class="mypage__menu-icon">
              <img src="src/assets/icons/bell.svg" alt="" aria-hidden="true" />
            </span>
            <span class="mypage__menu-label">알림 설정</span>
            <img src="src/assets/icons/chevron-right.svg" alt="" aria-hidden="true" />
          </button>
          <button class="mypage__menu-item" data-action="goto-settings">
            <span class="mypage__menu-icon">
              <img src="src/assets/icons/settings.svg" alt="" aria-hidden="true" />
            </span>
            <span class="mypage__menu-label">설정</span>
            <img src="src/assets/icons/chevron-right.svg" alt="" aria-hidden="true" />
          </button>
          <button class="mypage__menu-item" data-action="goto-help">
            <span class="mypage__menu-icon">
              <img src="src/assets/icons/help.svg" alt="" aria-hidden="true" />
            </span>
            <span class="mypage__menu-label">도움말</span>
            <img src="src/assets/icons/chevron-right.svg" alt="" aria-hidden="true" />
          </button>
        </nav>
        <button class="btn btn--logout" data-action="logout">
          <img src="src/assets/icons/logout.svg" alt="" aria-hidden="true" />
          로그아웃
        </button>
      </div>
    </section>

    <!-- Bottom Navigation (공통, app 레벨) -->
    <nav class="bottom-nav" id="bottom-nav" aria-label="하단 탭 메뉴" hidden>
      <button class="bottom-nav__tab" data-tab="home" data-action="go-home" aria-label="홈">
        <img class="bottom-nav__icon" src="src/assets/icons/home.svg" alt="" aria-hidden="true" />
        <span class="bottom-nav__label">홈</span>
      </button>
      <button class="bottom-nav__tab" data-tab="recommendation" data-action="go-recommendation"
        aria-label="추천">
        <img class="bottom-nav__icon" src="src/assets/icons/compass.svg" alt="" aria-hidden="true" />
        <span class="bottom-nav__label">추천</span>
      </button>
      <button class="bottom-nav__tab" data-tab="saved" data-action="go-saved" aria-label="저장">
        <img class="bottom-nav__icon" src="src/assets/icons/bookmark.svg" alt="" aria-hidden="true" />
        <span class="bottom-nav__label">저장</span>
      </button>
      <button class="bottom-nav__tab" data-tab="mypage" data-action="go-mypage" aria-label="마이">
        <img class="bottom-nav__icon" src="src/assets/icons/person.svg" alt="" aria-hidden="true" />
        <span class="bottom-nav__label">마이</span>
      </button>
    </nav>

    <!-- 공유 모달 (바텀시트, 공통) -->
    <div class="modal-overlay" id="modal-share" role="dialog" aria-modal="true"
      aria-label="공유하기" hidden>
      <div class="bottom-sheet" id="bottom-sheet-share">
        <div class="bottom-sheet__handle" aria-hidden="true"></div>
        <div class="bottom-sheet__header">
          <h2 class="bottom-sheet__title">공유하기</h2>
          <button class="btn btn--icon" data-action="close-share" aria-label="닫기">
            <img src="src/assets/icons/close.svg" alt="" />
          </button>
        </div>
        <p class="bottom-sheet__desc">오늘의 MUSE 큐레이션을 공유해보세요.</p>
        <div class="share__preview" id="share-preview">
          <!-- JS로 렌더링 -->
        </div>
        <div class="share__actions">
          <button class="share__btn share__btn--kakao" data-action="share-kakao">
            <span class="share__btn-icon">💬</span>
            <span class="share__btn-label">카카오</span>
          </button>
          <button class="share__btn" data-action="share-link">
            <span class="share__btn-icon">🔗</span>
            <span class="share__btn-label">링크 복사</span>
          </button>
          <button class="share__btn" data-action="share-sns">
            <span class="share__btn-icon">📤</span>
            <span class="share__btn-label">SNS 공유</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div class="toast" id="toast" role="status" aria-live="polite" hidden></div>

  </div><!-- /.app -->

  <script type="module" src="src/js/main.js"></script>
</body>
</html>
```

---

## 7. CSS 설계 방식

### variables.css
```css
:root {
  /* Colors */
  --primary: #53657D;
  --primary-dark: #242f3f;
  --accent: #B79A72;
  --bg: #FAFAF8;
  --surface: #FFFFFF;
  --text: #232323;
  --text-secondary: #6D7280;
  --text-placeholder: #C4C7CE;
  --border: #E8EAEE;
  --kakao: #FEE500;
  --kakao-text: #191919;

  /* Border Radius */
  --radius-sm: 0.875rem;    /* 14px — input */
  --radius-md: 1rem;        /* 16px — card */
  --radius-lg: 1.5rem;      /* 24px — bottom sheet */
  --radius-full: 9999px;    /* pill */

  /* Shadows */
  --shadow-card: 0px 1px 3px rgba(0,0,0,0.1), 0px 1px 2px -1px rgba(0,0,0,0.1);

  /* Transition */
  --transition: 300ms ease;

  /* Layout */
  --bottom-nav-height: 4.25rem;  /* 68px */
  --safe-area-bottom: env(safe-area-inset-bottom, 0px);
  --page-padding: 1rem;          /* 16px */
  --page-content-width: 20.125rem; /* 322px */
}
```

### BEM 네이밍 예시
```
.bottom-nav                 블록
.bottom-nav__tab            엘리먼트
.bottom-nav__tab--active    모디파이어

.card                       블록
.card__image                엘리먼트
.card--list                 모디파이어 (리스트 뷰 카드)
```

### layout.css 핵심 구조
```css
/* 모바일 컨테이너 */
.app {
  max-width: 24.375rem;  /* 390px */
  min-height: 100dvh;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
  background: var(--bg);
}

/* 페이지 기본 (모든 페이지 공통) */
.page {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background: var(--surface);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--transition);
}

.page--active {
  opacity: 1;
  pointer-events: auto;
}

/* Bottom Nav 있는 페이지 — 콘텐츠 영역 하단 패딩 */
.page--has-nav .page__body {
  padding-bottom: calc(var(--bottom-nav-height) + var(--safe-area-bottom));
}
```

---

## 8. JavaScript 모듈 설계

### router.js — 핵심 역할
```javascript
const PAGES_WITH_NAV = new Set(['home', 'saved', 'mypage']);

const router = {
  stack: [],        // 뒤로가기 히스토리
  current: null,    // 현재 페이지 ID

  navigate(pageId, params = {}) {
    // 1. 현재 페이지 비활성화
    // 2. 대상 페이지 활성화
    // 3. Bottom Nav 표시/숨김
    // 4. Bottom Nav active 탭 업데이트
    // 5. 페이지 init() 호출
    // 6. stack push
  },

  back() {
    // stack.pop() → 이전 페이지로 navigate
  }
};
```

### components/bottomNav.js
```javascript
export function init() {
  // 이벤트 위임: #bottom-nav 클릭 처리
  document.getElementById('bottom-nav').addEventListener('click', (e) => {
    const tab = e.target.closest('[data-action]');
    if (!tab) return;
    router.navigate(tab.dataset.action.replace('go-', ''));
  });
}

export function setActiveTab(tabName) {
  document.querySelectorAll('.bottom-nav__tab').forEach(tab => {
    const isActive = tab.dataset.tab === tabName;
    tab.classList.toggle('bottom-nav__tab--active', isActive);
    tab.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}

export function show() { document.getElementById('bottom-nav').hidden = false; }
export function hide() { document.getElementById('bottom-nav').hidden = true; }
```

### components/modal.js
```javascript
export function openShareModal(data) {
  renderSharePreview(data);
  const overlay = document.getElementById('modal-share');
  overlay.hidden = false;
  // requestAnimationFrame으로 translateY 애니메이션 트리거
  requestAnimationFrame(() => {
    document.getElementById('bottom-sheet-share').classList.add('bottom-sheet--open');
  });
}

export function closeShareModal() {
  const sheet = document.getElementById('bottom-sheet-share');
  sheet.classList.remove('bottom-sheet--open');
  sheet.addEventListener('transitionend', () => {
    document.getElementById('modal-share').hidden = true;
  }, { once: true });
}
```

### components/toast.js
```javascript
export function showToast(message, duration = 2000) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add('toast--visible');
  setTimeout(() => {
    toast.classList.remove('toast--visible');
    toast.addEventListener('transitionend', () => { toast.hidden = true; }, { once: true });
  }, duration);
}
```

### pages/*.js 공통 인터페이스
```javascript
// 각 페이지 모듈이 export하는 함수
export function init(params = {}) {
  // 샘플 데이터 주입 + DOM 업데이트
  render();
  bindEvents();
}

function render() { /* DOM 업데이트 */ }
function bindEvents() { /* 이벤트 등록 */ }
export function destroy() { /* 이벤트 정리 (필요 시) */ }
```

### api/*.js — Supabase 전환 대비 인터페이스
```javascript
// api/places.js
import { samplePlaces } from '../data/sample.js';

export async function getPlaces() {
  return samplePlaces;
  // Supabase 전환 시:
  // const { data } = await supabase.from('places').select('*');
  // return data;
}

export async function getPlaceById(id) {
  return samplePlaces.find(p => p.id === id) ?? null;
}
```

---

## 9. 화면 전환 방식

### Fade (기본 전환, 300ms)
- 온보딩 ↔ 로그인/회원가입
- Bottom Nav 탭 전환 (홈 ↔ 저장 ↔ 마이)

### Slide (뎁스 이동, 300ms)
- 홈 → 큐레이션, 추천 결과, 세부 화면 (오른쪽에서 진입)
- 뒤로가기 (왼쪽으로 퇴장)

### Bottom Sheet (300ms)
- 공유 모달 (translateY 100% → 0%)

### 전체 화면 전환 흐름
```
온보딩
  ├─ [시작하기] ──────── fade → 회원가입
  └─ [기존 계정으로 로그인] fade → 로그인

로그인
  ├─ [로그인] ────────── fade → 홈
  └─ [회원가입] ──────── fade → 회원가입

회원가입
  ├─ [회원가입] ──────── fade → 홈
  └─ [로그인] ────────── fade → 로그인

홈 (Bottom Nav 표시)
  ├─ [CTA 카드] ──────── slide → 큐레이션
  ├─ [카드 클릭] ─────── slide → 세부화면
  └─ Bottom Nav ──────── fade ↔ 저장목록 ↔ 마이페이지

큐레이션
  ├─ [뒤로가기] ──────── slide back → 홈
  └─ [AI 추천 생성하기] slide → 추천 결과

추천 결과
  ├─ [카드 클릭] ─────── slide → 세부화면
  ├─ [공유] ──────────── bottom-sheet → 공유 모달
  └─ [홈으로 이동하기] fade → 홈

세부화면
  ├─ [뒤로가기] ──────── slide back → 추천 결과 or 저장목록
  └─ [공유] ──────────── bottom-sheet → 공유 모달

저장목록 (Bottom Nav 표시)
  ├─ [카드 클릭] ─────── slide → 세부화면
  └─ [필터 탭] ───────── 동일 페이지 뷰 전환 (grid ↔ list)

마이페이지 (Bottom Nav 표시)
  └─ [저장 목록 메뉴] ── fade → 저장목록
```

---

## 10. Bottom Nav 표시/숨김 규칙

| 화면 | Bottom Nav | Active 탭 |
|------|-----------|-----------|
| 온보딩 | 숨김 | — |
| 로그인 | 숨김 | — |
| 회원가입 | 숨김 | — |
| 큐레이션 | 숨김 | — |
| **홈** | **표시** | **홈** |
| 추천 결과 | 숨김 | — |
| 세부 화면 | 숨김 | — |
| 공유 모달 | 숨김 | — |
| **저장목록** | **표시** | **저장** |
| **마이페이지** | **표시** | **마이** |

**구현 원칙:** Bottom Nav는 `#bottom-nav` 하나를 `.app` 레벨에서 공유. router.navigate()에서 `PAGES_WITH_NAV` Set으로 판별하여 show/hide 호출.

---

## 11. 모달/바텀시트 처리 방식

### 공유 모달 (바텀시트)

| 단계 | 동작 |
|------|------|
| 열기 | `hidden` 해제 → rAF 후 `.bottom-sheet--open` 클래스 추가 |
| 애니메이션 | `transform: translateY(100%)` → `translateY(0)` (300ms ease) |
| 닫기 | `.bottom-sheet--open` 제거 → `transitionend` 후 `hidden = true` |
| 트리거 | 공유 버튼 클릭, X 버튼 클릭, 오버레이 클릭 |
| 접근성 | `role="dialog"`, `aria-modal="true"`, 포커스 트랩 |

```css
/* animation.css */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 100;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.bottom-sheet {
  width: 100%;
  max-width: 24.375rem; /* 390px */
  background: var(--surface);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  transform: translateY(100%);
  transition: transform var(--transition);
  padding-bottom: calc(2.5rem + var(--safe-area-bottom));
}

.bottom-sheet--open {
  transform: translateY(0);
}
```

### 저장목록 뷰 전환 (그리드 ↔ 리스트)
- 모달 아님, 동일 페이지 내 DOM 토글
- 필터 버튼 클릭 → `aria-selected` 업데이트 + `hidden` 토글

---

## 12. 샘플 데이터 구조

```javascript
// src/js/data/sample.js

export const samplePlaces = [
  {
    id: 'place-001',
    name: '성수 전시',
    category: '전시',
    location: '성동구 성수동',
    rating: 4.7,
    description: '감각적인 현대 미술 전시. 매주 새로운 작가의 작품과 함께 조용히 나만의 시간을 보낼 수 있어요.',
    tags: ['#전시', '#성수', '#감성공간'],
    ai_points: [
      '조용한 공간에서 나만의 시간 보내기',
      '인스타그램 핫스팟 포함',
      '큐레이션 아트 감상 가능'
    ],
    image: 'src/assets/images/place-seongsu-exhibition.jpg',
    time: '14:00'
  },
  {
    id: 'place-002',
    name: '오전트 커피',
    category: '감성 카페',
    location: '성동구 연무동',
    rating: 4.9,
    description: '통창으로 쏟아지는 자연광이 아름다운 감성 카페. 핸드드립 커피와 시그니처 디저트가 유명해요.',
    tags: ['#감성카페', '#혼자가기좋은'],
    ai_points: ['자연광 가득한 통창 카페', '조용한 분위기로 작업하기 좋은 공간'],
    image: 'src/assets/images/place-ojeont-coffee.jpg',
    time: '16:00'
  },
  {
    id: 'place-003',
    name: '서울숲 산책',
    category: '자연',
    location: '성동구 성수동',
    rating: 4.8,
    description: '도심 속 자연. 저녁 노을이 아름다운 힐링 산책 코스. 계절마다 새로운 표정을 보여줘요.',
    tags: ['#산책', '#자연'],
    ai_points: ['계절마다 새로운 풍경', '저녁 노을 명소', '도심 속 힐링 공간'],
    image: 'src/assets/images/place-seoul-forest.jpg',
    time: '18:00'
  },
  {
    id: 'place-004',
    name: '다이닝 와인바',
    category: '저녁',
    location: '성동구 연무동',
    rating: 4.6,
    description: '하루를 완벽하게 마무리하는 분위기의 와인 다이닝. 소믈리에 추천 큐레이션 와인 리스트.',
    tags: ['#와인', '#다이닝', '#감성저녁'],
    ai_points: ['소믈리에 추천 와인 리스트', '감성 조명 분위기', '하루 마무리 코스 추천'],
    image: 'src/assets/images/place-wine-dining.jpg',
    time: '20:00'
  }
];

export const sampleRecommendation = {
  id: 'rec-001',
  title: 'Slow & Cozy ☁️',
  tags: ['#차분함', '#힐링타임', '#감성적인 공간'],
  ai_summary: '조용한 공간에서 나만의 시간을 보내며 에너지를 충전하는 타입이에요. 감성적인 공간들로 큐레이션했어요.',
  places: samplePlaces
};

export const sampleSaved = [
  { id: 'saved-001', type: 'place', place: samplePlaces[1], saved_at: '2026-06-25' },
  { id: 'saved-002', type: 'place', place: samplePlaces[2], saved_at: '2026-06-24' }
];

export const sampleUser = {
  name: '뮤즈님',
  email: 'kimmuse@muse.ai',
  match_score: 87,
  stats: { saved: 24, visited: 8, liked: 56 },
  interests: ['☕ 카페', '🎨 전시', '🌿 자연', '🍷 와인', '📚 독서', '🎵 음악']
};
```

---

## 13. 이후 Supabase 연결을 고려한 구조

### api/ 디렉터리 역할 분리

| 파일 | Supabase 연결 후 역할 |
|------|----------------------|
| `api/auth.js` | `supabase.auth.signIn/signUp/signOut/getUser` |
| `api/places.js` | `supabase.from('places').select()` |
| `api/recommendations.js` | `supabase.from('recommendations').insert/select` |
| `api/saved.js` | `supabase.from('saved_places').insert/delete/select` |

### Supabase 클라이언트 준비 (추후 생성)
```javascript
// src/js/supabase/client.js
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';
const SUPABASE_URL = 'YOUR_URL';
const SUPABASE_ANON_KEY = 'YOUR_KEY';
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
```

### Supabase 테이블 (CLAUDE.md 기준)
- `users` / `profiles` — 사용자 정보, 관심사
- `recommendations` — 큐레이션 결과 (mood, time, budget, companion, places)
- `saved_places` — 저장한 장소 (user_id, place_id)
- `favorites` — 즐겨찾기

### 전환 원칙
- **인터페이스 동일** — api 함수 시그니처 유지, 내부만 교체
- **async/await 일관성** — 현재 샘플도 `Promise.resolve()` 반환
- **컴포넌트/페이지 코드 수정 없음**

---

## 14. 구현 순서

CLAUDE.md 규칙: **한 번에 하나의 페이지만 구현.**

| 순서 | 작업 | 완료 기준 |
|------|------|-----------|
| 1 | 프로젝트 초기 세팅 | 파일 구조 생성, CSS 변수·reset·layout 완성, 390px 컨테이너 확인 |
| 2 | 온보딩 화면 | 풀스크린 배경, 버튼 클릭 → 화면 전환 동작 |
| 3 | 로그인 화면 | 폼 스타일, Google·카카오 Toast, 화면 전환 |
| 4 | 회원가입 화면 | auth.css 공통 재사용, 2열 소셜 버튼 |
| 5 | 홈 화면 | Bottom Nav 완성, 날짜 표시, 샘플 카드 렌더링 |
| 6 | 큐레이션 입력 화면 | 선택 상태 토글 (mood·time·budget·companion) |
| 7 | 추천 결과 화면 | 타임라인 레이아웃, 카드 4개 렌더링 |
| 8 | 세부 화면 | 히어로 이미지, AI 포인트 카드, 저장하기 |
| 9 | 저장목록 화면 | 그리드/리스트 뷰 전환, 필터 탭 |
| 10 | 마이페이지 | 통계, 관심사 칩, 메뉴 리스트 |
| 11 | 공유 모달 | 바텀시트 슬라이드 애니메이션, 링크 복사 Toast |
| 12 | 화면 전환 완성 | router.js 히스토리 관리, 슬라이드 전환 적용 |
| 13 | 공통 피드백 | Toast, Loading, EmptyState 완성 |
| 14 | 접근성 점검 | aria-label, alt, semantic, focus-visible |
| 15 | 최종 리팩토링 | DRY 원칙, 콘솔 에러 0, 불필요 코드 제거 |

---

## 15. 테스트 체크리스트

### 화면 전환 확인
- [ ] 온보딩 → 회원가입 / 로그인 전환 정상
- [ ] 로그인 → 홈 전환 정상
- [ ] 회원가입 → 홈 전환 정상
- [ ] 홈 → 큐레이션 전환, 뒤로가기 동작
- [ ] 큐레이션: 각 섹션 선택 상태 토글 (단일 선택)
- [ ] 큐레이션 → 추천 결과 전환 (로딩 표시 포함)
- [ ] 추천 결과 → 카드 클릭 → 세부 화면 슬라이드 전환
- [ ] 세부 화면 → 뒤로가기, 공유 버튼 동작
- [ ] 공유 모달: 바텀시트 열기/닫기, 링크 복사 Toast 확인
- [ ] 저장목록: 전체/장소/리스트 탭 전환 정상
- [ ] Bottom Nav: 홈 ↔ 저장목록 ↔ 마이페이지 전환, active 상태 표시

### 디자인 일치 확인
- [ ] 색상 — CSS 변수 사용, Figma 색상과 일치
- [ ] 폰트 — Pretendard 적용, 온보딩 헤드라인 JejuMyeongjo
- [ ] 간격 — 8pt 시스템 준수 (16/24/32px 중심)
- [ ] 버튼 높이 — primary 50px, input 45-50px
- [ ] border-radius — input 14px, card 16px, pill 9999px
- [ ] Bottom Nav — 높이 68px, border-top #e8eaee, active 탭 상단 2px 바
- [ ] 별점 색상 — #b79a72 (--accent)
- [ ] AI 분석 배지 — #b79a72 텍스트
- [ ] 온보딩 배경 이미지 + 오버레이 (opacity 0.9)

### 반응형/모바일
- [ ] 모바일 Chrome 390px 기준 정상 렌더링
- [ ] 데스크탑에서 390px 중앙 정렬 (좌우 여백 생김)
- [ ] iOS safe area 대응 (하단 여백)
- [ ] 스크롤 동작 확인 (추천 결과, 세부, 마이페이지)
- [ ] 100dvh 사용 (모바일 브라우저 주소창 대응)

### 접근성
- [ ] 모든 `<img>` alt 속성 설정 (장식 이미지는 `alt=""`)
- [ ] 버튼 aria-label 설정 (아이콘 버튼)
- [ ] 시맨틱 HTML (section, nav, header, h1-h2, button)
- [ ] focus-visible 스타일 확인 (키보드 탭 시 포커스 표시)
- [ ] role/aria-* 속성 — tablist/tab, dialog/aria-modal, live region

### 코드 품질
- [ ] 콘솔 에러 0개
- [ ] 인라인 스타일 없음
- [ ] CSS 하드코딩 없음 (색상·간격 모두 변수)
- [ ] 전역 변수 최소화 (모듈 스코프 활용)
- [ ] 이벤트 위임 사용 여부 확인
- [ ] 매직넘버 없음 (상수 또는 변수 사용)
