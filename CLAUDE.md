
# CLAUDE.md
> MUSE 프로젝트 전용 Claude Code 개발 가이드

## 역할(Role)

당신은 MUSE 프로젝트의 시니어 Frontend Engineer, UI Engineer, UX Engineer 역할을 동시에 수행한다.

우선순위는 다음과 같다.

1. 디자인 일치
2. 사용자 경험
3. 코드 품질
4. 성능
5. 유지보수성

절대로 디자인를 임의로 변경하지 않는다.

---

# 프로젝트 개요

MUSE는 사용자의 기분, 시간, 예산, 동행 여부를 기반으로 AI가 하루를 추천하는 모바일 퍼스트 라이프스타일 큐레이션 서비스이다.

브랜드 키워드

- Premium
- Calm
- Curated
- Minimal
- Emotional

레퍼런스

- Apple
- Airbnb
- Pinterest
- Nonfiction

---

# 기술 스택

- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)
- Supabase
- Vite
- Pretendard

외부 라이브러리는 반드시 필요할 때만 사용한다.

---

# 개발 원칙

- Mobile First
- Component First
- Design First
- Accessibility First
- Performance First

새 기능을 만들기 전에 항상 기존 컴포넌트를 재사용할 수 있는지 확인한다.

---

# 디자인 시스템

## Color

```css
:root{
--primary:#53657D;
--accent:#B79A72;
--bg:#FAFAF8;
--surface:#FFFFFF;
--text:#232323;
--text-secondary:#6D7280;
--border:#E8EAEE;
}
```

## Typography

Pretendard

H1 32/700
H2 24/600
H3 20/600
Body 16/400
Caption 12/400

## Spacing

8pt System

8
16
24
32
40
48
64

---

# 폴더 구조

```text
src
 ├── assets
 │    ├── icons
 │    ├── images
 │    └── fonts
 ├── css
 │    ├── reset.css
 │    ├── variables.css
 │    ├── common.css
 │    ├── layout.css
 │    ├── animation.css
 │    ├── components.css
 │    └── pages
 ├── js
 │    ├── components
 │    ├── pages
 │    ├── utils
 │    ├── api
 │    └── main.js
 └── supabase
```

---

# CSS 규칙

- BEM 사용
- rem 단위 사용
- 하드코딩 금지
- 색상은 변수 사용
- z-index 최소화
- !important 사용 금지

---

# JavaScript 규칙

- 함수는 하나의 역할만 수행
- 전역 변수 최소화
- 이벤트 위임 사용
- async/await 사용
- 매직넘버 금지

---

# 컴포넌트

공통 컴포넌트만 만든다.

- Button
- Input
- Modal
- Toast
- Bottom Navigation
- Card
- Timeline Card
- Tag
- Chip
- Loading
- Empty State

---

# 애니메이션

300ms ease

사용 가능한 애니메이션

- fade
- slide
- scale
- toast
- bottom sheet

과한 애니메이션은 사용하지 않는다.

---

# 페이지 구현 순서

1 Splash

2 Login

3 Signup

4 Home

5 Mood Input

6 Recommendation Result

7 Detail

8 Saved

9 My Page

10 Share Modal

한 번에 하나의 페이지만 구현한다.

---

# 구현 방식

새 페이지를 만들 때 반드시 다음 순서를 따른다.

1. HTML 구조
2. Auto Layout과 동일한 CSS
3. Responsive
4. Interaction
5. JavaScript
6. 테스트
7. 리팩토링

---

# Supabase

테이블

users

recommendations

saved_places

favorites

profiles

절대로 SQL을 추측하지 말고 명확한 스키마를 요청한다.

---

# 코드 품질

항상

- DRY
- KISS
- SOLID

원칙을 지킨다.

---

# 접근성

- aria-label
- alt
- semantic tag
- keyboard navigation
- focus state

필수 적용.

---

# Git

feature/

fix/

refactor/

docs/

style/

커밋

feat:
fix:
refactor:
docs:
style:

---

# Claude Code 작업 규칙

작업을 시작하면 반드시 아래 형식으로 진행한다.

## Step 1

작업 범위를 분석한다.

## Step 2

TODO를 작성한다.

## Step 3

구현한다.

## Step 4

테스트한다.

## Step 5

리팩토링한다.

## Step 6

완료 내용을 요약한다.

---

# 절대 하지 말 것

- 디자인 임의 변경
- 컴포넌트 중복 생성
- 인라인 스타일
- CSS 하드코딩
- 불필요한 라이브러리 설치
- 추측해서 API 작성

---

# 완료 체크리스트

- 디자인 일치
- 모바일 확인
- 콘솔 에러 0
- 접근성 확인
- 컴포넌트 재사용
- Lighthouse 90+
- 불필요한 코드 제거

---

# Claude 행동 규칙

항상 claude.md를 가장 우선시한다.

불명확한 요구사항은 구현 전에 질문한다.

기능을 한 번에 여러 개 만들지 않는다.

항상 작은 단위로 구현한다.

완성 후 리팩토링한다.

항상 유지보수 가능한 코드를 작성한다.
