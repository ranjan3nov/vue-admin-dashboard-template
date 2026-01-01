import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useToastStore = defineStore('toast', () => {
    // State
    const lastToast = ref(null)

    // Actions
    function show(title, message, type = 'success', duration = 3000) {
        lastToast.value = {
            severity: type,
            summary: title,
            detail: message,
            life: duration,
            id: Date.now() // Force change detection
        }
    }

    function remove(id) {
        // No-op for PrimeVue migration compatibility
    }

    function success(title, message) {
        return show(title, message, 'success')
    }

    function error(title, message) {
        return show(title, message, 'error')
    }

    function warning(title, message) {
        return show(title, message, 'warn') // PrimeVue uses 'warn'
    }

    function info(title, message) {
        return show(title, message, 'info')
    }

    return {
        lastToast, // Expose for watcher
        show,
        remove,
        success,
        error,
        warning,
        info
    }
})
