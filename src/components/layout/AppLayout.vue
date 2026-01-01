<template>
  <div class="cp-layout-wrapper">
    <!-- Menu Overlay for Mobile -->
    <div class="cp-menu-overlay" :class="{ show: !sidebarStore.isCollapsed }" @click="sidebarStore.collapse"></div>

    <!-- Dual Sidebar Container -->
    <div class="cp-app-menu">
      <!-- Primary Sidebar (Icons) -->
      <div class="cp-primary-sidebar">
        <div class="cp-brand-logo">
          <i class="ri-command-line"></i>
        </div>
        <nav>
          <router-link to="/" class="cp-nav-icon-link" title="Dashboard" @click="handleIconClick(null)">
            <i class="ri-dashboard-2-line"></i>
          </router-link>
          <div class="cp-nav-icon-link" :class="{ active: sidebarStore.activeMenu === 'pages' }" 
               @click="handleIconClick('pages')" title="Pages">
            <i class="ri-pages-line"></i>
          </div>
        </nav>
      </div>

      <!-- Secondary Sidebar (Menu) -->
      <div class="cp-secondary-sidebar" :class="{ show: sidebarStore.activeMenu }">
        <div v-if="sidebarStore.activeMenu === 'pages'" class="cp-submenu-content">
          <div class="cp-submenu-title" style="font-size: 16px; margin-bottom: 20px;">Pages</div>
          
          <div class="cp-submenu-title" style="font-size: 13px; text-transform: none; font-weight: 600;">Management</div>
          <ul class="cp-submenu-list">
            <li><router-link to="/users" class="cp-submenu-link" active-class="active">Users</router-link></li>
            <li><router-link to="/profile" class="cp-submenu-link" active-class="active">Profile</router-link></li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="cp-main-content">
      <!-- Topbar -->
      <header class="cp-page-topbar">
        <div class="cp-topbar-left">
          <button v-if="showHamburger" class="cp-topbar-btn" @click="toggleSidebar">
            <i :class="sidebarStore.activeMenu ? 'ri-close-line' : 'ri-menu-2-fill'"></i>
          </button>
        </div>

        <div class="cp-topbar-center">
          <div class="cp-search-box-wrapper" @click="searchVisible = true">
            <i class="ri-search-line cp-search-icon-overlay"></i>
            <input type="text" placeholder="Search..." readonly style="cursor: pointer;">
          </div>
        </div>

        <div class="cp-topbar-right">
          <button class="cp-topbar-btn" @click="themeStore.cycleTheme" title="Cycle Theme">
            <i :class="themeIcon"></i>
          </button>

          <button class="cp-topbar-btn" @click="toggleFullscreen" title="Toggle Fullscreen">
            <i class="ri-fullscreen-line"></i>
          </button>

          <div class="cp-user-dropdown">
            <div class="cp-user-trigger" @click="showUserMenu = !showUserMenu">
              <div class="cp-user-avatar-circle">
                <i class="ri-user-3-line"></i>
              </div>
              <div style="text-align: left; line-height: 1.2;">
                <span style="font-size:13px; font-weight:600; color:var(--text-primary); display: block;">Admin</span>
                <span style="font-size:11px; color:var(--text-muted); display: block;">Founder</span>
              </div>
            </div>

            <div class="cp-dropdown-menu" :class="{ show: showUserMenu }">
              <div class="cp-dropdown-header">
                <h6 style="margin:0; font-size:13px; color:var(--text-primary);">Welcome Admin!</h6>
              </div>
              <router-link to="/profile" class="cp-dropdown-item" @click="showUserMenu = false">
                <i class="ri-user-line"></i> Profile
              </router-link>
              <a href="#" class="cp-dropdown-item"><i class="ri-settings-2-line"></i> Settings</a>
              <div style="border-top:1px solid var(--border-color); margin: 4px 0;"></div>
              <a href="#" class="cp-dropdown-item"><i class="ri-logout-box-r-line"></i> Logout</a>
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <div class="cp-page-content">
        <router-view />
      </div>
    </div>

    <!-- Global Search Modal -->
    <Dialog v-model:visible="searchVisible" modal :showHeader="false" :style="{ width: '50vw' }" :breakpoints="{ '960px': '75vw', '641px': '100vw' }">
      <div class="p-4">
        <div class="flex align-items-center border-bottom-1 pb-2 mb-4 surface-border">
          <i class="pi pi-search text-xl mr-3 text-500"></i>
          <InputText v-model="searchQuery" placeholder="Search..." class="w-full border-none shadow-none text-lg" autofocus autocomplete="off" @keydown.esc="searchVisible = false" />
          <Button icon="pi pi-times" text rounded severity="secondary" @click="searchVisible = false" />
        </div>
        
        <div v-if="searchQuery" class="search-results">
          <h6 class="text-sm font-semibold text-500 mb-2">Results</h6>
          <ul class="list-none p-0 m-0">
            <li v-for="item in filteredResults" :key="item.label" class="p-2 hover:surface-hover border-round cursor-pointer flex align-items-center" @click="navigateTo(item.to)">
              <i :class="[item.icon, 'mr-3 text-600']"></i>
              <span>{{ item.label }}</span>
            </li>
            <li v-if="filteredResults.length === 0" class="text-500 italic p-2">No results found</li>
          </ul>
        </div>
        <div v-else>
           <h6 class="text-sm font-semibold text-500 mb-2">Recent Pages</h6>
           <div class="flex flex-wrap gap-2">
             <Tag value="Users" severity="info" class="cursor-pointer" @click="navigateTo('/users')" />
             <Tag value="Profile" severity="secondary" class="cursor-pointer" @click="navigateTo('/profile')" />
           </div>
        </div>
      </div>
    </Dialog>

    <!-- Global Components -->
    <Toast />
    <ConfirmDialog />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useThemeStore } from '@/stores/themeStore'
import { useSidebarStore } from '@/stores/sidebarStore'
import { useToastStore } from '@/stores/toastStore'
import { useToast } from 'primevue/usetoast'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import Tag from 'primevue/tag'

const router = useRouter()
const route = useRoute()
const themeStore = useThemeStore()
const sidebarStore = useSidebarStore()
const toastStore = useToastStore()
const toast = useToast()

const showUserMenu = ref(false)
const searchVisible = ref(false)
const searchQuery = ref('')

const searchItems = [
  { label: 'Dashboard', icon: 'ri-dashboard-line', to: '/' },
  { label: 'Users', icon: 'ri-user-line', to: '/users' },
  { label: 'Profile', icon: 'ri-profile-line', to: '/profile' },
  { label: 'Settings', icon: 'ri-settings-line', to: '/settings' }
]

const filteredResults = computed(() => {
  if (!searchQuery.value) return []
  return searchItems.filter(item => 
    item.label.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const themeIcon = computed(() => {
  if (themeStore.mode === 'dark') return 'ri-sun-line'
  if (themeStore.mode === 'auto') return 'ri-contrast-2-line'
  return 'ri-moon-line'
})

// Check if current page belongs to the "Pages" menu
const isPagesRoute = computed(() => {
  // Add other routes here if you have more menus
  return ['/users', '/profile'].some(path => route.path.startsWith(path))
})

// Hamburger should show if menu is open OR if we are on a page that *has* a menu
const showHamburger = computed(() => {
  return sidebarStore.activeMenu || isPagesRoute.value
})

function handleIconClick(menuId) {
  // If clicking the same menu or null (no submenu), close the sidebar
  if (sidebarStore.activeMenu === menuId || menuId === null) {
    sidebarStore.setActiveMenu(null)
  } else {
    // Otherwise, open the new menu
    sidebarStore.setActiveMenu(menuId)
  }
}

function toggleSidebar() {
  if (sidebarStore.activeMenu) {
    // If open, close it
    sidebarStore.setActiveMenu(null)
  } else {
    // If closed, open the relevant menu based on current route
    if (isPagesRoute.value) {
      sidebarStore.setActiveMenu('pages')
    }
  }
}

function navigateTo(path) {
  router.push(path)
  searchVisible.value = false
  searchQuery.value = ''
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {})
  } else {
    if (document.exitFullscreen) document.exitFullscreen()
  }
}

// Watch for toast requests from the store
watch(() => toastStore.lastToast, (newToast) => {
  if (newToast) {
    toast.add(newToast)
  }
})

// Close user menu when clicking outside
function handleClickOutside(e) {
  if (!e.target.closest('.cp-user-dropdown')) {
    showUserMenu.value = false
  }
}

// Update body class when sidebar state changes
function updateBodyClass() {
  if (sidebarStore.activeMenu) {
    document.body.classList.add('cp-submenu-open')
  } else {
    document.body.classList.remove('cp-submenu-open')
  }
}

// Watch sidebar state changes
watch(() => sidebarStore.activeMenu, () => {
  updateBodyClass()
})

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  // Don't auto-open sidebar - let user click to open
  updateBodyClass()
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.body.classList.remove('cp-submenu-open')
})
</script>

<style scoped>
/* Layout styles are in global.css */
</style>
