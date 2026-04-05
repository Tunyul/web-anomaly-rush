<script setup>
defineProps({
  sections: {
    type: Array,
    default: () => [],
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
  <section
    v-for="section in sections"
    :key="localize(section.title, language)"
    class="panel-dark info-side-card ips-side-card relative overflow-hidden"
  >
    <span class="section-label">{{ localize(section.title, language) }}</span>

    <div
      v-if="section.type === 'chips'"
      class="scope-chip-list"
      v-bind="buildDataAttr(section.containerAttr)"
    >
      <span v-for="chip in section.chips || []" :key="localize(chip, language)" class="scope-chip">{{
        localize(chip, language)
      }}</span>
    </div>

    <div v-else-if="section.type === 'summary'" class="scope-summary">
      <div
        v-for="item in section.items || []"
        :key="`${item.attr || item.label}-${localize(item.label, language)}`"
        class="scope-summary-item"
      >
        <span>{{ localize(item.label, language) }}</span>
        <component :is="item.tag || 'strong'" v-bind="buildDataAttr(item.attr)">
          {{ localize(item.value, language) }}
        </component>
      </div>
    </div>

    <div v-else-if="section.type === 'links'" class="info-link-list">
      <a v-for="link in section.links || []" :key="link.href" :href="link.href">{{
        localize(link.label, language)
      }}</a>
    </div>
  </section>
</template>
