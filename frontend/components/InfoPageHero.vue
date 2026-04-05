<script setup>
defineProps({
  hero: {
    type: Object,
    required: true,
  },
  language: {
    type: String,
    default: 'id',
  },
});

const buildDataAttr = (name) => (name ? { [name]: '' } : {});

const localize = (value, language) => {
  if (value == null) {
    return '';
  }

  if (typeof value === 'string') {
    return value;
  }

  return value[language] || value.id || value.en || '';
};
</script>

<template>
  <header
    class="page-header info-hero ips-hero relative isolate overflow-hidden shadow-[0_28px_80px_rgba(1,8,18,0.32)]"
  >
    <div class="ips-hero-glow" aria-hidden="true"></div>

    <div class="info-hero-main relative z-[1]">
      <div class="info-hero-summary">
        <p class="page-kicker">{{ localize(hero.kicker, language) }}</p>
        <h1 class="page-title">{{ localize(hero.title, language) }}</h1>
        <p class="info-hero-copy">{{ localize(hero.copy, language) }}</p>

        <div class="info-pill-row" :aria-label="localize(hero.title, language)">
          <span
            v-for="pill in hero.pills || []"
            :key="`${pill.icon}-${localize(pill.label, language)}`"
            class="info-pill ips-pill"
          >
            <i v-if="pill.icon" :class="pill.icon"></i>
            {{ localize(pill.label, language) }}
          </span>
        </div>
      </div>
    </div>

    <aside class="panel-dark info-hero-status ips-status relative z-[1] overflow-hidden">
      <span class="section-label">{{ localize(hero.status.label, language) }}</span>
      <component :is="hero.status.summaryTag || 'strong'" v-bind="buildDataAttr(hero.status.summaryAttr)">
        {{ localize(hero.status.summary, language) }}
      </component>
      <p>{{ localize(hero.status.copy, language) }}</p>

      <div class="info-status-grid">
        <div
          v-for="item in hero.status.items || []"
          :key="`${item.attr || item.label}-${localize(item.label, language)}`"
          class="info-status-item"
        >
          <span>{{ localize(item.label, language) }}</span>
          <component :is="item.tag || 'strong'" v-bind="buildDataAttr(item.attr)">
            {{ localize(item.value, language) }}
          </component>
        </div>
      </div>
    </aside>
  </header>
</template>
