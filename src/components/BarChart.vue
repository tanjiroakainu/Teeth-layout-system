<template>
  <div class="w-full">
    <div class="bg-slate-800/95 rounded-xl border border-slate-600 shadow-xl shadow-black/30 p-4 sm:p-6 ring-1 ring-slate-700/50">
      <h3 class="text-sm sm:text-base font-semibold text-slate-100 mb-4">{{ title }}</h3>
      <div class="relative" :style="{ height: height + 'px' }">
        <svg
          :width="'100%'"
          :height="height"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          class="w-full min-h-[160px] sm:min-h-[200px]"
        >
          <!-- Grid lines (dark theme) -->
          <g v-for="(_, i) in gridLines" :key="`grid-${i}`">
            <line
              :x1="pad"
              :y1="pad + (i * stepY)"
              :x2="100 - pad"
              :y2="pad + (i * stepY)"
              stroke="rgb(71 85 105)"
              stroke-width="0.5"
              stroke-dasharray="2 2"
            />
          </g>
          <!-- Bars -->
          <rect
            v-for="(bar, i) in bars"
            :key="`bar-${i}`"
            :x="bar.x"
            :y="bar.y"
            :width="bar.width"
            :height="bar.height"
            :fill="bar.color"
            rx="6"
            ry="6"
            class="cursor-pointer transition-opacity hover:opacity-90"
            :title="`${labels[i]}: ${values[i]}`"
          />
        </svg>
        <!-- X-axis labels -->
        <div class="absolute bottom-0 left-0 right-0 flex justify-between gap-1 px-1" style="padding-left: 12%; padding-right: 12%;">
          <span
            v-for="(label, i) in labels"
            :key="`label-${i}`"
            class="text-[10px] xs:text-xs text-slate-400 flex-1 text-center truncate"
            :title="label"
          >
            {{ label }}
          </span>
        </div>
      </div>
      <div class="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs">
        <div
          v-for="(item, i) in legendItems"
          :key="`legend-${i}`"
          class="flex items-center gap-2"
        >
          <div
            class="w-3.5 h-3.5 rounded-md ring-1 ring-slate-600"
            :style="{ backgroundColor: item.color }"
          ></div>
          <span class="text-slate-400">{{ item.label }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title: string
  labels: string[]
  values: number[]
  colors?: string[]
  height?: number
}

const props = withDefaults(defineProps<Props>(), {
  colors: () => ['#dc2626', '#f59e0b', '#eab308'],
  height: 200,
})

const pad = 10
const chartW = 100 - pad * 2
const chartH = 100 - pad * 2

const maxVal = computed(() => Math.max(...props.values, 1))
const stepY = computed(() => chartH / 4)
const gridLines = computed(() => [0, 1, 2, 3, 4])

const barCount = computed(() => props.labels.length || 1)
const barWidth = computed(() => (chartW / barCount.value) * 0.65)
const gap = computed(() => (chartW / barCount.value) * 0.35)

const bars = computed(() => {
  return props.values.map((value, i) => {
    const rawH = (value / maxVal.value) * chartH
    const h = Math.max(rawH, 1.5)
    const x = pad + (i * (barWidth.value + gap.value)) + gap.value / 2
    const y = pad + chartH - h
    return {
      x,
      y,
      width: barWidth.value,
      height: h,
      color: props.colors[i % props.colors.length],
    }
  })
})

const legendItems = computed(() =>
  props.labels.map((label, i) => ({
    label,
    color: props.colors[i % props.colors.length],
  }))
)
</script>

<style scoped>
svg {
  display: block;
}
</style>
