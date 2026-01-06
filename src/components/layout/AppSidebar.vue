<template>
  <div class="cp-app-menu">
      <!-- Primary Sidebar (Icons) -->
      <div class="cp-primary-sidebar">
        <div class="cp-brand-logo">
          <i class="ri-command-line"></i>
        </div>
        <nav>
          <router-link to="/" class="cp-nav-icon-link" :class="{ active: route.path === '/' }" title="Dashboard" @click="handleIconClick(null)">
            <i class="ri-dashboard-2-line"></i>
          </router-link>
          <div class="cp-nav-icon-link" :class="{ active: isPagesActive }" 
               @click="handleIconClick('pages')" title="Pages">
            <i class="ri-pages-line"></i>
          </div>
        </nav>
      </div>

      <!-- Secondary Sidebar (Menu) -->
      <div class="cp-secondary-sidebar" :class="{ show: sidebarStore.activeMenu }">
        <div v-if="sidebarStore.activeMenu === 'pages'" class="cp-submenu-content">
          <div class="cp-submenu-title" style="font-size: 16px; margin-bottom: 20px;">Pages</div>
          
          <div class="cp-submenu-title" style="font-size: 13px; text-transform: none; font-weight: 600;">Users Management</div>
          <ul class="cp-submenu-list">
            <li><router-link to="/users" class="cp-submenu-link" active-class="active" exact>Users List</router-link></li>
            <li><router-link to="/users/advanced" class="cp-submenu-link" active-class="active">Advanced List</router-link></li>
          </ul>

          <div class="cp-submenu-title" style="font-size: 13px; text-transform: none; font-weight: 600; margin-top: 1rem;">Sales</div>
          <ul class="cp-submenu-list">
            <li><router-link to="/sales/invoices" class="cp-submenu-link" active-class="active">Sales Invoices</router-link></li>
          </ul>

          <div class="cp-submenu-title" style="font-size: 13px; text-transform: none; font-weight: 600; margin-top: 1rem;">Account</div>
          <ul class="cp-submenu-list">
            <li><router-link to="/profile" class="cp-submenu-link" active-class="active">Profile</router-link></li>
          </ul>
        </div>
      </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSidebarStore } from '@/stores/sidebarStore'

const sidebarStore = useSidebarStore()
const route = useRoute()

// Computed property to determine if the Pages section should be highlighted
const isPagesActive = computed(() => {
    // Highlight if the menu is explicitly open
    if (sidebarStore.activeMenu === 'pages') return true
    
    // OR if the current route belongs to this section
    const path = route.path
    return path.startsWith('/users') || path.startsWith('/sales') || path.startsWith('/profile')
})

function handleIconClick(menuId) {
  if (menuId === null) {
      // Dashboard click - always close secondary
      sidebarStore.setActiveMenu(null)
      return
  }

  // If clicking the currently open menu, close it (toggle behavior)
  if (sidebarStore.activeMenu === menuId) {
    sidebarStore.setActiveMenu(null)
  } else {
    // If clicking a new menu OR re-opening the menu for the current section
    sidebarStore.setActiveMenu(menuId)
  }
}
</script>
