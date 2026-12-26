export function cacheTheme(enabled) {
  try {
    localStorage.setItem('midori.christmasTheme', String(enabled));
  } catch {
    // Private browsing may block storage. Live changes still apply.
  }
}

export function applyTheme(enabled) {
  const root = document.documentElement;
  root.classList.toggle('christmas', enabled);
  root.classList.remove('theme-pending');
  cacheTheme(enabled);
}

export function themeUnavailable(error) {
  document.documentElement.classList.remove('theme-pending');
  console.warn('Could not load store settings:', error);
}
