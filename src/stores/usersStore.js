import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUsersStore = defineStore('users', () => {
    // Mock Data
    const users = ref([
        { id: 1, name: 'Admin User', email: 'admin@comprog.com', role: 'Admin', status: 'Active' },
        { id: 2, name: 'John Doe', email: 'john@example.com', role: 'Editor', status: 'Active' },
        { id: 3, name: 'Jane Smith', email: 'jane@example.com', role: 'Viewer', status: 'Inactive' },
        { id: 4, name: 'Mike Johnson', email: 'mike@example.com', role: 'Editor', status: 'Active' },
        { id: 5, name: 'Sarah Williams', email: 'sarah@example.com', role: 'Viewer', status: 'Active' }
    ])

    const roles = ref([
        { label: 'Admin', value: 'Admin' },
        { label: 'Editor', value: 'Editor' },
        { label: 'Viewer', value: 'Viewer' }
    ])

    const statuses = ref([
        { label: 'Active', value: 'Active' },
        { label: 'Inactive', value: 'Inactive' }
    ])

    // Actions
    function addUser(user) {
        const newUser = {
            id: Date.now(),
            ...user,
            status: user.status || 'Active'
        }
        users.value.push(newUser)
    }

    function updateUser(updatedUser) {
        const index = users.value.findIndex(u => u.id === updatedUser.id)
        if (index !== -1) {
            users.value[index] = { ...updatedUser }
        }
    }

    function deleteUser(id) {
        users.value = users.value.filter(u => u.id !== id)
    }

    return {
        users,
        roles,
        statuses,
        addUser,
        updateUser,
        deleteUser
    }
})
