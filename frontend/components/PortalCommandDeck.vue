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

const activeTab = computed(
  () => tabs.value.find((entry) => entry.id === activeTabId.value) || tabs.value[0] || {},
);
</script>

<template>
  <section
    class="pcd-shell relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/80 p-6 text-slate-100 shadow-[0_30px_100px_rgba(5,10,25,0.45)] backdrop-blur-xl sm:p-8 xl:p-10"
    data-command-deck
  >
    <div class="pcd-noise" aria-hidden="true"></div>
    <div class="relative z-[1] grid gap-8 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
      <div class="space-y-6">
        <div class="space-y-4">
          <span
            class="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-100"
          >
            {{ localize(deck.kicker) }}
          </span>
          <div class="space-y-3">
            <h2
              class="pcd-title max-w-3xl text-3xl font-black tracking-tight text-white sm:text-4xl"
            >
              {{ localize(deck.title) }}
            </h2>
            <p class="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              {{ localize(deck.body) }}
            </p>
          </div>
        </div>

        <div class="grid gap-3 sm:grid-cols-3">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            :data-deck-tab="tab.id"
            class="pcd-tab group rounded-[22px] border border-white/10 px-4 py-4 text-left transition duration-200"
            :class="
              activeTabId === tab.id
                ? 'is-active bg-white text-slate-950 shadow-[0_16px_40px_rgba(255,255,255,0.18)]'
                : 'bg-white/5 text-slate-100 hover:bg-white/10'
            "
            type="button"
            @click="activeTabId = tab.id"
          >
            <span class="block text-[11px] font-semibold uppercase tracking-[0.28em] opacity-70">
              {{ localize(tab.eyebrow) }}
            </span>
            <strong class="mt-2 block text-lg font-bold">
              {{ localize(tab.label) }}
            </strong>
          </button>
        </div>

        <article
          class="pcd-panel rounded-[28px] border border-white/10 bg-white/[0.04] p-5 sm:p-6"
          data-deck-panel
        >
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="space-y-3">
              <span class="text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-100/75">
                {{ localize(activeTab.eyebrow) }}
              </span>
              <h3 class="text-2xl font-black tracking-tight text-white">
                {{ localize(activeTab.title) }}
              </h3>
              <p class="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                {{ localize(activeTab.body) }}
              </p>
            </div>

            <a
              :href="activeTab.cta?.href || '/'"
              class="pcd-cta inline-flex items-center gap-3 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-50 transition hover:border-cyan-200/60 hover:bg-cyan-300/20"
            >
              <span>{{ localize(activeTab.cta?.label) }}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div class="mt-6 grid gap-3 md:grid-cols-3">
            <div
              v-for="metric in activeTab.metrics || []"
              :key="localize(metric.label)"
              class="pcd-metric rounded-[22px] border border-white/10 bg-slate-950/60 px-4 py-4"
            >
              <span
                class="block text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400"
              >
                {{ localize(metric.label) }}
              </span>
              <strong class="mt-3 block text-lg font-bold text-white">
                {{ localize(metric.value) }}
              </strong>
            </div>
          </div>

          <ul class="mt-6 grid gap-3 text-sm leading-7 text-slate-200">
            <li
              v-for="bullet in activeTab.bullets || []"
              :key="localize(bullet)"
              class="pcd-bullet flex items-start gap-3 rounded-[18px] border border-white/10 bg-white/[0.03] px-4 py-3"
            >
              <span class="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" aria-hidden="true"></span>
              <span>{{ localize(bullet) }}</span>
            </li>
          </ul>
        </article>
      </div>

      <aside class="space-y-4">
        <div
          class="rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(103,232,249,0.18),rgba(15,23,42,0.88))] p-6"
        >
          <span
            class="block text-[11px] font-semibold uppercase tracking-[0.28em] text-cyan-100/80"
          >
            {{ localize(deck.versionLabel) }}
          </span>
          <strong class="mt-3 block text-3xl font-black tracking-tight text-white">
            {{ deck.version || '1.6.0-beta.1' }}
          </strong>
          <p class="mt-2 text-sm leading-7 text-slate-200">
            {{ deck.date || '2026.04.04' }}
          </p>
        </div>

        <div class="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
          <span
            class="block text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-300/80"
          >
            {{ localize(deck.checksLabel) }}
          </span>
          <ul class="mt-4 space-y-3 text-sm leading-7 text-slate-200">
            <li
              v-for="check in deck.checks || []"
              :key="localize(check)"
              class="flex items-start gap-3"
            >
              <span
                class="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300"
                aria-hidden="true"
              ></span>
              <span>{{ localize(check) }}</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>
