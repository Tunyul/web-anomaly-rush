import { createApp, h, ref } from 'vue';
import AdminPageShell from './components/AdminPageShell.vue';
import pageShells from './data/page-shells.js';
import './styles/portal-ui.css';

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
  if (languageSyncBound) return;

  document.addEventListener('app:language-changed', (event) => {
    activeLanguage.value = normalizeLanguage(
      event.detail?.language || window.i18next?.language || getInitialLanguage(),
    );
  });

  languageSyncBound = true;
};

const mountAdminShell = () => {
  const root = document.querySelector('[data-vue-admin-shell]');

  if (!root) {
    console.warn('[admin-shell] Mount point [data-vue-admin-shell] not found');
    return;
  }

  const shellConfig = pageShells.admin || {};
  const currentUserId = window.__adminCurrentUserId || null;

  // Preserve loading placeholder until Vue mounts
  const placeholder = root.querySelector('.admin-loading-placeholder');

  const app = createApp({
    setup() {
      return () =>
        h(AdminPageShell, {
          shell: {
            title: shellConfig.title || { id: 'Panel Admin', en: 'Admin Panel' },
            subtitle: shellConfig.subtitle || {
              id: 'Monitor user, order, wallet, dan audit log.',
              en: 'Monitor users, orders, wallets, and audit logs.',
            },
            identity: shellConfig.identity || { id: 'Admin', en: 'Admin' },
            mockLabel: shellConfig.mockLabel || { id: 'Mode Mock', en: 'Mock Mode' },
            currentUserId,
          },
          language: activeLanguage.value,
        });
    },
  });

  app.config.globalProperties.$portalLanguage = activeLanguage.value;

  app.mount(root);

  // Remove placeholder after Vue takes over
  if (placeholder) {
    placeholder.remove();
  }

  console.log('[admin-shell] Mounted successfully', root);
};

ensureLanguageSync();

if (document.readyState === 'loading') {
  document.addEventListener(
    'DOMContentLoaded',
    () => {
      console.log('[admin-shell] DOMContentLoaded, mounting...');
      mountAdminShell();
    },
    { once: true },
  );
} else {
  console.log('[admin-shell] DOM already ready, mounting immediately...');
  mountAdminShell();
}
