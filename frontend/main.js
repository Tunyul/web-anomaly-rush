import { createApp, h, ref } from 'vue';
import InfoPageHero from './components/InfoPageHero.vue';
import InfoPageSidebar from './components/InfoPageSidebar.vue';
import PortalCommandDeck from './components/PortalCommandDeck.vue';
import PortalPageShell from './components/PortalPageShell.vue';
import AdminPageShell from './components/AdminPageShell.vue';
import infoPageShells from './data/info-page-shells.js';
import pageShells from './data/page-shells.js';
import * as heroAnimations from './animations/landing.js';
import './styles/portal-ui.css';

// Expose hero animation functions to window for static HTML pages
// This reference prevents Vite from tree-shaking the module
window.initHeroParallax = heroAnimations.initParallax;
window.initHeroMcAnimation = heroAnimations.initMcAnimation;

const normalizeLanguage = (value) =>
  String(value || '')
    .trim()
    .toLowerCase()
    .split('-')[0] === 'id'
    ? 'id'
    : 'en';

const getInitialLanguage = () =>
  normalizeLanguage(
    window.i18next?.language || window.__preferredLanguage || document.documentElement.lang || 'id',
  );

const activeLanguage = ref(getInitialLanguage());
let languageSyncBound = false;

const ensureLanguageSync = () => {
  if (languageSyncBound) {
    return;
  }

  document.addEventListener('app:language-changed', (event) => {
    activeLanguage.value = normalizeLanguage(
      event.detail?.language || window.i18next?.language || getInitialLanguage(),
    );
  });

  languageSyncBound = true;
};

const mountPortalUpgrade = () => {
  const root = document.querySelector('[data-vue-portal-upgrade]');
  const deck = window.landingData?.commandDeck;

  if (!root || !deck) {
    return;
  }

  createApp({
    setup() {
      return () =>
        h(PortalCommandDeck, {
          deck,
          language: activeLanguage.value,
        });
    },
  }).mount(root);
};

const mountInfoPageUpgrade = () => {
  const pageKey = document.body?.dataset?.infoPage || '';
  const config = infoPageShells[pageKey];

  if (!config) {
    return;
  }

  const heroRoot = document.querySelector('[data-vue-info-hero]');
  const sidebarRoot = document.querySelector('[data-vue-info-sidebar]');

  if (heroRoot) {
    createApp({
      setup() {
        return () =>
          h(InfoPageHero, {
            hero: config.hero,
            language: activeLanguage.value,
          });
      },
    }).mount(heroRoot);
  }

  if (sidebarRoot) {
    createApp({
      setup() {
        return () =>
          h(InfoPageSidebar, {
            sections: config.sidebar,
            language: activeLanguage.value,
          });
      },
    }).mount(sidebarRoot);
  }
};

const mountPageShells = () => {
  document.querySelectorAll('[data-vue-page-shell]').forEach((root) => {
    const key = root.getAttribute('data-vue-page-shell') || '';
    const config = pageShells[key];

    if (!config) {
      return;
    }

    createApp({
      setup() {
        return () =>
          h(PortalPageShell, {
            shell: config,
            language: activeLanguage.value,
          });
      },
    }).mount(root);
  });
};

const mountAdminUpgrade = () => {
  const root = document.querySelector('[data-vue-admin-shell]');

  if (!root) {
    return;
  }

  const shellConfig = pageShells.admin || {};
  const currentUserId = window.__adminCurrentUserId || null;

  createApp({
    setup() {
      return () =>
        h(AdminPageShell, {
          shell: {
            title:
              shellConfig.title || (activeLanguage.value === 'id' ? 'Panel Admin' : 'Admin Panel'),
            subtitle:
              shellConfig.subtitle ||
              (activeLanguage.value === 'id'
                ? 'Monitor user, order, wallet, dan audit log.'
                : 'Monitor users, orders, wallets, and audit logs.'),
            identity: shellConfig.identity || (activeLanguage.value === 'id' ? 'Admin' : 'Admin'),
            mockLabel:
              shellConfig.mockLabel || (activeLanguage.value === 'id' ? 'Mode Mock' : 'Mock Mode'),
            currentUserId,
          },
          language: activeLanguage.value,
        });
    },
  }).mount(root);
};

const mountUiUpgrades = () => {
  ensureLanguageSync();
  mountPortalUpgrade();
  mountInfoPageUpgrade();
  mountPageShells();
  mountAdminUpgrade();
  if (document.body.classList.contains('landing-page') && document.querySelector('.hero-shell')) {
    window.initHeroParallax();
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountUiUpgrades, { once: true });
} else {
  mountUiUpgrades();
}
