import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../components/layout/AppLayout.vue'),
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('../views/DashboardView.vue'),
          meta: { title: 'Dashboard' }
        },
        {
          path: 'users',
          name: 'users',
          component: () => import('../views/UsersView.vue'),
          meta: { title: 'Users' }
        },
        {
          path: 'profile',
          name: 'profile',
          component: () => import('../views/ProfileView.vue'),
          meta: { title: 'Profile' }
        }
      ]
    },
    {
      path: '/auth',
      component: () => import('../components/layout/AuthLayout.vue'),
      children: [
        {
          path: 'signin',
          name: 'signin',
          component: () => import('../views/auth/SignInView.vue'),
          meta: { title: 'Sign In' }
        },
        {
          path: 'lockscreen',
          name: 'lockscreen',
          component: () => import('../views/auth/LockScreenView.vue'),
          meta: { title: 'Lock Screen' }
        },
        {
          path: 'password-reset',
          name: 'password-reset',
          component: () => import('../views/auth/PasswordResetView.vue'),
          meta: { title: 'Password Reset' }
        }
      ]
    },
    {
      path: '/errors',
      component: () => import('../components/layout/AuthLayout.vue'),
      children: [
        {
          path: '404',
          name: 'not-found',
          component: () => import('../views/errors/NotFoundView.vue'),
          meta: { title: '404 - Page Not Found' }
        },
        {
          path: '500',
          name: 'server-error',
          component: () => import('../views/errors/ServerErrorView.vue'),
          meta: { title: '500 - Server Error' }
        },
        {
          path: 'offline',
          name: 'offline',
          component: () => import('../views/errors/OfflineView.vue'),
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

export default router
