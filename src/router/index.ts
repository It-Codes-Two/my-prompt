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

    // --- Public community (URL canonici, indicizzabili) ---
    {
      path: '/community',
      name: 'dashboard-community',
      component: () => import('@/views/DashboardView.vue'),
    },
    {
      path: '/community/tag/:tag',
      name: 'dashboard-community-tag',
      component: () => import('@/views/DashboardView.vue'),
    },
    {
      path: '/p/:slug',
      name: 'dashboard-community-prompt',
      component: () => import('@/views/DashboardView.vue'),
    },

    // Alias tag localizzati (IT) → tag canonici (EN)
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
      path: '/community/most-used',
      redirect: '/community',
    },
    {
      path: '/community/piu-usati',
      redirect: '/community',
    },

    // Back-compat: vecchi URL /dashboard/community/* → canonici puliti
    {
      path: '/dashboard/community',
      redirect: '/community',
    },
    {
      path: '/dashboard/community/most-used',
      redirect: '/community',
    },
    {
      path: '/dashboard/community/piu-usati',
      redirect: '/community',
    },
    {
      path: '/dashboard/community/tag/:tag',
      redirect: (to) => `/community/tag/${to.params.tag}`,
    },
    {
      path: '/dashboard/community/p/:slug',
      redirect: (to) => `/p/${to.params.slug}`,
    },

    // --- Profilo autore pubblico ---
    {
      path: '/u/:uid',
      name: 'author-profile',
      component: () => import('@/views/AuthorProfileView.vue'),
    },

    // --- Condivisione diretta (link privato) ---
    {
      path: '/share/:token',
      name: 'shared-prompt',
      component: () => import('@/views/SharedPromptView.vue'),
    },

    // --- Pagine legali (pubbliche) ---
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('@/views/PrivacyView.vue'),
    },
    {
      path: '/terms',
      name: 'terms',
      component: () => import('@/views/TermsView.vue'),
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
    // Handler dei link nelle email Firebase (reset password). L'action URL del
    // template email in Console va puntato a https://app.myprompt.dev/auth/action.
    // Niente guestOnly: anche un utente loggato può arrivarci dal link email.
    {
      path: '/auth/action',
      name: 'auth-action',
      component: () => import('@/views/ResetPasswordView.vue'),
      beforeEnter: to => (to.query.mode === 'resetPassword' ? true : { name: 'login' }),
    },
    {
      path: '/dashboard',
      name: 'dashboard',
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
