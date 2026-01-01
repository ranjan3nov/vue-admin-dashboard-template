import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null)
    const isAuthenticated = ref(false)
    const router = useRouter()

    // Initialize from local storage if available
    const storedAuth = localStorage.getItem('is_authenticated')
    if (storedAuth === 'true') {
        isAuthenticated.value = true
        user.value = { name: 'Admin', email: 'admin@antigravity.com' } // Mock user
    }

    function login(email, password) {
        // Mock login - accept anything
        isAuthenticated.value = true
        user.value = { name: 'Admin', email: email }
        localStorage.setItem('is_authenticated', 'true')
        return true
    }

    function logout() {
        isAuthenticated.value = false
        user.value = null
        localStorage.removeItem('is_authenticated')
        // We'll handle redirect in the component or router
    }

    return {
        user,
        isAuthenticated,
        login,
        logout
    }
})
