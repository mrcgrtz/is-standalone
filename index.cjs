function isStandalone() {
  if (typeof navigator === 'undefined' || typeof window === 'undefined') {
    return false;
  }

  return navigator.standalone || (window.matchMedia('(display-mode: standalone)').matches);
}

module.exports = isStandalone();
