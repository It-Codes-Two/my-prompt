import { createRouter, createWebHistory } from 'vue-router'
import { getCurrentUser } from 'vuefire'
import { buildLoginRedirect, LANDING_ROUTE } from '@/composables/auth/useAuthRedirect'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: LANDING_ROUTE,
    },
    {
      path: '/community',
      name: 'community',
      component: () => import('@/views/CommunityView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/community/most-used',
      name: 'community-trending',
      component: () => import('@/views/CommunityView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/community/piu-usati',
      redirect: '/community/most-used',
    },
    {
      path: '/community/tag/:tag',
      name: 'community-tag',
      component: () => import('@/views/CommunityView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/community/tag/scrittura',
      redirect: '/community/tag/writing',
    },
    {
      path: '/community/tag/codice',
      redirect: '/community/tag/code',
    },
    {
      path: '/community/tag/produttivita',
      redirect: '/community/tag/productivity',
    },
    {
      path: '/community/tag/studio',
      redirect: '/community/tag/study',
    },
    {
      path: '/p/:slug',
      name: 'community-prompt',
      component: () => import('@/views/CommunityPromptView.vue'),
      meta: { layout: 'public' },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: () => import('@/views/ForgotPasswordView.vue'),
      meta: { guestOnly: true },
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/views/DashboardView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/dashboard/community',
      name: 'dashboard-community',
      component: () => import('@/views/DashboardView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/dashboard/community/most-used',
      name: 'dashboard-community-trending',
      component: () => import('@/views/DashboardView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/dashboard/community/piu-usati',
      redirect: '/dashboard/community/most-used',
    },
    {
      path: '/dashboard/community/tag/:tag',
      name: 'dashboard-community-tag',
      component: () => import('@/views/DashboardView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/dashboard/community/p/:slug',
      name: 'dashboard-community-prompt',
      component: () => import('@/views/DashboardView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/views/SettingsView.vue'),
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach(async to => {
  const currentUser = await getCurrentUser()

  if (to.meta.requiresAuth && !currentUser) {
    return buildLoginRedirect(to.fullPath)
  }

  if (to.meta.guestOnly && currentUser) {
    const fork = to.query.fork
    if (typeof fork === 'string' && fork.trim()) {
      return { path: '/dashboard', query: { fork: fork.trim() } }
    }
    return '/dashboard'
  }

  return true
})

export default router
