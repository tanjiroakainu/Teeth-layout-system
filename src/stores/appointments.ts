import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type AppointmentStatus = 'Confirmed' | 'Pending' | 'Rejected'

export interface AppointmentRecord {
  id: number
  date: string // YYYY-MM-DD
  time: string // HH:00
  patient: string
  patientEmail: string
  notes: string
  status: AppointmentStatus
  selectedTeeth?: number[] // Teeth numbers selected (green)
  urgentTeeth?: number[] // Teeth numbers marked urgent (red)
}

const STORAGE_KEY = 'dentist-reservation-appointments'

function formatDisplayDate(dateStr: string, timeStr: string): string {
  const d = new Date(dateStr + 'T' + timeStr)
  if (isNaN(d.getTime())) return `${dateStr} ${timeStr}`
  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }
  return d.toLocaleDateString('en-US', options)
}

/** Seed data inserted into the system */
const SEED_APPOINTMENTS: Omit<AppointmentRecord, 'id'>[] = [
  { date: '2025-02-10', time: '09:00', patient: 'John Doe', patientEmail: 'client@gmail.com', notes: 'Upper molar', status: 'Confirmed', selectedTeeth: [3], urgentTeeth: [] },
  { date: '2025-02-10', time: '10:30', patient: 'Jane Smith', patientEmail: 'jane@example.com', notes: 'Wisdom tooth', status: 'Pending', selectedTeeth: [1, 16], urgentTeeth: [1] },
  { date: '2025-02-10', time: '14:00', patient: 'Bob Wilson', patientEmail: 'bob@example.com', notes: 'Lower premolar', status: 'Confirmed', selectedTeeth: [20, 21], urgentTeeth: [] },
  { date: '2025-02-11', time: '09:00', patient: 'Alice Brown', patientEmail: 'alice@example.com', notes: 'Upper left molar', status: 'Confirmed', selectedTeeth: [14], urgentTeeth: [] },
  { date: '2025-02-11', time: '11:00', patient: 'Client', patientEmail: 'client@gmail.com', notes: 'Wisdom tooth extraction', status: 'Confirmed', selectedTeeth: [1, 16], urgentTeeth: [] },
  { date: '2025-02-12', time: '14:00', patient: 'Client', patientEmail: 'client@gmail.com', notes: 'Follow-up check', status: 'Pending', selectedTeeth: [], urgentTeeth: [] },
  { date: '2025-02-13', time: '10:00', patient: 'John Doe', patientEmail: 'client@gmail.com', notes: 'Lower wisdom tooth', status: 'Pending', selectedTeeth: [17, 32], urgentTeeth: [17] },
  { date: '2025-02-14', time: '15:00', patient: 'Mary Lee', patientEmail: 'mary@example.com', notes: 'Extraction consult', status: 'Confirmed', selectedTeeth: [8, 9], urgentTeeth: [] },
  { date: '2025-02-15', time: '10:00', patient: 'Client', patientEmail: 'client@gmail.com', notes: 'Wisdom tooth extraction', status: 'Confirmed', selectedTeeth: [32], urgentTeeth: [] },
  { date: '2025-02-16', time: '14:30', patient: 'Client', patientEmail: 'client@gmail.com', notes: 'Follow-up check', status: 'Pending', selectedTeeth: [], urgentTeeth: [] },
]

function loadStored(): AppointmentRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as AppointmentRecord[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function seedIfEmpty(): AppointmentRecord[] {
  const stored = loadStored()
  if (stored.length > 0) return stored
  const withIds: AppointmentRecord[] = SEED_APPOINTMENTS.map((a, i) => ({ ...a, id: i + 1 }))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(withIds))
  return withIds
}

export const useAppointmentsStore = defineStore('appointments', () => {
  const items = ref<AppointmentRecord[]>(seedIfEmpty())

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  const all = computed(() => [...items.value].sort((a, b) => {
    const da = a.date + a.time
    const db = b.date + b.time
    return da.localeCompare(db)
  }))

  function getByClientEmail(email: string) {
    const e = email?.trim().toLowerCase()
    if (!e) return []
    return all.value.filter((a) => a.patientEmail.toLowerCase() === e)
  }

  const today = computed(() => {
    const todayStr = new Date().toISOString().slice(0, 10)
    return items.value.filter((a) => a.date === todayStr).length
  })

  const thisWeek = computed(() => {
    const now = new Date()
    const start = new Date(now)
    start.setHours(0, 0, 0, 0)
    const end = new Date(now)
    end.setDate(end.getDate() + 7)
    end.setHours(23, 59, 59, 999)
    return items.value.filter((a) => {
      const d = new Date(a.date + 'T' + a.time)
      return d >= start && d <= end
    }).length
  })

  const pendingCount = computed(() => items.value.filter((a) => a.status === 'Pending').length)

  /** Get appointments count per day for last 7 days */
  function getLast7DaysData(): { labels: string[]; values: number[] } {
    const labels: string[] = []
    const values: number[] = []
    const today = new Date()
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().slice(0, 10)
      const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      labels.push(dayLabel)
      values.push(items.value.filter((a) => a.date === dateStr).length)
    }
    return { labels, values }
  }

  /** Get status breakdown */
  function getStatusBreakdown(): { labels: string[]; values: number[] } {
    return {
      labels: ['Confirmed', 'Pending', 'Rejected'],
      values: [
        items.value.filter((a) => a.status === 'Confirmed').length,
        items.value.filter((a) => a.status === 'Pending').length,
        items.value.filter((a) => a.status === 'Rejected').length,
      ],
    }
  }

  /** Get client appointments per day for last 7 days */
  function getClientLast7DaysData(email: string): { labels: string[]; values: number[] } {
    const labels: string[] = []
    const values: number[] = []
    const e = email?.trim().toLowerCase()
    if (!e) return { labels, values }
    const clientAppointments = items.value.filter((a) => a.patientEmail.toLowerCase() === e)
    const today = new Date()
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().slice(0, 10)
      const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      labels.push(dayLabel)
      values.push(clientAppointments.filter((a) => a.date === dateStr).length)
    }
    return { labels, values }
  }

  /** Get client status breakdown */
  function getClientStatusBreakdown(email: string): { labels: string[]; values: number[] } {
    const e = email?.trim().toLowerCase()
    if (!e) return { labels: ['Confirmed', 'Pending', 'Rejected'], values: [0, 0, 0] }
    const clientAppointments = items.value.filter((a) => a.patientEmail.toLowerCase() === e)
    return {
      labels: ['Confirmed', 'Pending', 'Rejected'],
      values: [
        clientAppointments.filter((a) => a.status === 'Confirmed').length,
        clientAppointments.filter((a) => a.status === 'Pending').length,
        clientAppointments.filter((a) => a.status === 'Rejected').length,
      ],
    }
  }

  /** Get aggregated selected teeth for a user (from all their appointments). */
  function getTeethSummaryByEmail(email: string): { selected: number[]; urgent: number[] } {
    const e = email?.trim().toLowerCase()
    if (!e) return { selected: [], urgent: [] }
    const userAppointments = items.value.filter((a) => a.patientEmail.toLowerCase() === e)
    const selectedSet = new Set<number>()
    const urgentSet = new Set<number>()
    for (const apt of userAppointments) {
      for (const t of apt.urgentTeeth ?? []) {
        urgentSet.add(t)
        selectedSet.add(t)
      }
      for (const t of apt.selectedTeeth ?? []) {
        selectedSet.add(t)
      }
    }
    const selected = [...selectedSet].sort((a, b) => a - b)
    const urgent = [...urgentSet].sort((a, b) => a - b)
    return { selected, urgent }
  }

  function add(record: Omit<AppointmentRecord, 'id'>): AppointmentRecord {
    const maxId = items.value.length ? Math.max(...items.value.map((a) => a.id)) : 0
    const newItem: AppointmentRecord = { ...record, id: maxId + 1 }
    items.value = [...items.value, newItem]
    persist()
    return newItem
  }

  function setStatus(id: number, status: AppointmentStatus): boolean {
    const index = items.value.findIndex((a) => a.id === id)
    if (index === -1) return false
    items.value = items.value.map((a) => (a.id === id ? { ...a, status } : a))
    persist()
    return true
  }

  function formatDatetime(record: AppointmentRecord): string {
    return formatDisplayDate(record.date, record.time)
  }

  function formatTeeth(record: AppointmentRecord): string {
    const selected = record.selectedTeeth || []
    const urgent = record.urgentTeeth || []
    if (selected.length === 0 && urgent.length === 0) return '—'
    const parts: string[] = []
    if (urgent.length > 0) {
      parts.push(`#${urgent.join(', #')} (urgent)`)
    }
    const regular = selected.filter((t) => !urgent.includes(t))
    if (regular.length > 0) {
      parts.push(`#${regular.join(', #')}`)
    }
    return parts.join('; ') || '—'
  }

  return {
    items,
    all,
    getByClientEmail,
    today,
    thisWeek,
    pendingCount,
    add,
    setStatus,
    formatDatetime,
    formatTeeth,
    getLast7DaysData,
    getStatusBreakdown,
    getClientLast7DaysData,
    getClientStatusBreakdown,
    getTeethSummaryByEmail,
    persist,
  }
})
