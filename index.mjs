function isStandalone() {
  if (typeof navigator === 'undefined' || typeof window === 'undefined') {
    return false;
  }

  return navigator.standalone || (window.matchMedia('(display-mode: standalone)').matches);
}

export const isStandalone = isStandalone();
export default isStandalone();
