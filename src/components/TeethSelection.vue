<template>
  <div class="w-full">
    <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
      <label class="text-sm font-medium text-slate-700">
        Select teeth for extraction
      </label>
      <span
        v-if="selectedTeeth.length > 0"
        class="px-2.5 py-1 rounded-full text-xs font-semibold bg-scarlet-900/60 text-scarlet-300"
      >
        {{ selectedTeeth.length }} selected
      </span>
    </div>

    <!-- Dental Chart -->
    <div class="rounded-xl border border-slate-600 bg-gradient-to-b from-slate-800/80 to-slate-800 shadow-sm overflow-hidden overflow-x-auto min-w-0 scroll-touch">
      <!-- Upper Jaw -->
      <div class="p-3 xs:p-4 sm:p-5 border-b border-slate-600 bg-slate-800/90">
        <div class="flex items-center gap-2 mb-3">
          <div class="h-px flex-1 bg-scarlet-200"></div>
          <span class="text-sm font-semibold text-scarlet-300 uppercase tracking-wide">Upper Jaw</span>
          <div class="h-px flex-1 bg-scarlet-200"></div>
        </div>
        <div class="grid grid-cols-8 gap-1 xs:gap-1.5 sm:gap-2 max-w-md mx-auto">
          <button
            v-for="tooth in upperTeeth"
            :key="tooth.number"
            type="button"
            :class="[
              'aspect-square w-full max-w-[2.75rem] sm:max-w-[2.5rem] mx-auto rounded-lg border-2 transition-all duration-150 text-xs font-bold flex items-center justify-center shadow-sm',
              getToothClass(tooth.number)
            ]"
            @click="toggleTooth(tooth.number)"
            :title="`Tooth ${tooth.number}: ${tooth.name}`"
          >
            {{ tooth.number }}
          </button>
        </div>
      </div>

      <!-- Lower Jaw -->
      <div class="p-3 xs:p-4 sm:p-5 bg-slate-800/90">
        <div class="flex items-center gap-2 mb-3">
          <div class="h-px flex-1 bg-scarlet-200"></div>
          <span class="text-sm font-semibold text-scarlet-300 uppercase tracking-wide">Lower Jaw</span>
          <div class="h-px flex-1 bg-scarlet-200"></div>
        </div>
        <div class="grid grid-cols-8 gap-1 xs:gap-1.5 sm:gap-2 max-w-md mx-auto">
          <button
            v-for="tooth in lowerTeeth"
            :key="tooth.number"
            type="button"
            :class="[
              'aspect-square w-full max-w-[2.75rem] sm:max-w-[2.5rem] mx-auto rounded-lg border-2 transition-all duration-150 text-xs font-bold flex items-center justify-center shadow-sm',
              getToothClass(tooth.number)
            ]"
            @click="toggleTooth(tooth.number)"
            :title="`Tooth ${tooth.number}: ${tooth.name}`"
          >
            {{ tooth.number }}
          </button>
        </div>
      </div>

      <!-- Legend -->
      <div class="px-4 sm:px-5 py-3 bg-slate-700/80 border-t border-slate-600">
        <p class="text-xs font-medium text-slate-500 mb-2 text-center">Click a tooth: not selected → selected → urgent</p>
        <div class="flex flex-wrap justify-center gap-3 sm:gap-4">
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-600 shadow-sm">
            <div class="w-5 h-5 rounded-md border-2 bg-green-100 border-green-500 shrink-0"></div>
            <span class="text-xs font-medium text-slate-700">Selected (Green)</span>
          </div>
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-600 shadow-sm">
            <div class="w-5 h-5 rounded-md border-2 bg-red-100 border-red-500 shrink-0"></div>
            <span class="text-xs font-medium text-slate-700">Urgent (Red)</span>
          </div>
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-600 shadow-sm">
            <div class="w-5 h-5 rounded-md border-2 bg-slate-600 border-slate-500 shrink-0"></div>
            <span class="text-xs font-medium text-slate-700">Not selected</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Selected teeth summary -->
    <div v-if="selectedTeeth.length > 0" class="mt-3 p-3 sm:p-4 bg-slate-700/80 rounded-xl border border-slate-600">
      <p class="text-xs font-semibold text-slate-300 mb-2">Selected teeth</p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="toothNum in selectedTeeth"
          :key="toothNum"
          class="px-2.5 py-1 rounded-lg text-xs font-semibold shadow-sm"
          :class="getToothType(toothNum) === 'urgent' ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-green-100 text-green-800 border border-green-200'"
        >
          #{{ toothNum }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface ToothInfo {
  number: number
  name: string
}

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

interface Props {
  modelValue: number[]
  urgentTeeth?: number[]
}

const props = withDefaults(defineProps<Props>(), {
  urgentTeeth: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [value: number[]]
  'update:urgentTeeth': [value: number[]]
}>()

const selectedTeeth = ref<number[]>([...props.modelValue])
const urgentTeethLocal = ref<number[]>([...props.urgentTeeth])

watch(() => props.modelValue, (newVal) => {
  selectedTeeth.value = [...newVal]
}, { deep: true })

watch(() => props.urgentTeeth, (newVal) => {
  urgentTeethLocal.value = [...newVal]
}, { deep: true })

function toggleTooth(toothNum: number) {
  const isUrgent = urgentTeethLocal.value.includes(toothNum)
  const isSelected = selectedTeeth.value.includes(toothNum)

  if (isUrgent) {
    // If urgent, remove from urgent and selected
    urgentTeethLocal.value = urgentTeethLocal.value.filter((n) => n !== toothNum)
    selectedTeeth.value = selectedTeeth.value.filter((n) => n !== toothNum)
  } else if (isSelected) {
    // If selected (green), make it urgent (red)
    urgentTeethLocal.value = [...urgentTeethLocal.value, toothNum]
  } else {
    // If not selected, make it selected (green)
    selectedTeeth.value = [...selectedTeeth.value, toothNum]
  }

  emit('update:modelValue', [...selectedTeeth.value])
  emit('update:urgentTeeth', [...urgentTeethLocal.value])
}

function getToothClass(toothNum: number): string {
  if (urgentTeethLocal.value.includes(toothNum)) {
    return 'bg-red-100 border-red-500 text-red-800 hover:bg-red-200 hover:scale-105 active:scale-95'
  }
  if (selectedTeeth.value.includes(toothNum)) {
    return 'bg-green-100 border-green-500 text-green-800 hover:bg-green-200 hover:scale-105 active:scale-95'
  }
  return 'bg-slate-700 border-slate-500 text-slate-300 hover:bg-slate-600 hover:border-scarlet-500 hover:scale-105 active:scale-95'
}

function getToothType(toothNum: number): 'urgent' | 'selected' {
  return urgentTeethLocal.value.includes(toothNum) ? 'urgent' : 'selected'
}
</script>
