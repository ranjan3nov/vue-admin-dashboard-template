import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSidebarStore = defineStore('sidebar', () => {
    // Load initial state from localStorage
    const savedMenu = localStorage.getItem('comprog-dashboard-active-menu')

    // State
    const isCollapsed = ref(localStorage.getItem('comprog-dashboard-sidebar-state') === 'collapsed')
    const activeMenu = ref(savedMenu || null)

    // Actions
    function toggle() {
        isCollapsed.value = !isCollapsed.value
        localStorage.setItem('comprog-dashboard-sidebar-state', isCollapsed.value ? 'collapsed' : 'expanded')
    }

    function setActiveMenu(menuId) {
        activeMenu.value = menuId
        // Persist active menu to localStorage
        if (menuId) {
            localStorage.setItem('comprog-dashboard-active-menu', menuId)
        } else {
            localStorage.removeItem('comprog-dashboard-active-menu')
        }
    }

    function collapse() {
        isCollapsed.value = true
        activeMenu.value = null
        localStorage.setItem('comprog-dashboard-sidebar-state', 'collapsed')
    }

    function expand() {
        isCollapsed.value = false
        localStorage.setItem('comprog-dashboard-sidebar-state', 'expanded')
    }

    return {
        isCollapsed,
        activeMenu,
        toggle,
        setActiveMenu,
        collapse,
        expand
    }
})
