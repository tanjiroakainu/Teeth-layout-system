<template>
  <div class="w-full min-w-0">
    <h1 class="responsive-heading-lg font-bold text-slate-100 mb-2 2xs:mb-3 sm:mb-4">Extraction Schedule</h1>
    <p class="text-slate-400 mb-3 2xs:mb-4 sm:mb-6 text-xs 2xs:text-sm sm:text-base">
      View and manage teeth extraction reservations. Update status to Approve, Reject, or Pending.
    </p>
    <!-- Card layout for small screens -->
    <div class="block sm:hidden space-y-3">
      <div
        v-for="item in scheduleItems"
        :key="item.id"
        class="bg-slate-800/90 rounded-xl border border-slate-600 shadow-lg shadow-black/20 p-4 xs:p-5 shadow-sm min-w-0"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="font-semibold text-slate-100 text-sm">{{ appointments.formatDatetime(item) }}</span>
          <select
            :value="item.status"
            class="min-h-touch text-xs font-medium rounded-lg border border-slate-600 py-2 pr-8 pl-2 shrink-0 focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 bg-slate-900/50"
            :class="statusClass(item.status)"
            @change="onStatusChange(item.id, ($event.target as HTMLSelectElement).value)"
          >
            <option value="Pending">Pending</option>
            <option value="Confirmed">Approve</option>
            <option value="Rejected">Reject</option>
          </select>
        </div>
        <p class="text-slate-200 text-sm font-medium">{{ item.patient }}</p>
        <div class="flex flex-wrap gap-1 mt-1 mb-1">
          <span
            v-for="toothNum in (item.urgentTeeth || [])"
            :key="`urgent-${toothNum}`"
            class="px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800"
            title="Urgent"
          >
            #{{ toothNum }}
          </span>
          <span
            v-for="toothNum in (item.selectedTeeth || []).filter(t => !(item.urgentTeeth || []).includes(t))"
            :key="`selected-${toothNum}`"
            class="px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800"
          >
            #{{ toothNum }}
          </span>
          <span v-if="(!item.selectedTeeth || item.selectedTeeth.length === 0) && (!item.urgentTeeth || item.urgentTeeth.length === 0)" class="text-slate-400 text-xs">No teeth selected</span>
        </div>
        <p class="text-slate-400 text-xs">{{ item.notes }}</p>
        <button
          type="button"
          class="mt-2 text-scarlet-400 hover:text-scarlet-300 text-xs font-medium underline"
          @click="openDetail(item.id)"
        >
          View Details
        </button>
      </div>
    </div>
    <!-- Table for sm and up -->
    <div class="hidden sm:block bg-slate-800/90 rounded-xl border border-slate-600 shadow-lg shadow-black/20 overflow-hidden">
      <div class="overflow-x-auto scroll-touch -mx-2 xs:mx-0 px-2 xs:px-0">
        <table class="w-full text-left min-w-[700px]">
          <thead class="bg-slate-700/80 border-b border-slate-600">
            <tr>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Date & time</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Patient</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Selected teeth</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Notes</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Status</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in scheduleItems"
              :key="item.id"
              class="border-b border-slate-600 hover:bg-slate-700/50"
            >
              <td class="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base">{{ appointments.formatDatetime(item) }}</td>
              <td class="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base">{{ item.patient }}</td>
              <td class="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base">
                <div class="flex flex-wrap gap-1">
                  <span
                    v-for="toothNum in (item.urgentTeeth || [])"
                    :key="`urgent-${toothNum}`"
                    class="px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800"
                    title="Urgent"
                  >
                    #{{ toothNum }}
                  </span>
                  <span
                    v-for="toothNum in (item.selectedTeeth || []).filter(t => !(item.urgentTeeth || []).includes(t))"
                    :key="`selected-${toothNum}`"
                    class="px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800"
                  >
                    #{{ toothNum }}
                  </span>
                  <span v-if="(!item.selectedTeeth || item.selectedTeeth.length === 0) && (!item.urgentTeeth || item.urgentTeeth.length === 0)" class="text-slate-400 text-xs">—</span>
                </div>
              </td>
              <td class="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base">{{ item.notes }}</td>
              <td class="px-3 sm:px-4 py-2 sm:py-3">
                <select
                  :value="item.status"
                  class="text-xs sm:text-sm font-medium rounded border py-1.5 pr-8 pl-2 min-w-[100px] focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 bg-slate-900/50"
                  :class="statusClass(item.status)"
                  @change="onStatusChange(item.id, ($event.target as HTMLSelectElement).value)"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Approve</option>
                  <option value="Rejected">Reject</option>
                </select>
              </td>
              <td class="px-3 sm:px-4 py-2 sm:py-3">
                <button
                  type="button"
                  class="text-scarlet-400 hover:text-scarlet-300 text-xs sm:text-sm font-medium underline"
                  @click="openDetail(item.id)"
                >
                  View Details
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <p v-if="scheduleItems.length === 0" class="text-slate-500 text-sm py-4">No appointments in the schedule.</p>

    <!-- Detail Modal -->
    <AppointmentDetailModal
      v-model:show="showDetailModal"
      :appointment-id="selectedAppointmentId"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppointmentsStore } from '@/stores/appointments'
import type { AppointmentStatus } from '@/stores/appointments'
import AppointmentDetailModal from '@/components/AppointmentDetailModal.vue'

const appointments = useAppointmentsStore()
const scheduleItems = computed(() => appointments.all)

const showDetailModal = ref(false)
const selectedAppointmentId = ref<number | undefined>()

function openDetail(id: number) {
  selectedAppointmentId.value = id
  showDetailModal.value = true
}

const validStatuses: AppointmentStatus[] = ['Pending', 'Confirmed', 'Rejected']

function onStatusChange(id: number, value: string) {
  if (validStatuses.includes(value as AppointmentStatus)) {
    appointments.setStatus(id, value as AppointmentStatus)
  }
}

function statusClass(status: string): string {
  if (status === 'Confirmed') return 'bg-scarlet-900/60 text-scarlet-300 border-scarlet-600'
  if (status === 'Pending') return 'bg-amber-900/50 text-amber-300 border-amber-600'
  if (status === 'Rejected') return 'bg-red-900/50 text-red-300 border-red-600'
  return 'bg-slate-700 text-slate-200 border-slate-500'
}
</script>
