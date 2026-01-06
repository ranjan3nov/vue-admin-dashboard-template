import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../layouts/AppLayout.vue'),
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('../pages/DashboardView.vue'),
          meta: { title: 'Dashboard' }
        },
        {
          path: 'users',
          name: 'users',
          component: () => import('../pages/User/Index.vue'),
          meta: { title: 'Users' }
        },
        {
          path: 'users/advanced',
          name: 'users-advanced',
          component: () => import('../pages/User/AdvancedIndex.vue'),
          meta: { title: 'Advanced Users List' }
        },
        {
          path: 'sales/invoices',
          name: 'sales-invoices',
          component: () => import('../pages/Sales/index.vue'),
          meta: { title: 'Sales Invoices' }
        },
        {
          path: 'profile',
          name: 'profile',
          component: () => import('../pages/ProfileView.vue'),
          meta: { title: 'Profile' }
        }
      ]
    },
    {
      path: '/auth',
      component: () => import('../layouts/AuthLayout.vue'),
      children: [
        {
          path: 'signin',
          name: 'signin',
          component: () => import('../pages/auth/SignInView.vue'),
          meta: { title: 'Sign In' }
        },
        {
          path: 'lockscreen',
          name: 'lockscreen',
          component: () => import('../pages/auth/LockScreenView.vue'),
          meta: { title: 'Lock Screen' }
        },
        {
          path: 'password-reset',
          name: 'password-reset',
          component: () => import('../pages/auth/PasswordResetView.vue'),
          meta: { title: 'Password Reset' }
        }
      ]
    },
    {
      path: '/errors',
      component: () => import('../layouts/AuthLayout.vue'),
      children: [
        {
          path: '404',
          name: 'not-found',
          component: () => import('../pages/errors/NotFoundView.vue'),
          meta: { title: '404 - Page Not Found' }
        },
        {
          path: '500',
          name: 'server-error',
          component: () => import('../pages/errors/ServerErrorView.vue'),
          meta: { title: '500 - Server Error' }
        },
        {
          path: 'offline',
          name: 'offline',
          component: () => import('../pages/errors/OfflineView.vue'),
          meta: { title: 'Offline' }
        }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/errors/404'
    }
  ]
})

// Update document title
router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | Comprog` : 'Comprog'
})

// Navigation Guard
import { useAuthStore } from '@/stores/authStore'

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const publicPages = ['/auth/signin', '/auth/lockscreen', '/auth/password-reset', '/errors/404', '/errors/500', '/errors/offline']
  const authRequired = !publicPages.includes(to.path) && !to.path.startsWith('/errors')

  if (authRequired && !authStore.isAuthenticated) {
    return next('/auth/signin')
  }

  // Redirect to dashboard if already logged in and trying to access signin
  if (to.path === '/auth/signin' && authStore.isAuthenticated) {
    return next('/')
  }

  next()
})

export default router
