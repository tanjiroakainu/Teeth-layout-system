import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type Role = 'admin' | 'client'

export interface User {
  email: string
  role: Role
  name?: string
}

// Predefined accounts for the system
const ADMIN_EMAIL = 'admin@gmail.com'
const ADMIN_PASSWORD = 'admin123'
const CLIENT_EMAIL = 'client@gmail.com'
const CLIENT_PASSWORD = 'client123'

const STORAGE_KEY = 'dentist-reservation-auth'

/** Demo/system accounts for display on Login and Register (inserted admin accounts). */
export function getDemoAccounts(): { role: string; email: string; password: string }[] {
  return [
    { role: 'Admin', email: ADMIN_EMAIL, password: ADMIN_PASSWORD },
    { role: 'Client', email: CLIENT_EMAIL, password: CLIENT_PASSWORD },
  ]
}

function loadStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(loadStoredUser())

  const isAuthenticated = computed(() => user.value !== null)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isClient = computed(() => user.value?.role === 'client')

  function login(email: string, password: string): { ok: boolean; message?: string } {
    const e = email.trim().toLowerCase()
    if (e === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      user.value = { email: ADMIN_EMAIL, role: 'admin', name: 'Admin' }
      persist()
      return { ok: true }
    }
    if (e === CLIENT_EMAIL && password === CLIENT_PASSWORD) {
      user.value = { email: CLIENT_EMAIL, role: 'client', name: 'Client' }
      persist()
      return { ok: true }
    }
    // Check registered users (stored in localStorage)
    const registered = getRegisteredUsers()
    const found = registered.find((u) => u.email.toLowerCase() === e && u.password === password)
    if (found) {
      user.value = { email: found.email, role: 'client', name: found.name }
      persist()
      return { ok: true }
    }
    return { ok: false, message: 'Invalid email or password.' }
  }

  function register(name: string, email: string, password: string): { ok: boolean; message?: string } {
    const e = email.trim().toLowerCase()
    if (!name.trim()) return { ok: false, message: 'Name is required.' }
    if (!e) return { ok: false, message: 'Email is required.' }
    if (password.length < 6) return { ok: false, message: 'Password must be at least 6 characters.' }
    if (e === ADMIN_EMAIL || e === CLIENT_EMAIL) {
      return { ok: false, message: 'This email is reserved.' }
    }
    const registered = getRegisteredUsers()
    if (registered.some((u) => u.email.toLowerCase() === e)) {
      return { ok: false, message: 'Email already registered.' }
    }
    registered.push({ name: name.trim(), email: e, password })
    localStorage.setItem('dentist-reservation-users', JSON.stringify(registered))
    user.value = { email: e, role: 'client', name: name.trim() }
    persist()
    return { ok: true }
  }

  function getRegisteredUsers(): { name: string; email: string; password: string }[] {
    try {
      const raw = localStorage.getItem('dentist-reservation-users')
      if (!raw) return []
      return JSON.parse(raw)
    } catch {
      return []
    }
  }

  /** For admin: list all users (system + registered) without exposing passwords. */
  function getUsersForAdmin(): { name: string; email: string; role: Role; type: 'system' | 'registered' }[] {
    const system: { name: string; email: string; role: Role; type: 'system' | 'registered' }[] = [
      { name: 'Admin', email: ADMIN_EMAIL, role: 'admin', type: 'system' },
      { name: 'Client', email: CLIENT_EMAIL, role: 'client', type: 'system' },
    ]
    const registered = getRegisteredUsers().map((u) => ({
      name: u.name,
      email: u.email,
      role: 'client' as Role,
      type: 'registered' as const,
    }))
    return [...system, ...registered]
  }

  /** Admin only: remove a registered user (cannot remove system users). */
  function removeRegisteredUser(email: string): boolean {
    const e = email.trim().toLowerCase()
    if (e === ADMIN_EMAIL || e === CLIENT_EMAIL) return false
    const registered = getRegisteredUsers().filter((u) => u.email.toLowerCase() !== e)
    if (registered.length === getRegisteredUsers().length) return false
    localStorage.setItem('dentist-reservation-users', JSON.stringify(registered))
    return true
  }

  function persist() {
    if (user.value) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user.value))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  function logout() {
    user.value = null
    persist()
  }

  return {
    user,
    isAuthenticated,
    isAdmin,
    isClient,
    login,
    register,
    logout,
    getUsersForAdmin,
    removeRegisteredUser,
  }
})
