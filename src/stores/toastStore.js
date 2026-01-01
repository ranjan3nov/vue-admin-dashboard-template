import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useToastStore = defineStore('toast', () => {
    // State
    const toasts = ref([])
    let nextId = 0

    // Actions
    function show(title, message, type = 'success', duration = 5000) {
        const id = nextId++
        const toast = {
            id,
            title,
            message,
            type,
            removing: false
        }

        toasts.value.push(toast)

        // Auto remove after duration
        setTimeout(() => {
            remove(id)
        }, duration)

        return id
    }

    function remove(id) {
        const index = toasts.value.findIndex(t => t.id === id)
        if (index !== -1) {
            toasts.value[index].removing = true
            setTimeout(() => {
                toasts.value = toasts.value.filter(t => t.id !== id)
            }, 300) // Wait for animation
        }
    }

    function success(title, message) {
        return show(title, message, 'success')
    }

    function error(title, message) {
        return show(title, message, 'error')
    }

    function warning(title, message) {
        return show(title, message, 'warning')
    }

    function info(title, message) {
        return show(title, message, 'info')
    }

    return {
        toasts,
        show,
        remove,
        success,
        error,
        warning,
        info
    }
})
