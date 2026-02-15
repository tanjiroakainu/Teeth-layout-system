<template>
  <div class="min-h-screen flex flex-col min-w-0 overflow-x-hidden relative bg-slate-900">
    <FloatingTeethParticles />
    <header class="relative z-10 bg-slate-800/95 border-b border-slate-700/80 text-white shadow-lg shadow-black/20 shrink-0 backdrop-blur-sm">
      <div class="container mx-auto px-2 2xs:px-3 xs:px-4 sm:px-5 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
        <router-link
          to="/"
          class="text-xs 2xs:text-sm xs:text-base sm:text-xl font-semibold tracking-tight truncate min-w-0 py-1 break-words-safe max-w-[90vw] sm:max-w-none"
        >
          Dentist Teeth Extraction Reservation System
        </router-link>
        <nav class="flex flex-wrap items-center justify-end sm:justify-start gap-1.5 2xs:gap-2 sm:gap-2 -mx-0.5">
          <router-link
            to="/"
            class="min-h-touch min-w-touch flex items-center justify-center px-3 py-2.5 rounded-lg text-sm sm:text-base hover:bg-scarlet-600/90 transition active:bg-scarlet-600 border border-transparent hover:border-scarlet-500/50"
            active-class="bg-scarlet-600 border-scarlet-500/50"
          >
            Home
          </router-link>
          <template v-if="auth.isAuthenticated">
            <router-link
              v-if="auth.isAdmin"
              to="/doctor"
              class="min-h-touch min-w-touch flex items-center justify-center px-3 py-2.5 rounded-lg text-sm sm:text-base hover:bg-scarlet-600/90 transition active:bg-scarlet-600 border border-transparent hover:border-scarlet-500/50"
              active-class="bg-scarlet-600 border-scarlet-500/50"
            >
              Doctor
            </router-link>
            <router-link
              v-if="auth.isClient"
              to="/client"
              class="min-h-touch min-w-touch flex items-center justify-center px-3 py-2.5 rounded-lg text-sm sm:text-base hover:bg-scarlet-600/90 transition active:bg-scarlet-600 border border-transparent hover:border-scarlet-500/50"
              active-class="bg-scarlet-600 border-scarlet-500/50"
            >
              Client
            </router-link>
            <span class="px-2 py-2 text-slate-300 text-xs sm:text-sm truncate max-w-[100px] xs:max-w-[140px] sm:max-w-none">{{ auth.user?.email }}</span>
            <button
              type="button"
              class="min-h-touch min-w-touch flex items-center justify-center px-3 py-2.5 rounded-lg text-sm sm:text-base hover:bg-scarlet-600/90 transition active:bg-scarlet-600 border border-transparent hover:border-scarlet-500/50"
              @click="logout"
            >
              Logout
            </button>
          </template>
          <template v-else>
            <router-link
              to="/login"
              class="min-h-touch min-w-touch flex items-center justify-center px-3 py-2.5 rounded-lg text-sm sm:text-base hover:bg-scarlet-600/90 transition active:bg-scarlet-600 border border-transparent hover:border-scarlet-500/50"
              active-class="bg-scarlet-600 border-scarlet-500/50"
            >
              Login
            </router-link>
            <router-link
              to="/register"
              class="min-h-touch min-w-touch flex items-center justify-center px-3 py-2.5 rounded-lg text-sm sm:text-base hover:bg-scarlet-600/90 transition active:bg-scarlet-600 border border-transparent hover:border-scarlet-500/50"
              active-class="bg-scarlet-600 border-scarlet-500/50"
            >
              Register
            </router-link>
          </template>
        </nav>
      </div>
    </header>
    <main class="relative z-10 flex-1 container mx-auto px-2 2xs:px-3 xs:px-4 sm:px-5 py-3 2xs:py-4 sm:py-6 md:py-8 w-full min-w-0 max-w-full overflow-x-hidden">
      <router-view />
    </main>
    <footer class="relative z-10 bg-slate-800/95 border-t border-slate-700/80 py-3 sm:py-5 text-center px-2 xs:px-3 break-words-safe shrink-0 backdrop-blur-sm">
      <p class="text-slate-400 text-[11px] 2xs:text-xs sm:text-sm mb-2">Dentist Teeth Extraction Reservation System</p>
      <div class="inline-flex flex-col items-center gap-2">
        <p class="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-slate-700/80 border border-scarlet-500/40 text-xs sm:text-sm shadow-lg shadow-scarlet-900/20">
          <span class="text-slate-400">Fullstack Developer</span>
          <span class="font-bold text-scarlet-400 tracking-wide">Raminder Jangao</span>
        </p>
        <p class="text-slate-500 text-[10px] 2xs:text-xs">Built with</p>
        <div class="flex items-center justify-center gap-3 sm:gap-4" aria-label="Tech stack">
          <a href="https://vuejs.org" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-[#42b883] transition-colors" title="Vue.js">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 1.61H14.06L12 5.16 9.94 1.61H0L12 22.39 24 1.61zm-12 16.27L5.16 3.23h4.43L12 9.41l2.41-6.18h4.43L12 17.88z"/></svg>
          </a>
          <a href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-[#3178c6] transition-colors" title="TypeScript">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/></svg>
          </a>
          <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-[#646cff] transition-colors" title="Vite">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.286 10.578c.008.02.008.04.008.06 0 .02 0 .04-.008.06l-2.02 3.48a.15.15 0 0 1-.252.028l-2.52-4.32a.15.15 0 0 1 0-.156l1.32-2.28a.15.15 0 0 1 .252 0l1.172 2.022 1.972-3.394a.15.15 0 0 1 .252 0zm5.328 1.092l-1.32 2.28a.15.15 0 0 0 0 .156l2.52 4.32a.15.15 0 0 0 .252-.028l2.02-3.48a.15.15 0 0 0 0-.06.15.15 0 0 0 0-.06l-2.02-3.48a.15.15 0 0 0-.252-.028l-2.52 4.32a.15.15 0 0 0 0 .156zM12 0L1.755 6.577v10.846L12 24l10.245-6.577V6.577zm0 2.28l8.49 5.453v10.894L12 21.72l-8.49-5.453V7.733z"/></svg>
          </a>
          <a href="https://pinia.vuejs.org" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-[#ffd859] transition-colors" title="Pinia">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-.55 0-1 .45-1 1v2c0 .55.45 1 1 1s1-.45 1-1V1c0-.55-.45-1-1-1zm0 20c-.55 0-1 .45-1 1v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1zm10-10v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM2 12c0-.55-.45-1-1-1s-1 .45-1 1v2c0 .55.45 1 1 1s1-.45 1-1v-2zm16.24-7.24l-1.41 1.41a.996.996 0 1 1-1.41-1.41l1.41-1.41a.996.996 0 1 1 1.41 1.41zM4.93 19.07l-1.41 1.41a.996.996 0 1 1-1.41-1.41l1.41-1.41a.996.996 0 1 1 1.41 1.41zm14.14-14.14L17.66 4.93a.996.996 0 1 1-1.41-1.41l1.41-1.41a.996.996 0 1 1 1.41 1.41zM4.93 4.93L3.52 6.34a.996.996 0 1 1-1.41-1.41l1.41-1.41a.996.996 0 0 1 1.41 1.41zM12 6a6 6 0 0 0-6 6c0 2.21 1.19 4.14 2.95 5.18.59.35 1.06.81 1.41 1.35.35-.54.82-1 1.41-1.35A5.98 5.98 0 0 0 18 12a6 6 0 0 0-6-6z"/></svg>
          </a>
          <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-[#06b6d4] transition-colors" title="Tailwind CSS">
            <svg class="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import FloatingTeethParticles from '@/components/FloatingTeethParticles.vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push('/')
}
</script>
