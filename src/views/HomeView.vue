<template>
  <div class="max-w-5xl mx-auto w-full min-w-0 px-2 2xs:px-3 xs:px-3 sm:px-4">
    <div class="text-center mb-6 sm:mb-8">
      <h1 class="responsive-heading-lg font-bold text-slate-100 mb-2 break-words-safe">
        Dentist Teeth Extraction Reservation System
      </h1>
      <p class="text-slate-400 mb-6 sm:mb-8 text-sm sm:text-base">
        Book and manage teeth extraction appointments. Sign in or register to continue.
      </p>
      <div class="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
        <router-link
          to="/login"
          class="min-h-touch flex items-center justify-center px-5 sm:px-6 py-3 sm:py-3.5 bg-scarlet-600 text-white rounded-xl font-medium hover:bg-scarlet-700 transition shadow text-sm sm:text-base"
        >
          Login
        </router-link>
        <router-link
          to="/register"
          class="min-h-touch flex items-center justify-center px-5 sm:px-6 py-3 sm:py-3.5 bg-slate-800 border-2 border-scarlet-500 text-scarlet-300 rounded-xl font-medium hover:bg-slate-700/80 transition text-sm sm:text-base"
        >
          Register
        </router-link>
      </div>
    </div>

    <!-- Charts for non-users: system overview (ups and downs) -->
    <section class="mb-8 sm:mb-10">
      <h2 class="text-lg sm:text-xl font-semibold text-slate-100 mb-4 text-center">System at a glance</h2>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div class="min-w-0 w-full">
          <LineChart
            title="Appointments trend (last 7 days)"
            :labels="overviewTrend.labels"
            :values="overviewTrend.values"
            color="#dc2626"
            :height="220"
            series-label="Appointments"
          />
        </div>
        <div class="min-w-0 w-full">
          <BarChart
            title="Status breakdown"
            :labels="overviewStatus.labels"
            :values="overviewStatus.values"
            :colors="['#dc2626', '#f59e0b', '#eab308']"
            :height="220"
          />
        </div>
      </div>
    </section>

    <!-- Survey / Q&A reviews for non-users -->
    <section class="mb-8 sm:mb-10">
      <h2 class="text-lg sm:text-xl font-semibold text-slate-100 mb-2 text-center">Question &amp; Answer Reviews</h2>
      <p class="text-slate-400 text-sm text-center mb-4 sm:mb-6 max-w-xl mx-auto">
        Share your feedback. Your answers are recorded and visible to our admin as a survey record.
      </p>
      <div v-if="!surveySubmitted" class="max-w-lg mx-auto">
        <form
          class="bg-slate-800/95 rounded-xl border border-slate-600 shadow-xl shadow-black/30 p-4 sm:p-6 space-y-4"
          @submit.prevent="submitSurvey"
        >
          <div v-for="q in survey.questions" :key="q.id">
            <label :for="`survey-${q.id}`" class="block text-sm font-medium text-slate-300 mb-1">
              {{ q.label }}{{ q.required ? ' *' : '' }}
            </label>
            <input
              v-if="q.type === 'text'"
              :id="`survey-${q.id}`"
              v-model="surveyForm[q.id]"
              type="text"
              class="w-full min-h-touch px-3 py-2.5 border border-slate-600 bg-slate-900/50 rounded-lg focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 text-slate-100 text-sm"
              :required="q.required"
              :placeholder="`Enter ${q.label.toLowerCase()}`"
            />
            <textarea
              v-else-if="q.type === 'textarea'"
              :id="`survey-${q.id}`"
              v-model="surveyForm[q.id]"
              rows="3"
              class="w-full px-3 py-2.5 border border-slate-600 bg-slate-900/50 rounded-lg focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 text-slate-100 text-sm placeholder-slate-500"
              :placeholder="'Optional feedback...'"
            />
            <select
              v-else-if="q.type === 'choice'"
              :id="`survey-${q.id}`"
              v-model="surveyForm[q.id]"
              class="w-full min-h-touch px-3 py-2.5 border border-slate-600 bg-slate-900/50 rounded-lg focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 text-slate-100 text-sm"
              :required="q.required"
            >
              <option value="">Select...</option>
              <option v-for="opt in q.options" :key="opt" :value="opt">{{ opt }}</option>
            </select>
          </div>
          <button
            type="submit"
            class="w-full min-h-touch px-4 py-3 bg-scarlet-600 text-white rounded-lg hover:bg-scarlet-700 transition font-medium text-sm"
          >
            Submit review
          </button>
        </form>
      </div>
      <div v-else class="max-w-lg mx-auto p-4 sm:p-6 bg-slate-800/95 rounded-xl border border-slate-600 text-center">
        <p class="text-scarlet-400 font-semibold mb-1">Thank you!</p>
        <p class="text-slate-400 text-sm">Your answers have been recorded. Our admin can view your survey response.</p>
      </div>
    </section>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-left">
      <div class="p-4 sm:p-6 rounded-xl bg-slate-800/90 border border-slate-600 shadow-lg shadow-black/20">
        <h2 class="text-lg sm:text-xl font-semibold text-scarlet-400 mb-2">Doctor / Admin</h2>
        <p class="text-slate-400 text-sm mb-4">
          View schedule, manage extraction slots, and appointments. Login as admin to access.
        </p>
        <router-link to="/login" class="text-scarlet-600 font-medium text-sm hover:underline">
          Login as admin →
        </router-link>
      </div>
      <div class="p-4 sm:p-6 rounded-xl bg-slate-800/90 border border-slate-600 shadow-lg shadow-black/20">
        <h2 class="text-lg sm:text-xl font-semibold text-scarlet-400 mb-2">Client</h2>
        <p class="text-slate-400 text-sm mb-4">
          Book a teeth extraction appointment and view your reservations. Login or register to access.
        </p>
        <router-link to="/login" class="text-scarlet-600 font-medium text-sm hover:underline">
          Login as client →
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useAppointmentsStore } from '@/stores/appointments'
import { useSurveyStore } from '@/stores/survey'
import LineChart from '@/components/LineChart.vue'
import BarChart from '@/components/BarChart.vue'

const appointments = useAppointmentsStore()
const survey = useSurveyStore()
const overviewTrend = computed(() => appointments.getLast7DaysData())
const overviewStatus = computed(() => appointments.getStatusBreakdown())

const surveySubmitted = ref(false)
const surveyForm = reactive<Record<string, string>>(
  Object.fromEntries(survey.questions.map((q) => [q.id, '']))
)

function submitSurvey() {
  const name = surveyForm.name?.trim()
  if (!name) return
  const answers: Record<string, string> = {}
  survey.questions.forEach((q) => {
    answers[q.id] = (surveyForm[q.id] ?? '').trim()
  })
  survey.addResponse(name, answers)
  surveySubmitted.value = true
  survey.questions.forEach((q) => {
    surveyForm[q.id] = ''
  })
}
</script>
