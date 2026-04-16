(function () {
  const normalizeLanguageCode = (value) =>
    String(value || '')
      .trim()
      .toLowerCase()
      .split('-')[0] === 'id'
      ? 'id'
      : 'en';

  const readCookieValue = (key) => {
    const pattern = new RegExp(`(?:^|; )${key}=([^;]*)`);
    const match = document.cookie.match(pattern);
    return match ? decodeURIComponent(match[1]) : '';
  };

  const resolvePreferredLanguage = () => {
    try {
      return normalizeLanguageCode(
        new URLSearchParams(window.location.search).get('lng') ||
          window.localStorage.getItem('i18nextLng') ||
          window.localStorage.getItem('i18next') ||
          readCookieValue('i18next') ||
          document.documentElement.lang ||
          navigator.language ||
          'id',
      );
    } catch {
      return normalizeLanguageCode(document.documentElement.lang || navigator.language || 'id');
    }
  };

  const preferredLanguage = resolvePreferredLanguage();
  window.__preferredLanguage = preferredLanguage;
  document.documentElement.lang = preferredLanguage;

  if (preferredLanguage !== 'id') {
    document.documentElement.classList.add('i18n-pending');
  }
})();
