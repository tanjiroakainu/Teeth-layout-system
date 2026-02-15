<template>
  <div class="max-w-md mx-auto w-full min-w-0">
    <h1 class="responsive-heading font-bold text-slate-100 mb-2">Login</h1>
    <p class="text-slate-400 mb-4 sm:mb-6 text-sm sm:text-base">
      Sign in to the Dentist Teeth Extraction Reservation System.
    </p>
    <form class="bg-slate-800 rounded-xl border border-slate-600 shadow-xl shadow-black/30 p-4 xs:p-5 sm:p-6 space-y-4 min-w-0" @submit.prevent="onSubmit">
      <div v-if="message" class="p-3 rounded-lg text-sm" :class="isError ? 'bg-red-900/50 text-red-300' : 'bg-scarlet-900/50 text-scarlet-300'">
        {{ message }}
      </div>
      <div>
        <label for="email" class="block text-sm font-medium text-slate-300 mb-1">Email</label>
        <input
          id="email"
          v-model="email"
          type="email"
          required
          class="w-full min-h-touch px-3 py-2.5 border border-slate-600 bg-slate-900/50 rounded-lg focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 text-base"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label for="password" class="block text-sm font-medium text-slate-300 mb-1">Password</label>
        <input
          id="password"
          v-model="password"
          type="password"
          required
          class="w-full min-h-touch px-3 py-2.5 border border-slate-600 bg-slate-900/50 rounded-lg focus:ring-2 focus:ring-scarlet-500 focus:border-scarlet-500 text-base"
          placeholder="••••••••"
        />
      </div>
      <button
        type="submit"
        class="w-full min-h-touch px-4 py-3 bg-scarlet-600 text-white rounded-lg hover:bg-scarlet-700 transition font-medium"
      >
        Sign in
      </button>
    </form>
    <p class="mt-4 text-center text-slate-400 text-sm">
      Don't have an account?
      <router-link to="/register" class="text-scarlet-600 font-medium hover:underline">Register</router-link>
    </p>
    <div class="mt-6 sm:mt-8 p-3 sm:p-4 bg-slate-800 rounded-xl border border-slate-600 text-xs sm:text-sm text-slate-300 overflow-x-auto">
      <p class="font-semibold text-slate-100 mb-2">Account login (inserted admin accounts):</p>
      <p
        v-for="acc in demoAccounts"
        :key="acc.email"
        class="break-all mb-1 last:mb-0"
      >
        <strong>{{ acc.role }}:</strong> {{ acc.email }} / {{ acc.password }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore, getDemoAccounts } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()
const demoAccounts = getDemoAccounts()

const email = ref('')
const password = ref('')
const message = ref('')
const isError = ref(false)

function onSubmit() {
  message.value = ''
  const result = auth.login(email.value, password.value)
  if (result.ok) {
    isError.value = false
    message.value = 'Login successful.'
    const redirect = (router.currentRoute.value.query.redirect as string) || (auth.isAdmin ? '/doctor' : '/client')
    router.push(redirect)
  } else {
    isError.value = true
    message.value = result.message ?? 'Login failed.'
  }
}
</script>
