<template>
  <svg
    class="prayer-figure"
    viewBox="0 0 200 200"
    role="img"
    :aria-label="$t('prayerFigure.' + pose)"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <rect class="prayer-figure-mat" x="14" y="182" width="172" height="8" rx="4" stroke="none" />
    <path class="prayer-figure-qibla" d="M168 28 l12 8 l-12 8" stroke-width="4" />
    <circle :cx="shape.head[0]" :cy="shape.head[1]" r="13" fill="currentColor" stroke="none" />
    <path
      v-for="(line, index) in shape.lines"
      :key="index"
      :d="line[1]"
      :stroke-width="WIDTHS[line[0]]"
    />
    <path
      v-if="pose === 'taslim'"
      class="prayer-figure-turn"
      d="M66 52 q24 -22 48 0 M60 46 l6 6 l-8 2 M120 46 l-6 6 l8 2"
      stroke-width="4"
    />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  pose: { type: String, required: true },
})

const WIDTHS = { body: 17, leg: 13, arm: 9, finger: 5 }

const SITTING = {
  head: [90, 80],
  lines: [
    ['leg', 'M84 158 L128 170 L78 178'],
    ['body', 'M86 156 L88 100'],
    ['arm', 'M88 106 L100 136 L122 158'],
  ],
}

// Each pose is drawn side-on, facing the Qibla on the right: a head, and the body, legs and
// arms as lines of different weights.
const POSES = {
  takbir: {
    head: [100, 34],
    lines: [
      ['leg', 'M100 108 L100 178 L112 178'],
      ['body', 'M100 54 L100 108'],
      ['arm', 'M101 60 L118 70 L121 38'],
    ],
  },
  standing: {
    head: [100, 34],
    lines: [
      ['leg', 'M100 108 L100 178 L112 178'],
      ['body', 'M100 54 L100 108'],
      ['arm', 'M101 60 L107 90 L121 78'],
    ],
  },
  bowing: {
    head: [155, 104],
    lines: [
      ['leg', 'M80 108 L80 178 L92 178'],
      ['body', 'M80 108 L138 106'],
      ['arm', 'M132 110 L88 142'],
    ],
  },
  rising: {
    head: [100, 34],
    lines: [
      ['leg', 'M100 108 L100 178 L112 178'],
      ['body', 'M100 54 L100 108'],
      ['arm', 'M103 60 L108 106'],
    ],
  },
  prostrating: {
    head: [150, 168],
    lines: [
      ['leg', 'M88 130 L94 176 L58 177 L54 166'],
      ['body', 'M88 130 L134 158'],
      ['arm', 'M126 158 L130 178'],
    ],
  },
  sitting: SITTING,
  tashahhud: {
    head: SITTING.head,
    lines: [...SITTING.lines, ['finger', 'M122 158 L128 146']],
  },
  taslim: SITTING,
  hands: {
    head: [100, 34],
    lines: [
      ['body', 'M100 54 L100 108'],
      ['leg', 'M100 108 L100 178 L112 178'],
      ['arm', 'M101 66 L124 88 L142 88'],
      ['finger', 'M142 84 L152 84 M142 88 L154 88 M142 92 L152 92'],
    ],
  },
  mouth: {
    head: [100, 44],
    lines: [
      ['body', 'M100 64 L100 118'],
      ['leg', 'M100 118 L100 178 L112 178'],
      ['arm', 'M101 74 L122 68 L114 48'],
    ],
  },
  nose: {
    head: [100, 44],
    lines: [
      ['body', 'M100 64 L100 118'],
      ['leg', 'M100 118 L100 178 L112 178'],
      ['arm', 'M101 74 L120 62 L113 42'],
    ],
  },
  face: {
    head: [100, 44],
    lines: [
      ['body', 'M100 64 L100 118'],
      ['leg', 'M100 118 L100 178 L112 178'],
      ['arm', 'M101 74 L118 54 L110 38'],
    ],
  },
  arms: {
    head: [100, 34],
    lines: [
      ['body', 'M100 54 L100 108'],
      ['leg', 'M100 108 L100 178 L112 178'],
      ['arm', 'M101 64 L132 78 L148 72'],
      ['finger', 'M118 68 L124 82'],
    ],
  },
  head: {
    head: [100, 44],
    lines: [
      ['body', 'M100 64 L100 118'],
      ['leg', 'M100 118 L100 178 L112 178'],
      ['arm', 'M101 72 L120 46 L100 28'],
    ],
  },
  ears: {
    head: [100, 44],
    lines: [
      ['body', 'M100 64 L100 118'],
      ['leg', 'M100 118 L100 178 L112 178'],
      ['arm', 'M101 72 L114 52 L104 44'],
    ],
  },
  feet: {
    head: [94, 62],
    lines: [
      ['body', 'M94 82 L94 128'],
      ['leg', 'M94 128 L130 144 L138 176 L152 176'],
      ['arm', 'M96 92 L126 140 L138 168'],
    ],
  },
  'ghusl-wash': {
    head: [100, 44],
    lines: [
      ['body', 'M100 64 L100 118'],
      ['leg', 'M100 118 L100 178 L112 178'],
      ['arm', 'M101 70 L122 50 L110 24'],
      ['finger', 'M100 20 L100 28 M92 22 L94 30 M108 22 L106 30'],
    ],
  },
}

const shape = computed(() => POSES[props.pose])
</script>

<style scoped>
.prayer-figure {
  display: block;
  width: 100%;
  height: auto;
  color: var(--green);
}

.prayer-figure-mat {
  fill: var(--gold-light);
}

.prayer-figure-qibla,
.prayer-figure-turn {
  color: var(--gold);
}
</style>
