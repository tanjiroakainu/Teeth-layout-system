<template>
  <div class="w-full min-w-0">
    <div class="flex flex-wrap gap-2 xs:gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-slate-600 pb-4 overflow-x-auto scroll-touch">
      <router-link
        to="/doctor"
        class="min-h-touch flex items-center px-3 sm:px-4 py-2.5 rounded-lg font-medium transition text-sm sm:text-base whitespace-nowrap shrink-0"
        :class="isDashboard ? 'bg-scarlet-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'"
      >
        Dashboard
      </router-link>
      <router-link
        to="/doctor/schedule"
        class="min-h-touch flex items-center px-3 sm:px-4 py-2.5 rounded-lg font-medium transition text-sm sm:text-base whitespace-nowrap shrink-0"
        :class="isSchedule ? 'bg-scarlet-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'"
      >
        Extraction Schedule
      </router-link>
      <router-link
        to="/doctor/users"
        class="min-h-touch flex items-center px-3 sm:px-4 py-2.5 rounded-lg font-medium transition text-sm sm:text-base whitespace-nowrap shrink-0"
        :class="isUsers ? 'bg-scarlet-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'"
      >
        User Management
      </router-link>
      <router-link
        to="/doctor/survey"
        class="min-h-touch flex items-center px-3 sm:px-4 py-2.5 rounded-lg font-medium transition text-sm sm:text-base whitespace-nowrap shrink-0"
        :class="isSurvey ? 'bg-scarlet-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'"
      >
        Survey Responses
      </router-link>
    </div>
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isDashboard = computed(() => route.path === '/doctor' || route.path === '/doctor/')
const isSchedule = computed(() => route.path === '/doctor/schedule')
const isUsers = computed(() => route.path === '/doctor/users')
const isSurvey = computed(() => route.path === '/doctor/survey')
</script>
