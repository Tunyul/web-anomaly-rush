<script setup>
import { computed, ref } from 'vue';

const props = defineProps({
  deck: {
    type: Object,
    required: true,
  },
  language: {
    type: String,
    default: 'id',
  },
});

const localize = (value) => {
  if (value == null) {
    return '';
  }

  if (typeof value === 'string') {
    return value;
  }

  return value[props.language] || value.id || value.en || '';
};

const tabs = computed(() => props.deck.tabs || []);
const activeTabId = ref(tabs.value[0]?.id || 'store');
const deckLabels = {
  currentLane: { id: 'Jalur aktif', en: 'Active lane' },
  lanePicker: { id: 'Pilih jalur', en: 'Choose a lane' },
  lanePickerBody: {
    id: 'Pilih salah satu jalur untuk memindahkan ringkasan utama tanpa memutus CTA.',
    en: 'Pick one lane to switch the main summary without breaking the CTA.',
  },
  highlights: { id: 'Sorotan jalur', en: 'Lane highlights' },
};

const activeTab = computed(
  () => tabs.value.find((entry) => entry.id === activeTabId.value) || tabs.value[0] || {},
);

const activeTabIndex = computed(() => {
  const index = tabs.value.findIndex((entry) => entry.id === activeTabId.value);
  return index >= 0 ? index : 0;
});

const formatTabIndex = (index) => String(index + 1).padStart(2, '0');
</script>

<template>
  <section
    class="pcd-shell pcd-theme relative overflow-hidden rounded-[30px] border-2 p-5 text-slate-100 shadow-[0_24px_72px_rgba(2,8,20,0.34)] sm:p-7 xl:p-8"
    :data-active-tab="activeTab.id || 'store'"
    data-command-deck
  >
    <div class="pcd-noise" aria-hidden="true"></div>
    <div class="pcd-glow pcd-glow--top" aria-hidden="true"></div>
    <div class="pcd-glow pcd-glow--side" aria-hidden="true"></div>

    <div class="pcd-layout relative z-[1] grid gap-6 xl:grid-cols-[minmax(0,1.32fr)_minmax(300px,0.68fr)]">
      <div class="pcd-main">
        <header class="pcd-header">
          <div class="pcd-heading space-y-4">
            <span class="pcd-kicker inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5">
              {{ localize(deck.kicker) }}
            </span>
            <h2 class="pcd-title max-w-3xl font-black leading-tight tracking-tight text-white">
              {{ localize(deck.title) }}
            </h2>
            <p class="pcd-intro max-w-2xl text-slate-300">
              {{ localize(deck.body) }}
            </p>
          </div>

          <div class="pcd-header-note rounded-[22px] px-4 py-4">
            <span class="pcd-side-label">{{ localize(deckLabels.currentLane) }}</span>
            <strong class="pcd-header-note-value text-white">
              {{ formatTabIndex(activeTabIndex) }} / {{ localize(activeTab.label) }}
            </strong>
            <p class="pcd-header-note-copy">
              {{ localize(activeTab.eyebrow) }}
            </p>
          </div>
        </header>

        <article class="pcd-panel rounded-[28px] p-4 sm:p-5 xl:p-6" data-deck-panel>
          <div class="pcd-panel-shell">
            <div class="pcd-story-card rounded-[22px] p-5 sm:p-6">
              <div class="pcd-panel-meta">
                <span class="pcd-panel-kicker">
                  {{ localize(activeTab.eyebrow) }}
                </span>
                <span class="pcd-panel-badge">
                  {{ localize(activeTab.label) }}
                </span>
              </div>

              <h3 class="pcd-panel-title text-white">
                {{ localize(activeTab.title) }}
              </h3>
              <p class="pcd-panel-body max-w-2xl text-slate-300">
                {{ localize(activeTab.body) }}
              </p>

              <div class="pcd-panel-actions">
                <a :href="activeTab.cta?.href || '/'" class="pcd-cta">
                  <span>{{ localize(activeTab.cta?.label) }}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div class="pcd-metric-grid">
              <div
                v-for="metric in activeTab.metrics || []"
                :key="localize(metric.label)"
                class="pcd-metric rounded-[18px] px-4 py-4"
              >
                <span class="pcd-metric-label">
                  {{ localize(metric.label) }}
                </span>
                <strong class="pcd-metric-value text-white">
                  {{ localize(metric.value) }}
                </strong>
              </div>
            </div>
          </div>

          <div class="pcd-outline rounded-[22px] p-4 sm:p-5">
            <div class="pcd-outline-head">
              <span class="pcd-side-label">{{ localize(deckLabels.highlights) }}</span>
              <strong class="pcd-outline-title text-white">
                {{ localize(activeTab.label) }}
              </strong>
            </div>

            <ul class="pcd-bullet-list grid gap-2.5 text-sm leading-6 text-slate-200 md:grid-cols-2">
              <li
                v-for="(bullet, bulletIndex) in activeTab.bullets || []"
                :key="localize(bullet)"
                class="pcd-bullet rounded-[18px] px-4 py-3.5"
              >
                <span class="pcd-bullet-index">{{ formatTabIndex(bulletIndex) }}</span>
                <span>{{ localize(bullet) }}</span>
              </li>
            </ul>
          </div>
        </article>
      </div>

      <aside class="pcd-side space-y-3.5">
        <article class="pcd-release rounded-[24px] p-5">
          <span class="pcd-side-label">
            {{ localize(deck.versionLabel) }}
          </span>
          <strong class="pcd-release-value block text-white">
            {{ deck.version || '1.6.0-beta.5' }}
          </strong>
          <p class="pcd-release-date text-sm leading-6 text-slate-200">
            {{ deck.date || '2026.04.04' }}
          </p>

          <div class="pcd-release-lane rounded-[18px] px-4 py-3">
            <span class="pcd-side-label">{{ localize(deckLabels.currentLane) }}</span>
            <strong class="pcd-release-lane-value text-white">
              {{ formatTabIndex(activeTabIndex) }} · {{ localize(activeTab.label) }}
            </strong>
          </div>
        </article>

        <article class="pcd-nav rounded-[24px] p-5">
          <span class="pcd-side-label">{{ localize(deckLabels.lanePicker) }}</span>
          <p class="pcd-nav-copy text-sm leading-6 text-slate-200">
            {{ localize(deckLabels.lanePickerBody) }}
          </p>

          <div class="pcd-lane-stack mt-4 grid gap-2.5" role="tablist" :aria-label="localize(deckLabels.lanePicker)">
            <button
              v-for="(tab, index) in tabs"
              :key="`lane-${tab.id}`"
              :data-deck-tab="tab.id"
              class="pcd-lane-item rounded-[18px] px-3.5 py-3"
              :class="{ 'is-current': activeTabId === tab.id }"
              type="button"
              :aria-pressed="activeTabId === tab.id"
              @click="activeTabId = tab.id"
            >
              <span class="pcd-lane-index">{{ formatTabIndex(index) }}</span>
              <div class="pcd-lane-copy">
                <span class="pcd-lane-eyebrow">{{ localize(tab.eyebrow) }}</span>
                <strong class="pcd-lane-label">{{ localize(tab.label) }}</strong>
              </div>
              <span class="pcd-lane-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </article>

        <article class="pcd-checks rounded-[24px] p-5">
          <span class="pcd-side-label">
            {{ localize(deck.checksLabel) }}
          </span>
          <ul class="mt-3.5 space-y-2.5 text-sm leading-6 text-slate-200">
            <li
              v-for="check in deck.checks || []"
              :key="localize(check)"
              class="pcd-check-item flex items-start gap-3"
            >
              <span class="pcd-check-dot mt-2 inline-flex h-2.5 w-2.5 rounded-full"></span>
              <span>{{ localize(check) }}</span>
            </li>
          </ul>
        </article>
      </aside>
    </div>
  </section>
</template>
