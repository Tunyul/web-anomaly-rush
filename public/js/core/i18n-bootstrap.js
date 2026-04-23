(function () {
  // Language feature DISABLED - Forced to Indonesian (id)
  const BOOTSTRAP_FORCE_LANG = 'id';

  const normalizeLanguageCode = (value) => BOOTSTRAP_FORCE_LANG;

  const readCookieValue = (key) => '';

  const resolvePreferredLanguage = () => BOOTSTRAP_FORCE_LANG;

  const preferredLanguage = BOOTSTRAP_FORCE_LANG;
  window.__preferredLanguage = BOOTSTRAP_FORCE_LANG;
  document.documentElement.lang = BOOTSTRAP_FORCE_LANG;

  // i18n-pending class DISABLED - no longer needed
  if (false) {
    document.documentElement.classList.add('i18n-pending');
  }
})();
