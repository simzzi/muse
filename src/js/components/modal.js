/* components/modal.js */

import { showToast } from './toast.js';

let _isOpen = false;
let _currentData = {};
let _controller = null;

/* ─── Public API ─── */

export function openShareModal(data = {}) {
  const overlay = document.getElementById('modal-share');
  if (!overlay || _isOpen) return;

  _currentData = data;
  _renderPreview(data);

  overlay.hidden = false;
  _isOpen = true;

  requestAnimationFrame(() => {
    const sheet = document.getElementById('bottom-sheet-share');
    if (sheet) sheet.classList.add('bottom-sheet--open');
  });

  _bindEvents();
}

export function closeShareModal() {
  if (!_isOpen) return;
  _isOpen = false;

  _unbindEvents();

  const sheet = document.getElementById('bottom-sheet-share');
  if (!sheet) return;

  sheet.classList.remove('bottom-sheet--open');
  sheet.addEventListener('transitionend', () => {
    const overlay = document.getElementById('modal-share');
    if (overlay) overlay.hidden = true;
  }, { once: true });
}

/* ─── Render Preview ─── */

function _renderPreview(data) {
  const preview = document.getElementById('share-preview');
  if (!preview) return;

  const title = data.title ?? data.name ?? 'MUSE Pick';
  const tags  = (data.tags ?? []).slice(0, 3).join(' ');

  preview.innerHTML = `
    <div class="share__preview-inner">
      <p class="share__preview-label">✦ 오늘의 MUSE Pick</p>
      <p class="share__preview-title">${title}</p>
      <p class="share__preview-tags">${tags}</p>
    </div>
  `;
}

/* ─── Events ─── */

function _bindEvents() {
  if (_controller) _controller.abort();
  _controller = new AbortController();
  const { signal } = _controller;

  const overlay  = document.getElementById('modal-share');
  const closeBtn = document.getElementById('btn-close-share');
  const linkBtn  = document.getElementById('share-link');
  const kakaoBtn = document.getElementById('share-kakao');
  const snsBtn   = document.getElementById('share-sns');

  overlay.addEventListener('click',  _onOverlayClick, { signal });
  closeBtn?.addEventListener('click', closeShareModal,  { signal });
  linkBtn?.addEventListener('click',  _copyLink,        { signal });
  kakaoBtn?.addEventListener('click', _kakaoShare,      { signal });
  snsBtn?.addEventListener('click',   _snsShare,        { signal });
}

function _unbindEvents() {
  if (_controller) {
    _controller.abort();
    _controller = null;
  }
}

/* ─── Overlay Click ─── */

function _onOverlayClick(e) {
  const sheet = document.getElementById('bottom-sheet-share');
  if (sheet && !sheet.contains(e.target)) {
    closeShareModal();
  }
}

/* ─── Kakao Share ─── */

function _kakaoShare() {
  showToast('카카오 공유는 Supabase/API 연동 단계에서 구현됩니다.');
}

/* ─── Web Share API / Fallback ─── */

async function _snsShare() {
  const url   = window.location.href;
  const title = _currentData?.title ?? _currentData?.name ?? 'MUSE Pick';
  const text  = '오늘의 MUSE 큐레이션을 확인해보세요.';

  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      closeShareModal();
      return;
    } catch (err) {
      if (err.name === 'AbortError') return; // 사용자가 취소 → 아무것도 하지 않음
      // 그 외 에러 → 링크 복사로 대체
    }
  }

  // Web Share API 미지원 또는 공유 실패 → 클립보드 복사로 대체
  await _copyToClipboard(url);
}

/* ─── Link Copy ─── */

async function _copyLink() {
  await _copyToClipboard(window.location.href);
}

async function _copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('링크가 복사되었습니다.');
  } catch {
    showToast('링크 복사에 실패했어요.');
  }
}
