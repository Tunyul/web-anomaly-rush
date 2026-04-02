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

window.t = function (key, fallback) {
  if (typeof i18next !== 'undefined') {
    const translated = i18next.t(key);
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

  // 2. Initialize i18next
  if (typeof i18next !== 'undefined') {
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
          if (err) return console.error('i18next init error:', err);
          updateContent();
          updateActiveLanguage(i18next.language);
          document.dispatchEvent(
            new CustomEvent('app:language-changed', {
              detail: { language: i18next.language.split('-')[0] },
            }),
          );
        },
      );

    // 3. Handle Language Change
    function changeLanguage(lng) {
      i18next.changeLanguage(lng, (err, _t) => {
        if (err) return console.error('Error changing language:', err);
        updateContent();
        updateActiveLanguage(lng);
        document.dispatchEvent(
          new CustomEvent('app:language-changed', { detail: { language: lng } }),
        );

        // Update URL without reload (optional)
        const url = new URL(window.location);
        url.searchParams.set('lng', lng);
        window.history.pushState({}, '', url);
      });
    }

    // 4. Update Content
    window.updateTranslations = function () {
      document.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.getAttribute('data-i18n');
        const translation = i18next.t(key);
        if (translation !== key) {
          element.textContent = translation;
        }
      });

      document.querySelectorAll('[data-i18n-content]').forEach((element) => {
        const key = element.getAttribute('data-i18n-content');
        const translation = i18next.t(key);
        if (translation !== key) {
          element.setAttribute('content', translation);
        }
      });

      document.querySelectorAll('[data-i18n-title]').forEach((element) => {
        const key = element.getAttribute('data-i18n-title');
        const translation = i18next.t(key);
        if (translation !== key) {
          element.setAttribute('title', translation);
        }
      });

      document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
        const key = element.getAttribute('data-i18n-aria-label');
        const translation = i18next.t(key);
        if (translation !== key) {
          element.setAttribute('aria-label', translation);
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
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
      // Clean up language code (e.g. en-US -> en)
      const shortLng = lng.split('-')[0];
      document.documentElement.lang = shortLng;
      if (currentLangText) currentLangText.textContent = shortLng.toUpperCase();
      if (currentLangFlag) {
        currentLangFlag.textContent = resolveLanguageBadge(shortLng);
        currentLangFlag.setAttribute(
          'aria-label',
          shortLng === 'en' ? 'English' : 'Bahasa Indonesia',
        );
      }

      // Highlight active option
      langOptions.forEach((opt) => {
        const optLang = opt.getAttribute('data-lang');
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
});
