<template>
  <div class="w-full">
    <div class="bg-slate-800/90 rounded-lg border border-slate-600 p-3 sm:p-4 overflow-x-auto">
      <!-- Upper Jaw -->
      <div class="mb-4">
        <div class="text-xs font-semibold text-slate-400 mb-2 text-center">Upper Jaw</div>
        <div class="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          <div
            v-for="tooth in upperTeeth"
            :key="tooth.number"
            :class="[
              'w-8 h-8 sm:w-10 sm:h-10 rounded border-2 flex items-center justify-center text-xs font-semibold',
              getToothClass(tooth.number)
            ]"
            :title="`Tooth ${tooth.number}: ${tooth.name}`"
          >
            {{ tooth.number }}
          </div>
        </div>
      </div>

      <!-- Lower Jaw -->
      <div>
        <div class="text-xs font-semibold text-slate-400 mb-2 text-center">Lower Jaw</div>
        <div class="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          <div
            v-for="tooth in lowerTeeth"
            :key="tooth.number"
            :class="[
              'w-8 h-8 sm:w-10 sm:h-10 rounded border-2 flex items-center justify-center text-xs font-semibold',
              getToothClass(tooth.number)
            ]"
            :title="`Tooth ${tooth.number}: ${tooth.name}`"
          >
            {{ tooth.number }}
          </div>
        </div>
      </div>

      <!-- Legend -->
      <div class="mt-4 pt-3 border-t border-slate-600 flex flex-wrap justify-center gap-4 text-xs">
        <div class="flex items-center gap-1.5">
          <div class="w-4 h-4 rounded border-2 bg-green-100 border-green-500"></div>
          <span class="text-slate-400">Selected (Green)</span>
        </div>
        <div class="flex items-center gap-1.5">
          <div class="w-4 h-4 rounded border-2 bg-red-100 border-red-500"></div>
          <span class="text-slate-400">Urgent (Red)</span>
        </div>
        <div class="flex items-center gap-1.5">
          <div class="w-4 h-4 rounded border-2 bg-slate-600 border-slate-500"></div>
          <span class="text-slate-400">Not selected</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ToothInfo {
  number: number
  name: string
}

interface Props {
  selectedTeeth?: number[]
  urgentTeeth?: number[]
}

const props = withDefaults(defineProps<Props>(), {
  selectedTeeth: () => [],
  urgentTeeth: () => [],
})

// Standard dental notation: 1-16 upper, 17-32 lower
const upperTeeth: ToothInfo[] = [
  { number: 1, name: 'Upper right third molar' },
  { number: 2, name: 'Upper right second molar' },
  { number: 3, name: 'Upper right first molar' },
  { number: 4, name: 'Upper right second premolar' },
  { number: 5, name: 'Upper right first premolar' },
  { number: 6, name: 'Upper right canine' },
  { number: 7, name: 'Upper right lateral incisor' },
  { number: 8, name: 'Upper right central incisor' },
  { number: 9, name: 'Upper left central incisor' },
  { number: 10, name: 'Upper left lateral incisor' },
  { number: 11, name: 'Upper left canine' },
  { number: 12, name: 'Upper left first premolar' },
  { number: 13, name: 'Upper left second premolar' },
  { number: 14, name: 'Upper left first molar' },
  { number: 15, name: 'Upper left second molar' },
  { number: 16, name: 'Upper left third molar' },
]

const lowerTeeth: ToothInfo[] = [
  { number: 17, name: 'Lower left third molar' },
  { number: 18, name: 'Lower left second molar' },
  { number: 19, name: 'Lower left first molar' },
  { number: 20, name: 'Lower left second premolar' },
  { number: 21, name: 'Lower left first premolar' },
  { number: 22, name: 'Lower left canine' },
  { number: 23, name: 'Lower left lateral incisor' },
  { number: 24, name: 'Lower left central incisor' },
  { number: 25, name: 'Lower right central incisor' },
  { number: 26, name: 'Lower right lateral incisor' },
  { number: 27, name: 'Lower right canine' },
  { number: 28, name: 'Lower right first premolar' },
  { number: 29, name: 'Lower right second premolar' },
  { number: 30, name: 'Lower right first molar' },
  { number: 31, name: 'Lower right second molar' },
  { number: 32, name: 'Lower right third molar' },
]

function getToothClass(toothNum: number): string {
  if (props.urgentTeeth.includes(toothNum)) {
    return 'bg-red-900/60 border-red-500 text-red-300'
  }
  if (props.selectedTeeth.includes(toothNum)) {
    return 'bg-emerald-900/50 border-emerald-500 text-emerald-300'
  }
  return 'bg-slate-700 border-slate-500 text-slate-400'
}
</script>
