/* pages/signup.js */

import router from '../router.js';
import { showToast } from '../components/toast.js';

export function render(_params = {}) {
  return `
    <section class="page page--signup" data-page="signup" aria-label="회원가입">

      <header class="page__header">
        <svg class="header__logo" viewBox="0 0 58 21" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MUSE">
          <path d="M17.2972 2.14648C18.6832 0.774618 20.267 0.170442 22.1761 1.02148C25.5965 2.5456 24.5273 6.37083 24.8197 9.36133L24.9652 16.6543C25.047 19.3476 22.9537 20.8888 20.3744 20.5957C19.5933 20.5067 19.231 19.5045 19.6927 18.875C20.2462 18.1208 21.2482 18.6752 22.017 18.2842C23.1549 17.7052 22.8285 16.3219 22.8285 14.8389L22.6781 11.3623L22.6068 6.88184C22.4497 5.77595 22.8396 4.46062 22.014 3.55273C21.3006 2.76852 20.1326 2.65617 19.2748 3.28027C17.4543 5.08863 15.6996 6.96901 13.9408 8.84473L16.4662 11.5645C19.0978 14.489 17.7972 19.4068 14.0052 20.5312C9.04841 22.0009 5.19757 16.39 8.01012 12.1826C8.94338 11.009 10.0195 9.95543 11.0257 8.84473C10.3005 8.06866 9.58403 7.28223 8.85289 6.51172C7.91225 5.52056 6.85407 4.31104 5.8607 3.40723C4.57169 2.23491 2.55915 3.11863 2.40367 4.81445C2.25693 6.4169 2.4387 8.15808 2.28649 9.76758L2.21227 13.1729C2.21227 14.5266 2.12514 15.724 2.14098 16.9863C2.14909 17.629 2.66055 18.2495 3.27574 18.4004C3.97293 18.5714 4.76922 18.1871 5.27477 18.874C5.74079 19.5079 5.36433 20.5068 4.59313 20.5947C1.93567 20.8975 -0.0302524 19.3418 0.000352447 16.6152C0.0361215 13.4627 0.145686 10.2957 0.224962 7.14355C0.254826 5.95749 0.114474 4.59964 0.516954 3.47754C1.07558 1.92307 2.58747 0.766039 4.2357 0.657227C6.37613 0.516436 7.33739 1.76322 8.66832 3.14355L12.4838 7.19727C14.0866 5.514 15.6449 3.782 17.2972 2.14648ZM9.86852 13.3076C8.46217 15.1577 9.4616 17.993 11.7338 18.498C14.7806 19.175 16.868 15.5996 14.9916 13.1924L12.4838 10.4551L9.86852 13.3076ZM12.5892 0C13.2844 7.46869e-05 13.848 0.563587 13.848 1.25879C13.8478 1.95384 13.2843 2.5175 12.5892 2.51758C11.8941 2.51758 11.3306 1.95388 11.3304 1.25879C11.3304 0.563541 11.894 0 12.5892 0Z" fill="#3F5573"/>
          <path d="M45.8105 11.9416C45.7181 10.9864 44.9015 10.4318 43.6998 10.4318C42.4365 10.4318 41.6662 11.048 41.6662 11.88C41.6662 12.8198 42.6522 13.2049 43.5766 13.4206L44.6242 13.6979C46.2881 14.0831 47.8904 14.9613 47.8904 16.9025C47.8904 18.8591 46.3497 20.1994 43.669 20.1994C41.0654 20.1994 39.4323 18.9515 39.3398 16.7484H41.3119C41.4043 17.9193 42.3903 18.4893 43.6536 18.4893C44.9786 18.4893 45.8875 17.8422 45.8875 16.887C45.8875 16.0089 45.071 15.6391 43.8693 15.331L42.606 15.0075C40.7726 14.5299 39.6326 13.6055 39.6326 12.0032C39.6326 10.0312 41.3889 8.72168 43.7307 8.72168C46.1032 8.72168 47.7055 10.062 47.7363 11.9416H45.8105Z" fill="#3F5573"/>
          <path d="M34.8688 8.87598H36.8871V16.1632C36.8871 18.5512 35.0691 20.1997 32.3576 20.1997C29.6307 20.1997 27.8281 18.5512 27.8281 16.1632V8.87598H29.831V15.9937C29.831 17.3957 30.817 18.4125 32.3576 18.4125C33.8982 18.4125 34.8688 17.3957 34.8688 15.9937V8.87598Z" fill="#3F5573"/>
          <path d="M57.999 20.1484H50.5059V18.4521H57.999V20.1484ZM57.999 15.415H50.5059V13.7197H57.999V15.415ZM57.999 10.6826H50.5059V8.98633H57.999V10.6826Z" fill="#3F5573"/>
        </svg>
      </header>

      <div class="auth__body">

        <div class="auth__intro">
          <h1 class="auth__title">새로운 하루,<br>MUSE와 시작해요✨</h1>
          <p class="auth__subtitle">회원가입하고 나만의 하루를 큐레이션해보세요.</p>
        </div>

        <form class="auth__form" id="form-signup" novalidate>
          <div class="input-group">
            <label class="input-group__label" for="signup-name">이름</label>
            <input
              class="input-group__field"
              id="signup-name"
              type="text"
              placeholder="김뮤즈"
              autocomplete="name"
            />
          </div>
          <div class="input-group">
            <label class="input-group__label" for="signup-email">이메일</label>
            <input
              class="input-group__field"
              id="signup-email"
              type="email"
              placeholder="muse@example.com"
              autocomplete="email"
            />
          </div>
          <div class="input-group">
            <label class="input-group__label" for="signup-password">비밀번호</label>
            <input
              class="input-group__field"
              id="signup-password"
              type="password"
              placeholder="••••••••"
              autocomplete="new-password"
            />
          </div>
          <button class="btn btn--primary btn--full" type="submit">회원가입</button>
        </form>

        <div class="auth__divider"><span>또는</span></div>

        <div class="auth__social-row">
          <button
            class="btn btn--social"
            type="button"
            data-action="social-google"
            aria-label="구글로 회원가입"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            구글로 계속하기
          </button>
          <button
            class="btn btn--kakao"
            type="button"
            data-action="social-kakao"
            aria-label="카카오로 회원가입"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M12 3C6.48 3 2 6.58 2 11c0 2.79 1.71 5.24 4.27 6.77-.19.71-.69 2.58-.8 2.98-.12.5.18.49.38.36.16-.1 2.04-1.38 2.87-1.94.73.11 1.49.17 2.28.17 5.52 0 10-3.58 10-8C22 6.58 17.52 3 12 3z" fill="#3A1D1D"/>
            </svg>
            카카오로 계속하기
          </button>
        </div>

        <p class="auth__link">
          이미 계정이 있으신가요?
          <button class="btn btn--text" type="button" data-action="go-login">로그인</button>
        </p>

      </div>

    </section>
  `;
}

export function init(_params = {}) {
  const page = document.querySelector('[data-page="signup"]');
  if (!page) return;

  page.querySelector('#form-signup').addEventListener('submit', (e) => {
    e.preventDefault();
    router.navigate('home');
  });

  page.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    switch (btn.dataset.action) {
      case 'social-google':
      case 'social-kakao':
        showToast('준비중입니다.');
        break;
      case 'go-login':
        router.navigate('login');
        break;
    }
  });
}
