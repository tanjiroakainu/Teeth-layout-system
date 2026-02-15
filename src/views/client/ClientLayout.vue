<template>
  <div class="w-full min-w-0">
    <div class="flex flex-wrap gap-2 xs:gap-3 sm:gap-4 mb-4 sm:mb-6 border-b border-slate-600 pb-4 overflow-x-auto scroll-touch">
      <router-link
        to="/client"
        class="min-h-touch flex items-center px-3 sm:px-4 py-2.5 rounded-lg font-medium transition text-sm sm:text-base whitespace-nowrap shrink-0"
        :class="isDashboard ? 'bg-scarlet-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'"
      >
        My Appointments
      </router-link>
      <router-link
        to="/client/book"
        class="min-h-touch flex items-center px-3 sm:px-4 py-2.5 rounded-lg font-medium transition text-sm sm:text-base whitespace-nowrap shrink-0"
        :class="isBook ? 'bg-scarlet-600 text-white' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'"
      >
        Book extraction
      </router-link>
    </div>
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isDashboard = computed(() => route.path === '/client' || route.path === '/client/')
const isBook = computed(() => route.path === '/client/book')
</script>
