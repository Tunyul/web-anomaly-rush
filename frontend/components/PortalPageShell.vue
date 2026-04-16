<script setup>
const props = defineProps({
  shell: {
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

const resolveActionClass = (tone) => {
  switch (tone) {
    case 'primary':
      return 'pps-action pps-action--primary';
    case 'warning':
      return 'pps-action pps-action--warning';
    default:
      return 'pps-action pps-action--neutral';
  }
};
</script>

<template>
  <section
    class="hero-shell pps-shell relative isolate overflow-hidden rounded-[32px] border border-white/10 text-slate-100 backdrop-blur-xl"
    :class="
      shell.surface === 'embedded'
        ? 'pps-shell--embedded px-0 py-0 shadow-none'
        : 'bg-slate-950/78 p-6 shadow-[0_30px_100px_rgba(5,10,25,0.42)] sm:p-8 xl:p-10'
    "
    :data-tone="shell.tone || 'sky'"
    :data-surface="shell.surface || 'card'"
  >
    <div class="pps-noise" aria-hidden="true"></div>

    <div class="relative z-[1] grid gap-8 xl:grid-cols-[minmax(0,1.12fr)_minmax(300px,0.88fr)]">
      <div class="space-y-6">
        <div class="space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <span
              class="inline-flex w-fit items-center gap-2 rounded-full border border-white/14 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-100"
            >
              {{ localize(shell.kicker) }}
            </span>
            <span
              v-if="shell.release"
              class="inline-flex items-center rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-300"
            >
              {{ localize(shell.release.label) }} {{ localize(shell.release.value) }}
            </span>
          </div>

          <div class="space-y-3">
            <h2 class="pps-title text-3xl font-black tracking-tight text-white sm:text-4xl">
              {{ localize(shell.title) }}
            </h2>
            <p class="max-w-3xl text-base leading-7 text-slate-200/88 sm:text-lg">
              {{ localize(shell.body) }}
            </p>
          </div>
        </div>

        <div v-if="shell.pills?.length" class="flex flex-wrap gap-3">
          <span
            v-for="(pill, index) in shell.pills"
            :key="`${localize(pill.label)}-${index}`"
            class="pps-pill inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-sm font-semibold text-slate-100"
          >
            <i v-if="pill.icon" :class="pill.icon" aria-hidden="true"></i>
            <span>{{ localize(pill.label) }}</span>
          </span>
        </div>

        <div v-if="shell.actions?.length" class="flex flex-wrap gap-3">
          <a
            v-for="(action, index) in shell.actions"
            :key="`${action.href}-${index}`"
            :href="action.href"
            :class="resolveActionClass(action.tone)"
          >
            <i v-if="action.icon" :class="action.icon" aria-hidden="true"></i>
            <span>{{ localize(action.label) }}</span>
          </a>
        </div>

        <div v-if="shell.cards?.length" class="grid gap-4 md:grid-cols-3">
          <article
            v-for="(card, index) in shell.cards"
            :key="`${localize(card.title)}-${index}`"
            class="pps-card rounded-[24px] border border-white/10 bg-white/[0.04] p-5"
          >
            <span class="block text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-300/82">
              {{ localize(card.kicker) }}
            </span>
            <strong class="mt-3 block text-lg font-black tracking-tight text-white">
              {{ localize(card.title) }}
            </strong>
            <p class="mt-3 text-sm leading-7 text-slate-300">
              {{ localize(card.body) }}
            </p>
            <ul v-if="card.points?.length" class="mt-4 grid gap-2 text-sm leading-6 text-slate-200">
              <li
                v-for="(point, pointIndex) in card.points"
                :key="`${localize(point)}-${pointIndex}`"
                class="flex items-start gap-3"
              >
                <span
                  class="mt-2 inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300"
                  aria-hidden="true"
                ></span>
                <span>{{ localize(point) }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>

      <aside class="space-y-4">
        <div class="pps-status rounded-[28px] border border-white/10 bg-slate-950/58 p-6">
          <span class="block text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-300/84">
            {{ localize(shell.status?.label) }}
          </span>
          <strong class="mt-3 block text-2xl font-black tracking-tight text-white">
            {{ localize(shell.status?.title) }}
          </strong>
          <p class="mt-3 text-sm leading-7 text-slate-200/84">
            {{ localize(shell.status?.body) }}
          </p>

          <div v-if="shell.status?.items?.length" class="mt-5 grid gap-3">
            <div
              v-for="(item, index) in shell.status.items"
              :key="`${localize(item.label)}-${index}`"
              class="pps-stat rounded-[20px] border border-white/8 bg-white/[0.04] px-4 py-4"
            >
              <span class="block text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400">
                {{ localize(item.label) }}
              </span>
              <strong class="mt-2 block text-base font-bold text-white">
                {{ localize(item.value) }}
              </strong>
            </div>
          </div>
        </div>

        <div
          v-if="shell.signal"
          class="pps-signal rounded-[28px] border border-white/10 bg-white/[0.04] p-6"
        >
          <span class="block text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-300/84">
            {{ localize(shell.signal.label) }}
          </span>
          <strong class="mt-3 block text-xl font-black tracking-tight text-white">
            {{ localize(shell.signal.title) }}
          </strong>
          <p class="mt-3 text-sm leading-7 text-slate-300">
            {{ localize(shell.signal.body) }}
          </p>
        </div>
      </aside>
    </div>
  </section>
</template>
