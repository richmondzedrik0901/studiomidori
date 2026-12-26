export function displayClosure(closed) {
  document.documentElement.classList.toggle('store-closed', closed);
  try {
    localStorage.setItem('midori.storeClosed', String(closed));
  } catch {
    // The live setting still applies if local storage is unavailable.
  }
}
