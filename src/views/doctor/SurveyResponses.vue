<template>
  <div class="w-full min-w-0">
    <h1 class="responsive-heading-lg font-bold text-slate-100 mb-2 2xs:mb-3 sm:mb-4">Survey Responses</h1>
    <p class="text-slate-400 mb-4 sm:mb-6 text-xs 2xs:text-sm sm:text-base">
      Record of answered survey questions from the home page (Q&amp;A reviews). Sorted by newest first.
    </p>

    <div v-if="responses.length === 0" class="text-slate-500 text-sm py-8 text-center">
      No survey responses yet. Users can submit reviews from the home page.
    </div>

    <div v-else class="space-y-4 sm:space-y-6">
      <div
        v-for="r in responses"
        :key="r.id"
        class="bg-slate-800/90 rounded-xl border border-slate-600 shadow-lg shadow-black/20 p-4 sm:p-5"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-600">
          <span class="font-semibold text-slate-100 text-sm sm:text-base">Name: {{ r.name }}</span>
          <span class="text-xs text-slate-500">{{ formatDate(r.submittedAt) }}</span>
        </div>
        <dl class="space-y-2 text-sm">
          <div v-for="q in survey.questions" :key="q.id" class="flex flex-wrap gap-x-2">
            <dt class="text-slate-400 shrink-0">{{ q.label }}:</dt>
            <dd class="text-slate-200 break-words">{{ r.answers[q.id] ?? '—' }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSurveyStore } from '@/stores/survey'

const survey = useSurveyStore()
const responses = computed(() => survey.getAllResponses())

function formatDate(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}
</script>
