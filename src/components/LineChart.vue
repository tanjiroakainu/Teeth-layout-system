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
          <defs>
            <linearGradient :id="gradientId" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" :style="{ stopColor: color, stopOpacity: 0.35 }" />
              <stop offset="100%" :style="{ stopColor: color, stopOpacity: 0.05 }" />
            </linearGradient>
          </defs>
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
          <!-- Area fill -->
          <path
            :d="areaPath"
            :fill="`url(#${gradientId})`"
            opacity="0.5"
          />
          <!-- Line -->
          <path
            :d="linePath"
            :stroke="color"
            stroke-width="2.2"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
            filter="drop-shadow(0 0 6px rgba(220,38,38,0.25))"
          />
          <!-- Data points -->
          <circle
            v-for="(point, i) in points"
            :key="`point-${i}`"
            :cx="point.x"
            :cy="point.y"
            :r="4.5"
            :fill="color"
            stroke="rgb(30 41 59)"
            stroke-width="1.5"
            :title="`${labels[i]}: ${values[i]}`"
            class="cursor-pointer"
          />
        </svg>
        <!-- X-axis labels: flex so they spread across the chart -->
        <div class="absolute bottom-0 left-0 right-0 flex justify-between gap-0.5 px-1" style="padding-left: 8%; padding-right: 8%;">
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
      <div class="mt-4 flex items-center justify-center gap-4 text-xs text-slate-400">
        <div class="flex items-center gap-2">
          <div class="w-4 h-1 rounded-full" :style="{ backgroundColor: color }"></div>
          <span>{{ seriesLabel }}</span>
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
  color?: string
  height?: number
  seriesLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  color: '#dc2626',
  height: 200,
  seriesLabel: 'Value',
})

const gradientId = computed(() => `lineGrad-${props.title.replace(/\W/g, '-')}`)

const pad = 10
const chartW = 100 - pad * 2
const chartH = 100 - pad * 2

const maxVal = computed(() => Math.max(...props.values, 1))
const minVal = computed(() => Math.min(...props.values, 0))

const stepX = computed(() =>
  props.labels.length > 1 ? chartW / (props.labels.length - 1) : 0
)
const stepY = computed(() => chartH / 4)
const gridLines = computed(() => [0, 1, 2, 3, 4])

const points = computed(() => {
  return props.values.map((value, i) => {
    const x = pad + (i * stepX.value)
    const normalized =
      maxVal.value > minVal.value
        ? (value - minVal.value) / (maxVal.value - minVal.value)
        : 0
    const y = pad + chartH - normalized * chartH
    return { x, y }
  })
})

const linePath = computed(() => {
  if (points.value.length === 0) return ''
  let path = `M ${points.value[0].x} ${points.value[0].y}`
  for (let i = 1; i < points.value.length; i++) {
    path += ` L ${points.value[i].x} ${points.value[i].y}`
  }
  return path
})

const areaPath = computed(() => {
  if (points.value.length === 0) return ''
  const firstX = points.value[0].x
  const lastX = points.value[points.value.length - 1].x
  const bottomY = pad + chartH
  return `${linePath.value} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`
})
</script>

<style scoped>
svg {
  display: block;
}
</style>
