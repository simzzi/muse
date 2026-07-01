/* components/toast.js */

const TOAST_DURATION = 2000;

export function showToast(message, duration = TOAST_DURATION) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  requestAnimationFrame(() => {
    toast.classList.add('toast--visible');
  });

  setTimeout(() => {
    toast.classList.remove('toast--visible');
    toast.addEventListener(
      'transitionend',
      () => { toast.hidden = true; },
      { once: true }
    );
  }, duration);
}
