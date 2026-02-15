<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center p-2 2xs:p-3 xs:p-4 bg-black/60 backdrop-blur-sm"
    @click.self="close"
  >
    <div class="bg-slate-800 rounded-xl border border-slate-600 shadow-2xl shadow-black/50 max-w-2xl w-full max-h-[90dvh] overflow-y-auto overflow-x-hidden scroll-touch min-w-0">
      <div class="sticky top-0 bg-slate-800 border-b border-slate-600 px-3 2xs:px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <h2 class="responsive-heading font-bold text-slate-100">Appointment Details</h2>
        <button
          type="button"
          class="text-slate-400 hover:text-slate-200 text-2xl leading-none"
          @click="close"
        >
          ×
        </button>
      </div>
      <div v-if="appointment" class="p-3 2xs:p-4 sm:p-6 space-y-4 sm:space-y-6">
        <!-- Patient Info -->
        <div>
          <h3 class="text-sm font-semibold text-slate-200 mb-2">Patient Information</h3>
          <div class="bg-slate-700/80 rounded-lg p-3 space-y-1.5 text-sm">
            <p><span class="font-medium text-slate-200">Name:</span> <span class="text-slate-300">{{ appointment.patient }}</span></p>
            <p><span class="font-medium text-slate-200">Email:</span> <span class="text-slate-300 break-all">{{ appointment.patientEmail }}</span></p>
          </div>
        </div>

        <!-- Date & Time -->
        <div>
          <h3 class="text-sm font-semibold text-slate-200 mb-2">Appointment Date & Time</h3>
          <div class="bg-slate-700/80 rounded-lg p-3 text-sm">
            <p class="text-slate-300">{{ appointments.formatDatetime(appointment) }}</p>
            <p class="text-xs text-slate-400 mt-1">{{ appointment.date }} at {{ appointment.time }}</p>
          </div>
        </div>

        <!-- Status -->
        <div>
          <h3 class="text-sm font-semibold text-slate-200 mb-2">Status</h3>
          <div class="inline-block">
            <span
              class="px-3 py-1.5 rounded-lg text-sm font-medium"
              :class="statusClass(appointment.status)"
            >
              {{ appointment.status }}
            </span>
          </div>
        </div>

        <!-- Selected Teeth -->
        <div>
          <h3 class="text-sm font-semibold text-slate-200 mb-2">Selected Teeth</h3>
          <TeethDisplay
            :selected-teeth="appointment.selectedTeeth ?? []"
            :urgent-teeth="appointment.urgentTeeth ?? []"
          />
          <div v-if="((appointment.selectedTeeth?.length ?? 0) > 0) || ((appointment.urgentTeeth?.length ?? 0) > 0)" class="mt-3 p-2 bg-slate-700/80 rounded-lg">
            <p class="text-xs text-slate-300 mb-1.5 font-medium">Summary:</p>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="toothNum in (appointment.urgentTeeth ?? [])"
                :key="`urgent-${toothNum}`"
                class="px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800"
                title="Urgent"
              >
                #{{ toothNum }} (urgent)
              </span>
              <span
                v-for="toothNum in (appointment?.selectedTeeth ?? []).filter(t => !(appointment?.urgentTeeth ?? []).includes(t))"
                :key="`selected-${toothNum}`"
                class="px-2 py-0.5 rounded text-xs font-medium bg-emerald-900/50 text-emerald-300"
              >
                #{{ toothNum }}
              </span>
            </div>
          </div>
          <p v-else class="text-sm text-slate-400 italic">No teeth selected</p>
        </div>

        <!-- Notes -->
        <div>
          <h3 class="text-sm font-semibold text-slate-200 mb-2">Additional Notes</h3>
          <div class="bg-slate-700/80 rounded-lg p-3 text-sm">
            <p class="text-slate-300 whitespace-pre-wrap">{{ appointment.notes || 'No additional notes' }}</p>
          </div>
        </div>
      </div>
      <div v-else class="p-4 sm:p-6 text-center text-slate-400">
        Appointment not found.
      </div>
      <div class="sticky bottom-0 bg-slate-800 border-t border-slate-600 px-4 sm:px-6 py-4 flex justify-end gap-2">
        <button
          type="button"
          class="min-h-touch px-5 py-2.5 bg-slate-600 text-slate-100 rounded-lg border border-slate-500 hover:bg-slate-500 hover:text-white transition text-sm font-semibold shadow-md"
          @click="close"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppointmentsStore } from '@/stores/appointments'
import type { AppointmentRecord } from '@/stores/appointments'
import TeethDisplay from './TeethDisplay.vue'

interface Props {
  show: boolean
  appointmentId?: number
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:show': [value: boolean]
}>()

const appointments = useAppointmentsStore()

const appointment = computed<AppointmentRecord | undefined>(() => {
  if (!props.appointmentId) return undefined
  return appointments.items.find((a) => a.id === props.appointmentId)
})

function close() {
  emit('update:show', false)
}

function statusClass(status: string): string {
  if (status === 'Confirmed') return 'bg-scarlet-900/60 text-scarlet-300'
  if (status === 'Pending') return 'bg-amber-900/50 text-amber-300'
  if (status === 'Rejected') return 'bg-red-900/50 text-red-300'
  return 'bg-slate-700 text-slate-200'
}
</script>
