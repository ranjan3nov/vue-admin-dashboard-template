<template>
  <div class="cp-layout-wrapper">
    <!-- Menu Overlay for Mobile -->
    <div class="cp-menu-overlay" :class="{ show: !sidebarStore.isCollapsed }" @click="sidebarStore.collapse"></div>

    <AppSidebar />

    <!-- Main Content -->
    <div class="cp-main-content">
      <AppTopbar 
        :showHamburger="showHamburger" 
        :activeMenu="sidebarStore.activeMenu"
        @toggle-sidebar="toggleSidebar"
        @toggle-search="searchVisible = true"
      />

      <!-- Page Content -->
      <div class="cp-page-content">
        <router-view />
      </div>
    </div>

    <!-- Global Search Modal -->
    <AppSearch v-model:visible="searchVisible" />

    <!-- Global Components -->
    <Toast />
    <ConfirmDialog />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSidebarStore } from '@/stores/sidebarStore'
import { useToastStore } from '@/stores/toastStore'
import { useToast } from 'primevue/usetoast'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'

import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppTopbar from '@/components/layout/AppTopbar.vue'
import AppSearch from '@/components/layout/AppSearch.vue'

const route = useRoute()
const sidebarStore = useSidebarStore()
const toastStore = useToastStore()
const toast = useToast()

const searchVisible = ref(false)

// Check if current page belongs to the "Pages" menu
const isPagesRoute = computed(() => {
  return ['/users', '/profile'].some(path => route.path.startsWith(path))
})

// Hamburger should show if menu is open OR if we are on a page that *has* a menu
const showHamburger = computed(() => {
  return true // Always show hamburger as requested
})

// Update body class when sidebar state changes
function updateBodyClass() {
  if (sidebarStore.activeMenu) {
    document.body.classList.add('cp-submenu-open')
  } else {
    document.body.classList.remove('cp-submenu-open')
  }

  // Handle Mobile Sidebar Visibility
  if (!sidebarStore.isCollapsed) {
    document.body.classList.add('sidebar-enable')
  } else {
    document.body.classList.remove('sidebar-enable')
  }
}

function toggleSidebar() {
  // Check for mobile breakpoint
  if (window.innerWidth < 992) {
      sidebarStore.toggle()
      return
  }

  // Desktop Behavior
  if (sidebarStore.activeMenu) {
    sidebarStore.setActiveMenu(null)
  } else {
    if (isPagesRoute.value) {
      sidebarStore.setActiveMenu('pages')
    }
  }
}

// Watch sidebar state changes
watch([() => sidebarStore.activeMenu, () => sidebarStore.isCollapsed], () => {
  updateBodyClass()
})

// Auto-close sidebar on route change (Mobile)
watch(() => route.fullPath, () => {
  if (window.innerWidth < 992) {
    sidebarStore.collapse()
  }
})

onMounted(() => {
  document.addEventListener('keydown', handleGlobalKeydown)
  window.addEventListener('resize', handleResize)
  handleResize() // Check initial size
  updateBodyClass()
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleGlobalKeydown)
  window.removeEventListener('resize', handleResize)
  document.body.classList.remove('cp-submenu-open')
})

function handleResize() {
  if (window.innerWidth < 992) {
      // On mobile, ensure sidebar is collapsed AND secondary menu is closed
      if (!sidebarStore.isCollapsed) sidebarStore.collapse()
      if (sidebarStore.activeMenu) sidebarStore.setActiveMenu(null)
  }
}

function handleGlobalKeydown(e) {
  // Toggle search with Cmd+K or Ctrl+K
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    searchVisible.value = !searchVisible.value
  }
}
</script>

<style scoped>
/* Layout styles are in global.css */
</style>
