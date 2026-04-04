import { createApp, h, ref } from 'vue';
import PortalCommandDeck from './components/PortalCommandDeck.vue';
import './styles/portal-ui.css';
import './styles/portal-ui.scss';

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

const mountPortalUpgrade = () => {
  const root = document.querySelector('[data-vue-portal-upgrade]');
  const deck = window.landingData?.commandDeck;

  if (!root || !deck) {
    return;
  }

  const language = ref(getInitialLanguage());

  document.addEventListener('app:language-changed', (event) => {
    language.value = normalizeLanguage(event.detail?.language || getInitialLanguage());
  });

  createApp({
    setup() {
      return () =>
        h(PortalCommandDeck, {
          deck,
          language: language.value,
        });
    },
  }).mount(root);
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountPortalUpgrade, { once: true });
} else {
  mountPortalUpgrade();
}
