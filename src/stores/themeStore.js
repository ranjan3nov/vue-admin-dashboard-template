import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useThemeStore = defineStore('theme', () => {
    // State
    const mode = ref(localStorage.getItem('comprog-dashboard-theme-mode') || 'light')

    // Getters
    const isDark = computed(() => mode.value === 'dark')
    const isAuto = computed(() => mode.value === 'auto')

    // Actions
    function setTheme(newMode) {
        mode.value = newMode
        localStorage.setItem('comprog-dashboard-theme-mode', newMode)
        applyTheme()
    }

    function cycleTheme() {
        const modes = ['light', 'dark', 'auto']
        const currentIndex = modes.indexOf(mode.value)
        const nextIndex = (currentIndex + 1) % modes.length
        setTheme(modes[nextIndex])
    }

    function applyTheme() {
        const html = document.documentElement

        if (mode.value === 'auto') {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
            html.setAttribute('data-layout-mode', prefersDark ? 'dark' : 'light')
        } else {
            html.setAttribute('data-layout-mode', mode.value)
        }
    }

    // Initialize theme on store creation
    applyTheme()

    // Listen for system theme changes when in auto mode
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
            if (mode.value === 'auto') {
                applyTheme()
            }
        })
    }

    return {
        mode,
        isDark,
        isAuto,
        setTheme,
        cycleTheme,
        applyTheme
    }
})
