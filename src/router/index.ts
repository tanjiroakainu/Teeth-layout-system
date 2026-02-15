import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { useAuthStore } from '@/stores/auth'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: AppLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/HomeView.vue'),
        meta: { title: 'Dentist Teeth Extraction Reservation System', guestOnly: true },
      },
      {
        path: 'login',
        name: 'Login',
        component: () => import('@/views/LoginView.vue'),
        meta: { title: 'Login', guestOnly: true },
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('@/views/RegisterView.vue'),
        meta: { title: 'Register', guestOnly: true },
      },
      // Doctor/Admin area
      {
        path: 'doctor',
        name: 'Doctor',
        component: () => import('@/views/doctor/DoctorLayout.vue'),
        meta: { title: 'Doctor Dashboard', requiresAuth: true, role: 'admin' },
        children: [
          {
            path: '',
            name: 'DoctorDashboard',
            component: () => import('@/views/doctor/DoctorDashboard.vue'),
            meta: { title: 'Doctor Dashboard' },
          },
          {
            path: 'schedule',
            name: 'DoctorSchedule',
            component: () => import('@/views/doctor/DoctorSchedule.vue'),
            meta: { title: 'Extraction Schedule' },
          },
          {
            path: 'users',
            name: 'DoctorUserManagement',
            component: () => import('@/views/doctor/UserManagement.vue'),
            meta: { title: 'User Management' },
          },
          {
            path: 'survey',
            name: 'DoctorSurveyResponses',
            component: () => import('@/views/doctor/SurveyResponses.vue'),
            meta: { title: 'Survey Responses' },
          },
        ],
      },
      // Client area
      {
        path: 'client',
        name: 'Client',
        component: () => import('@/views/client/ClientLayout.vue'),
        meta: { title: 'Client Portal', requiresAuth: true, role: 'client' },
        children: [
          {
            path: '',
            name: 'ClientDashboard',
            component: () => import('@/views/client/ClientDashboard.vue'),
            meta: { title: 'My Appointments' },
          },
          {
            path: 'book',
            name: 'BookExtraction',
            component: () => import('@/views/client/BookExtraction.vue'),
            meta: { title: 'Book Teeth Extraction' },
          },
        ],
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, _from, next) => {
  const title = (to.meta?.title as string) ?? 'Dentist Teeth Extraction Reservation System'
  document.title = title

  const auth = useAuthStore()
  const requiresAuth = to.meta.requiresAuth === true
  const guestOnly = to.meta.guestOnly === true
  const requiredRole = to.meta.role as 'admin' | 'client' | undefined

  if (guestOnly && auth.isAuthenticated) {
    const redirect = auth.isAdmin ? '/doctor' : '/client'
    next(redirect)
    return
  }

  if (requiresAuth && !auth.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }

  if (requiresAuth && requiredRole) {
    if (requiredRole === 'admin' && !auth.isAdmin) {
      next('/client')
      return
    }
    if (requiredRole === 'client') {
      if (auth.isAdmin) {
        next('/doctor')
        return
      }
      if (!auth.isClient) {
        next('/doctor')
        return
      }
    }
  }

  next()
})

export default router
