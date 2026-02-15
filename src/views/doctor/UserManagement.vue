<template>
  <div class="w-full min-w-0">
    <h1 class="responsive-heading-lg font-bold text-slate-100 mb-2 2xs:mb-3 sm:mb-4">User Management</h1>
    <p class="text-slate-400 mb-2 sm:mb-3 text-xs 2xs:text-sm sm:text-base">
      View and manage system and registered users. Selected teeth are from each user's appointments. System accounts cannot be removed.
    </p>
    <p class="text-slate-500 text-xs sm:text-sm mb-4 sm:mb-6">
      {{ users.length }} total ({{ systemCount }} system, {{ registeredCount }} registered)
    </p>

    <!-- Card layout for small screens -->
    <div class="block sm:hidden space-y-3">
      <div
        v-for="u in users"
        :key="u.email"
        class="bg-slate-800/90 rounded-xl border border-slate-600 shadow-lg shadow-black/20 p-4 xs:p-5 shadow-sm min-w-0"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="font-semibold text-slate-100 text-sm">{{ u.name || u.email }}</span>
          <span
            class="px-2 py-1 rounded text-xs font-medium shrink-0"
            :class="u.role === 'admin' ? 'bg-scarlet-900/60 text-scarlet-300' : 'bg-slate-700 text-slate-200'"
          >
            {{ u.role }}
          </span>
        </div>
        <p class="text-slate-400 text-xs break-all mb-2">{{ u.email }}</p>
        <div v-if="teethByUser[u.email]" class="flex flex-wrap gap-1 mb-2">
          <span
            v-for="t in (teethByUser[u.email].urgent || [])"
            :key="`${u.email}-urgent-${t}`"
            class="px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800"
            title="Urgent"
          >
            #{{ t }}
          </span>
          <span
            v-for="t in selectedOnly(teethByUser[u.email])"
            :key="`${u.email}-sel-${t}`"
            class="px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800"
          >
            #{{ t }}
          </span>
          <span v-if="!(teethByUser[u.email].selected?.length) && !(teethByUser[u.email].urgent?.length)" class="text-slate-400 text-xs">No teeth in appointments</span>
        </div>
        <div class="flex items-center justify-between gap-2">
          <span
            class="px-2 py-0.5 rounded text-xs"
            :class="u.type === 'system' ? 'bg-amber-900/50 text-amber-300' : 'bg-slate-700 text-slate-400'"
          >
            {{ u.type }}
          </span>
          <button
            v-if="u.type === 'registered'"
            type="button"
            class="min-h-touch flex items-center px-3 py-2 text-red-600 hover:text-red-700 text-xs font-medium rounded-lg hover:bg-red-50 transition"
            @click="confirmRemove(u)"
          >
            Remove
          </button>
        </div>
      </div>
    </div>

    <!-- Table for sm and up -->
    <div class="hidden sm:block bg-slate-800/90 rounded-xl border border-slate-600 shadow-lg shadow-black/20 overflow-hidden">
      <div class="overflow-x-auto scroll-touch">
        <table class="w-full text-left min-w-[640px]">
          <thead class="bg-slate-700/80 border-b border-slate-600">
            <tr>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Name</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Email</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Selected teeth</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Role</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Type</th>
              <th class="px-3 sm:px-4 py-2 sm:py-3 font-semibold text-slate-100 text-sm sm:text-base">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="u in users"
              :key="u.email"
              class="border-b border-slate-600 hover:bg-slate-700/50"
            >
              <td class="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base font-medium">{{ u.name || '—' }}</td>
              <td class="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base">{{ u.email }}</td>
              <td class="px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base">
                <div v-if="teethByUser[u.email]" class="flex flex-wrap gap-1">
                  <span
                    v-for="t in (teethByUser[u.email].urgent || [])"
                    :key="`${u.email}-urgent-${t}`"
                    class="px-1.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800"
                    title="Urgent"
                  >
                    #{{ t }}
                  </span>
                  <span
                    v-for="t in selectedOnly(teethByUser[u.email])"
                    :key="`${u.email}-sel-${t}`"
                    class="px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800"
                  >
                    #{{ t }}
                  </span>
                  <span v-if="!(teethByUser[u.email].selected?.length) && !(teethByUser[u.email].urgent?.length)" class="text-slate-400 text-xs">—</span>
                </div>
              </td>
              <td class="px-3 sm:px-4 py-2 sm:py-3">
                <span
                  class="px-2 py-1 rounded text-xs sm:text-sm font-medium"
                  :class="u.role === 'admin' ? 'bg-scarlet-900/60 text-scarlet-300' : 'bg-slate-700 text-slate-200'"
                >
                  {{ u.role }}
                </span>
              </td>
              <td class="px-3 sm:px-4 py-2 sm:py-3">
                <span
                  class="px-2 py-1 rounded text-xs font-medium"
                  :class="u.type === 'system' ? 'bg-amber-900/50 text-amber-300' : 'bg-slate-700 text-slate-400'"
                >
                  {{ u.type }}
                </span>
              </td>
              <td class="px-3 sm:px-4 py-2 sm:py-3">
                <button
                  v-if="u.type === 'registered'"
                  type="button"
                  class="text-red-600 hover:text-red-700 text-sm font-medium"
                  @click="confirmRemove(u)"
                >
                  Remove
                </button>
                <span v-else class="text-slate-400 text-sm">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <p v-if="users.length === 0" class="text-slate-500 text-sm py-4">No users found.</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useAppointmentsStore } from '@/stores/appointments'

const auth = useAuthStore()
const appointments = useAppointmentsStore()
const users = computed(() => auth.getUsersForAdmin())

const teethByUser = computed(() => {
  const map: Record<string, { selected: number[]; urgent: number[] }> = {}
  for (const u of users.value) {
    map[u.email] = appointments.getTeethSummaryByEmail(u.email)
  }
  return map
})

const systemCount = computed(() => users.value.filter((u) => u.type === 'system').length)
const registeredCount = computed(() => users.value.filter((u) => u.type === 'registered').length)

function selectedOnly(summary: { selected?: number[]; urgent?: number[] }): number[] {
  const selected = summary?.selected ?? []
  const urgent = summary?.urgent ?? []
  return selected.filter((t) => !urgent.includes(t))
}

function confirmRemove(u: { name: string; email: string; type: string }) {
  if (u.type !== 'registered') return
  if (!confirm(`Remove user "${u.name || u.email}"? They will no longer be able to sign in.`)) return
  const removed = auth.removeRegisteredUser(u.email)
  if (!removed) alert('Could not remove user.')
}
</script>
