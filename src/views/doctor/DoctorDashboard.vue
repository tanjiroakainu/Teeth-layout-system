<template>
  <div class="w-full min-w-0">
    <h1 class="responsive-heading-lg font-bold text-slate-100 mb-2 2xs:mb-3 sm:mb-4">Doctor Dashboard</h1>
    <p class="text-slate-400 mb-3 2xs:mb-4 sm:mb-6 text-xs 2xs:text-sm sm:text-base">
      Dentist Teeth Extraction Reservation System — manage your extraction schedule and appointments.
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 2xs:gap-3 sm:gap-4 mb-4 sm:mb-6">
      <div class="bg-slate-800/90 rounded-xl border border-slate-600 p-3 sm:p-4 shadow-lg shadow-black/20">
        <h3 class="font-semibold text-scarlet-400 text-sm sm:text-base">Today's extractions</h3>
        <p class="text-xl sm:text-2xl font-bold text-scarlet-400 mt-1">{{ appointments.today }}</p>
      </div>
      <div class="bg-slate-800/90 rounded-xl border border-slate-600 p-3 sm:p-4 shadow-lg shadow-black/20">
        <h3 class="font-semibold text-scarlet-400 text-sm sm:text-base">This week</h3>
        <p class="text-xl sm:text-2xl font-bold text-scarlet-400 mt-1">{{ appointments.thisWeek }}</p>
      </div>
      <div class="bg-slate-800/90 rounded-xl border border-slate-600 p-3 sm:p-4 shadow-lg shadow-black/20">
        <h3 class="font-semibold text-scarlet-400 text-sm sm:text-base">Pending confirmations</h3>
        <p class="text-xl sm:text-2xl font-bold text-scarlet-400 mt-1">{{ appointments.pendingCount }}</p>
      </div>
    </div>

    <!-- Charts: responsive height via class on small screens -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
      <div class="min-w-0 w-full">
        <LineChart
          title="Appointments Trend (Last 7 Days)"
          :labels="trendData.labels"
          :values="trendData.values"
          color="#dc2626"
          :height="220"
          series-label="Appointments"
        />
      </div>
      <div class="min-w-0 w-full">
        <BarChart
          title="Status Breakdown"
          :labels="statusData.labels"
          :values="statusData.values"
          :colors="['#dc2626', '#f59e0b', '#ef4444']"
          :height="220"
        />
      </div>
    </div>
    <div class="flex flex-wrap gap-2 sm:gap-3 mt-4 sm:mt-6">
      <router-link
        to="/doctor/schedule"
        class="inline-block px-3 sm:px-4 py-2 bg-scarlet-600 text-white rounded-lg hover:bg-scarlet-700 transition text-sm sm:text-base"
      >
        View extraction schedule
      </router-link>
      <router-link
        to="/doctor/users"
        class="inline-block px-3 sm:px-4 py-2 bg-slate-800 border border-scarlet-500 text-scarlet-300 rounded-lg hover:bg-slate-700/80 transition text-sm sm:text-base"
      >
        User management
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAppointmentsStore } from '@/stores/appointments'
import LineChart from '@/components/LineChart.vue'
import BarChart from '@/components/BarChart.vue'

const appointments = useAppointmentsStore()
const trendData = computed(() => appointments.getLast7DaysData())
const statusData = computed(() => appointments.getStatusBreakdown())
</script>
