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

const readPersistedLanguage = () => {
  try {
    return (
      new URLSearchParams(window.location.search).get('lng') ||
      window.localStorage.getItem('i18nextLng') ||
      window.localStorage.getItem('i18next') ||
      readCookieValue('i18next') ||
      document.documentElement.lang ||
      navigator.language ||
      'en'
    );
  } catch {
    return document.documentElement.lang || navigator.language || 'en';
  }
};

const bootstrapTranslations = {
  'nav.home': { id: 'Home', en: 'Home' },
  'nav.updates': { id: 'Update', en: 'Updates' },
  'nav.topup': { id: 'Top Up', en: 'Top Up' },
  'nav.help': { id: 'Help', en: 'Help' },
  'nav.login': { id: 'Masuk', en: 'Login' },
  'nav.dashboard': { id: 'Dashboard', en: 'Dashboard' },
};

const pendingLanguageRevealClass = 'i18n-pending';
let translationRevealTimer = null;

const clearTranslationRevealTimer = () => {
  if (translationRevealTimer) {
    window.clearTimeout(translationRevealTimer);
    translationRevealTimer = null;
  }
};

const finalizeTranslationBoot = () => {
  clearTranslationRevealTimer();
  document.documentElement.classList.remove(pendingLanguageRevealClass);
};

const shouldSkipTranslation = (element) =>
  element?.hasAttribute('data-i18n-runtime') || element?.closest?.('[data-i18n-runtime]');

window.resolvePreferredLanguage = function () {
  return normalizeLanguageCode(window.__preferredLanguage || readPersistedLanguage());
};

window.getBootstrapTranslation = function (key, fallback) {
  const language = window.resolvePreferredLanguage();
  const entry = bootstrapTranslations[key];

  if (entry) {
    return entry[language] || entry.en;
  }

  if (fallback && typeof fallback === 'object') {
    return fallback[language] || fallback.en || fallback.id || '';
  }

  return fallback || '';
};

window.__preferredLanguage = window.resolvePreferredLanguage();
document.documentElement.lang = window.__preferredLanguage;

if (window.__preferredLanguage !== 'id') {
  document.documentElement.classList.add(pendingLanguageRevealClass);
  // Aggressive fallback: remove pending class after 1 second max
  translationRevealTimer = window.setTimeout(() => {
    console.warn('[i18n] Fallback timeout reached, removing i18n-pending class');
    finalizeTranslationBoot();
  }, 1000);
}

window.formatCurrency = function (value, currency = 'IDR') {
  const locale = currency === 'IDR' ? 'id-ID' : 'en-US';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'IDR' ? 0 : 2,
  }).format(Number(value || 0));
};

window.formatNumber = function (value) {
  const locale = document.documentElement.lang === 'en' ? 'en-US' : 'id-ID';
  return Number(value || 0).toLocaleString(locale);
};

window.t = function (key, fallback, options = {}) {
  if (typeof i18next !== 'undefined') {
    const translated = i18next.t(key, {
      ...options,
      defaultValue: fallback,
    });
    if (translated && translated !== key) {
      return translated;
    }
  }

  return fallback;
};

const resolveLanguageBadge = (language) => {
  return String(language || '').split('-')[0] === 'en' ? 'EN' : 'ID';
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize UI Elements
  const langBtn = document.querySelector('.lang-btn');
  const langDropdown = document.querySelector('.lang-dropdown');
  const currentLangText = document.getElementById('currentLangText');
  const currentLangFlag = document.getElementById('currentLangFlag');
  const langOptions = document.querySelectorAll('.lang-option');

  if (langBtn) {
    langBtn.setAttribute('aria-haspopup', 'listbox');
    langBtn.setAttribute('aria-expanded', 'false');
  }

  const setLanguageUiState = (lng) => {
    const shortLng = normalizeLanguageCode(lng);
    window.__preferredLanguage = shortLng;
    document.documentElement.lang = shortLng;

    if (currentLangText) currentLangText.textContent = shortLng.toUpperCase();
    if (currentLangFlag) {
      currentLangFlag.textContent = resolveLanguageBadge(shortLng);
      currentLangFlag.setAttribute(
        'aria-label',
        shortLng === 'en' ? 'English' : 'Bahasa Indonesia',
      );
    }

    langOptions.forEach((opt) => {
      const optLang = normalizeLanguageCode(opt.getAttribute('data-lang'));
      const isSelected = optLang === shortLng;

      if (isSelected) {
        opt.style.backgroundColor = 'rgba(255, 204, 0, 0.2)';
        opt.style.color = '#FFCC00';
        opt.setAttribute('aria-selected', 'true');
      } else {
        opt.style.backgroundColor = '';
        opt.style.color = '';
        opt.setAttribute('aria-selected', 'false');
      }
    });
  };

  setLanguageUiState(window.resolvePreferredLanguage());

  // 2. Initialize i18next
  if (typeof i18next !== 'undefined') {
    console.log('[i18n] Starting i18next initialization...');
    i18next
      .use(i18nextHttpBackend)
      .use(i18nextBrowserLanguageDetector)
      .init(
        {
          fallbackLng: 'en',
          supportedLngs: ['id', 'en'],
          nonExplicitSupportedLngs: true,
          load: 'languageOnly',
          debug: false,
          backend: {
            loadPath: 'locales/{{lng}}/translation.json',
          },
          detection: {
            order: ['querystring', 'cookie', 'localStorage', 'navigator'],
            lookupQuerystring: 'lng',
            lookupCookie: 'i18next',
            convertDetectedLanguage: (lng) => String(lng || 'en').split('-')[0],
            caches: ['localStorage', 'cookie'],
          },
        },
        function (err, _t) {
          if (err) {
            console.error('[i18n] i18next init error:', err);
            finalizeTranslationBoot();
            return;
          }
          console.log('[i18n] i18next initialized successfully, language:', i18next.language);
          updateContent();
          updateActiveLanguage(i18next.language);
          document.dispatchEvent(
            new CustomEvent('app:language-changed', {
              detail: { language: i18next.language.split('-')[0] },
            }),
          );
          finalizeTranslationBoot();
        },
      );

    // 3. Handle Language Change
    function changeLanguage(lng) {
      i18next.changeLanguage(lng, (err, _t) => {
        if (err) {
          console.error('Error changing language:', err);
          finalizeTranslationBoot();
          return;
        }
        updateContent();
        updateActiveLanguage(lng);
        document.dispatchEvent(
          new CustomEvent('app:language-changed', { detail: { language: lng } }),
        );

        // Update URL without reload (optional)
        const url = new URL(window.location);
        url.searchParams.set('lng', lng);
        window.history.pushState({}, '', url);
        finalizeTranslationBoot();
      });
    }

    // 4. Update Content
    window.updateTranslations = function () {
      document.querySelectorAll('[data-i18n]').forEach((element) => {
        if (shouldSkipTranslation(element)) {
          return;
        }

        const key = element.getAttribute('data-i18n');
        const translation = i18next.t(key);
        if (translation !== key) {
          element.textContent = translation;
        }
      });

      document.querySelectorAll('[data-i18n-content]').forEach((element) => {
        if (shouldSkipTranslation(element)) {
          return;
        }

        const key = element.getAttribute('data-i18n-content');
        const translation = i18next.t(key);
        if (translation !== key) {
          element.setAttribute('content', translation);
        }
      });

      document.querySelectorAll('[data-i18n-title]').forEach((element) => {
        if (shouldSkipTranslation(element)) {
          return;
        }

        const key = element.getAttribute('data-i18n-title');
        const translation = i18next.t(key);
        if (translation !== key) {
          element.setAttribute('title', translation);
        }
      });

      document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
        if (shouldSkipTranslation(element)) {
          return;
        }

        const key = element.getAttribute('data-i18n-aria-label');
        const translation = i18next.t(key);
        if (translation !== key) {
          element.setAttribute('aria-label', translation);
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
        if (shouldSkipTranslation(element)) {
          return;
        }

        const key = element.getAttribute('data-i18n-placeholder');
        const translation = i18next.t(key);
        if (translation !== key) {
          element.setAttribute('placeholder', translation);
        }
      });
    };

    function updateContent() {
      window.updateTranslations();
    }

    // 5. Update UI State
    function updateActiveLanguage(lng) {
      setLanguageUiState(lng);
    }

    // 6. Bind Click Events
    langOptions.forEach((opt) => {
      opt.addEventListener('click', (_e) => {
        const lng = opt.getAttribute('data-lang');
        changeLanguage(lng);
        if (langDropdown) langDropdown.classList.remove('show');
      });

      opt.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          opt.click();
        }
      });
    });
  }

  // 7. Toggle Dropdown
  if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isShowing = langDropdown.classList.toggle('show');
      langBtn.setAttribute('aria-expanded', String(isShowing));
    });

    document.addEventListener('click', (e) => {
      if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
        langDropdown.classList.remove('show');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (typeof i18next === 'undefined') {
    finalizeTranslationBoot();
  }
});
