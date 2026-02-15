<template>
  <div class="w-full min-w-0">
    <h1 class="responsive-heading-lg font-bold text-slate-100 mb-2 2xs:mb-3 sm:mb-4">My Appointments</h1>
    <p class="text-slate-400 mb-3 2xs:mb-4 sm:mb-6 text-xs 2xs:text-sm sm:text-base">
      Your teeth extraction reservations in the Dentist Teeth Extraction Reservation System.
    </p>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
      <div class="min-w-0 w-full">
        <LineChart
          title="My Appointments Trend (Last 7 Days)"
          :labels="trendData.labels"
          :values="trendData.values"
          color="#dc2626"
          :height="220"
          series-label="Appointments"
        />
      </div>
      <div class="min-w-0 w-full">
        <BarChart
          title="My Status Breakdown"
          :labels="statusData.labels"
          :values="statusData.values"
          :colors="['#dc2626', '#f59e0b', '#ef4444']"
          :height="220"
        />
      </div>
    </div>

    <!-- Book history: list with view details -->
    <section class="mb-4 sm:mb-6">
      <h2 class="text-base sm:text-lg font-semibold text-slate-100 mb-3 sm:mb-4">Book history</h2>
      <div class="space-y-3 sm:space-y-4">
        <div
          v-for="apt in myAppointments"
          :key="apt.id"
          class="bg-slate-800/90 rounded-xl border border-slate-600 shadow-lg shadow-black/20 p-3 sm:p-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2 sm:gap-4"
        >
          <div class="min-w-0 flex-1">
            <p class="font-semibold text-slate-100 text-sm sm:text-base">{{ appointments.formatDatetime(apt) }}</p>
            <div v-if="apt.selectedTeeth && apt.selectedTeeth.length > 0" class="flex flex-wrap gap-1 mt-1 mb-1">
              <span
                v-for="toothNum in (apt.urgentTeeth || [])"
                :key="`urgent-${toothNum}`"
                class="px-1.5 py-0.5 rounded text-xs font-medium bg-red-900/60 text-red-300"
                title="Urgent"
              >
                #{{ toothNum }}
              </span>
              <span
                v-for="toothNum in (apt.selectedTeeth || []).filter(t => !(apt.urgentTeeth || []).includes(t))"
                :key="`selected-${toothNum}`"
                class="px-1.5 py-0.5 rounded text-xs font-medium bg-emerald-900/50 text-emerald-300"
              >
                #{{ toothNum }}
              </span>
            </div>
            <p class="text-slate-400 text-xs sm:text-sm line-clamp-2">{{ apt.notes || '—' }}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span
              class="px-3 py-1 rounded-full text-xs sm:text-sm font-medium w-fit"
              :class="statusClass(apt.status)"
            >
              {{ apt.status }}
            </span>
            <button
              type="button"
              class="min-h-touch px-3 py-2 rounded-lg text-xs sm:text-sm font-medium bg-slate-700 text-slate-200 hover:bg-scarlet-600 hover:text-white transition border border-slate-600 hover:border-scarlet-500/50"
              @click="openDetail(apt.id)"
            >
              View details
            </button>
          </div>
        </div>
      </div>
      <p v-if="myAppointments.length === 0" class="text-slate-500 text-sm py-4">You have no appointments yet.</p>
    </section>
    <AppointmentDetailModal
      :show="detailModalShow"
      :appointment-id="detailAppointmentId"
      @update:show="detailModalShow = $event"
    />
    <router-link
      to="/client/book"
      class="inline-block mt-4 sm:mt-6 px-3 sm:px-4 py-2 bg-scarlet-600 text-white rounded-lg hover:bg-scarlet-700 transition text-sm sm:text-base"
    >
      Book new extraction
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useAppointmentsStore } from '@/stores/appointments'
import LineChart from '@/components/LineChart.vue'
import BarChart from '@/components/BarChart.vue'
import AppointmentDetailModal from '@/components/AppointmentDetailModal.vue'

const auth = useAuthStore()
const appointments = useAppointmentsStore()
const myAppointments = computed(() => appointments.getByClientEmail(auth.user?.email ?? ''))
const trendData = computed(() => appointments.getClientLast7DaysData(auth.user?.email ?? ''))
const statusData = computed(() => appointments.getClientStatusBreakdown(auth.user?.email ?? ''))

const detailModalShow = ref(false)
const detailAppointmentId = ref<number | undefined>(undefined)

function openDetail(id: number) {
  detailAppointmentId.value = id
  detailModalShow.value = true
}

function statusClass(status: string): string {
  if (status === 'Confirmed') return 'bg-scarlet-900/60 text-scarlet-300'
  if (status === 'Pending') return 'bg-amber-900/50 text-amber-300'
  if (status === 'Rejected') return 'bg-red-900/50 text-red-300'
  return 'bg-slate-700 text-slate-200'
}
</script>
