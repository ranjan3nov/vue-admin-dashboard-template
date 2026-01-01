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
          <button v-if="sidebarStore.activeMenu" class="cp-topbar-btn" @click="toggleSidebar">
            <i :class="sidebarStore.activeMenu ? 'ri-close-line' : 'ri-menu-2-fill'"></i>
          </button>
        </div>

        <div class="cp-topbar-center">
          <div class="cp-search-box-wrapper">
            <i class="ri-search-line cp-search-icon-overlay"></i>
            <input type="text" placeholder="Search..." readonly>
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

    <!-- Toast Container -->
    <div class="toast-container">
      <div v-for="toast in toastStore.toasts" :key="toast.id" 
           class="toast" :class="[toast.type, { removing: toast.removing }]">
        <div class="toast-icon">
          <i :class="getToastIcon(toast.type)"></i>
        </div>
        <div class="toast-content">
          <div class="toast-title">{{ toast.title }}</div>
          <div class="toast-message">{{ toast.message }}</div>
        </div>
        <button class="toast-close" @click="toastStore.remove(toast.id)">
          <i class="ri-close-line"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useThemeStore } from '@/stores/themeStore'
import { useSidebarStore } from '@/stores/sidebarStore'
import { useToastStore } from '@/stores/toastStore'

const themeStore = useThemeStore()
const sidebarStore = useSidebarStore()
const toastStore = useToastStore()

const showUserMenu = ref(false)

const themeIcon = computed(() => {
  if (themeStore.mode === 'dark') return 'ri-sun-line'
  if (themeStore.mode === 'auto') return 'ri-contrast-2-line'
  return 'ri-moon-line'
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
  // Toggle the current active menu (close if open, do nothing if closed)
  if (sidebarStore.activeMenu) {
    sidebarStore.setActiveMenu(null)
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {})
  } else {
    if (document.exitFullscreen) document.exitFullscreen()
  }
}

function getToastIcon(type) {
  const icons = {
    success: 'ri-checkbox-circle-line',
    error: 'ri-close-circle-line',
    warning: 'ri-error-warning-line',
    info: 'ri-information-line'
  }
  return icons[type] || icons.info
}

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
