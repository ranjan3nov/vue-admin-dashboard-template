<template>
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
          
          <div class="cp-submenu-title" style="font-size: 13px; text-transform: none; font-weight: 600;">Users Management</div>
          <ul class="cp-submenu-list">
            <li><router-link to="/users" class="cp-submenu-link" exact-active-class="active">Users List</router-link></li>
            <li><router-link to="/users/advanced" class="cp-submenu-link" active-class="active">Advanced List</router-link></li>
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
import { useSidebarStore } from '@/stores/sidebarStore'

const sidebarStore = useSidebarStore()

function handleIconClick(menuId) {
  // If clicking the same menu or null (no submenu), close the sidebar
  if (sidebarStore.activeMenu === menuId || menuId === null) {
    sidebarStore.setActiveMenu(null)
  } else {
    // Otherwise, open the new menu
    sidebarStore.setActiveMenu(menuId)
  }
}
</script>
