<template>
  <header class="cp-page-topbar">
    <div class="cp-topbar-left">
      <button v-if="showHamburger" class="cp-topbar-btn" @click="$emit('toggle-sidebar')">
        <i :class="activeMenu ? 'ri-close-line' : 'ri-menu-2-fill'"></i>
      </button>
    </div>

    <div class="cp-topbar-center">
      <div class="cp-search-box-wrapper flex align-items-center justify-content-between px-3 py-2 border-1 border-round cursor-pointer transition-colors transition-duration-150" 
           style="background-color: var(--bg-body); border-color: var(--border-color); height: 38px;"
           @click="$emit('toggle-search')">
        <div class="flex align-items-center text-500">
            <i class="ri-search-line mr-2"></i>
            <span class="text-sm">Search...</span>
        </div>
        <div class="text-xs text-500 font-medium surface-100 px-2 py-1 border-round border-1 surface-border ml-3 hidden md:block">
          {{ isMac ? '⌘ K' : 'Ctrl K' }}
        </div>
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
          <router-link to="/auth/lockscreen" class="cp-dropdown-item" @click="showUserMenu = false">
            <i class="ri-lock-line"></i> Lock Screen
          </router-link>
          <a href="#" class="cp-dropdown-item"><i class="ri-settings-2-line"></i> Settings</a>
          <div style="border-top:1px solid var(--border-color); margin: 4px 0;"></div>
          <a href="#" class="cp-dropdown-item"><i class="ri-logout-box-r-line"></i> Logout</a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useThemeStore } from '@/stores/themeStore'

const props = defineProps({
  showHamburger: Boolean,
  activeMenu: String
})

const emit = defineEmits(['toggle-sidebar', 'toggle-search'])

const themeStore = useThemeStore()
const showUserMenu = ref(false)
const isMac = ref(false)

const themeIcon = computed(() => {
  if (themeStore.mode === 'dark') return 'ri-sun-line'
  if (themeStore.mode === 'auto') return 'ri-contrast-2-line'
  return 'ri-moon-line'
})

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {})
  } else {
    if (document.exitFullscreen) document.exitFullscreen()
  }
}

function handleClickOutside(e) {
  if (!e.target.closest('.cp-user-dropdown')) {
    showUserMenu.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  isMac.value = navigator.platform.toUpperCase().indexOf('MAC') >= 0
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
