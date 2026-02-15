<template>
  <div class="w-full min-w-0">
    <h1 class="responsive-heading-lg font-bold text-slate-100 mb-2 2xs:mb-3 sm:mb-4">Book Teeth Extraction</h1>
    <p class="text-slate-400 mb-3 2xs:mb-4 sm:mb-6 text-xs 2xs:text-sm sm:text-base">
      Request an appointment in the Dentist Teeth Extraction Reservation System.
    </p>
    <form
      class="w-full max-w-md bg-slate-800/90 rounded-xl border border-slate-600 shadow-lg shadow-black/20 p-3 2xs:p-4 xs:p-5 sm:p-6 space-y-4 min-w-0"
      @submit.prevent="onSubmit"
    >
      <div>
        <label for="date" class="block text-sm font-medium text-slate-300 mb-1">Preferred date</label>
        <input
          id="date"
          v-model="form.date"
          type="date"
          class="w-full min-h-touch px-3 py-2.5 border border-slate-600 bg-slate-900/50 rounded-lg focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 text-slate-100 text-base"
        />
      </div>
      <div>
        <label for="time" class="block text-sm font-medium text-slate-300 mb-1">Preferred time</label>
        <select
          id="time"
          v-model="form.time"
          class="w-full min-h-touch px-3 py-2.5 border border-slate-600 bg-slate-900/50 rounded-lg focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 text-slate-100 text-base"
        >
          <option value="">Select time</option>
          <optgroup label="AM (6:00 – 12:00)">
            <option v-for="t in timeSlotsAM" :key="t.value" :value="t.value">{{ t.label }}</option>
          </optgroup>
          <optgroup label="PM (1:00 – 12:00)">
            <option v-for="t in timeSlotsPM" :key="t.value" :value="t.value">{{ t.label }}</option>
          </optgroup>
        </select>
      </div>
      <div>
        <TeethSelection
          v-model="form.selectedTeeth"
          :urgent-teeth="form.urgentTeeth"
          @update:urgent-teeth="form.urgentTeeth = $event"
        />
      </div>
      <div>
        <label for="notes" class="block text-sm font-medium text-slate-300 mb-1">Additional notes</label>
        <textarea
          id="notes"
          v-model="form.notes"
          rows="3"
          class="w-full px-3 py-2 border border-slate-600 bg-slate-900/50 rounded-lg focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 text-slate-100 placeholder-slate-500"
          placeholder="e.g. Pain in upper left area, sensitivity to cold"
        />
      </div>
      <button
        type="submit"
        :disabled="form.selectedTeeth.length === 0"
        class="w-full px-4 py-2 bg-scarlet-600 text-white rounded-lg hover:bg-scarlet-700 transition font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Request reservation
      </button>
      <p v-if="form.selectedTeeth.length === 0" class="text-xs text-amber-600 text-center">
        Please select at least one tooth for extraction
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useAppointmentsStore } from '@/stores/appointments'
import TeethSelection from '@/components/TeethSelection.vue'

const router = useRouter()
const auth = useAuthStore()
const appointments = useAppointmentsStore()

// 6–12 AM and 1–12 PM time options
const timeSlotsAM = [
  { value: '06:00', label: '6:00 AM' },
  { value: '07:00', label: '7:00 AM' },
  { value: '08:00', label: '8:00 AM' },
  { value: '09:00', label: '9:00 AM' },
  { value: '10:00', label: '10:00 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '12:00', label: '12:00 PM (noon)' },
]
const timeSlotsPM = [
  { value: '13:00', label: '1:00 PM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '15:00', label: '3:00 PM' },
  { value: '16:00', label: '4:00 PM' },
  { value: '17:00', label: '5:00 PM' },
  { value: '18:00', label: '6:00 PM' },
  { value: '19:00', label: '7:00 PM' },
  { value: '20:00', label: '8:00 PM' },
  { value: '21:00', label: '9:00 PM' },
  { value: '22:00', label: '10:00 PM' },
  { value: '23:00', label: '11:00 PM' },
  { value: '00:00', label: '12:00 AM (midnight)' },
]

const form = reactive({
  date: '',
  time: '',
  notes: '',
  selectedTeeth: [] as number[],
  urgentTeeth: [] as number[],
})

function onSubmit() {
  if (!form.date || !form.time || form.selectedTeeth.length === 0) return
  const patient = auth.user?.name ?? auth.user?.email ?? 'Patient'
  const patientEmail = auth.user?.email ?? ''
  appointments.add({
    date: form.date,
    time: form.time,
    patient,
    patientEmail,
    notes: form.notes.trim() || '—',
    status: 'Pending',
    selectedTeeth: [...form.selectedTeeth],
    urgentTeeth: [...form.urgentTeeth],
  })
  form.date = ''
  form.time = ''
  form.notes = ''
  form.selectedTeeth = []
  form.urgentTeeth = []
  router.push('/client')
}
</script>
