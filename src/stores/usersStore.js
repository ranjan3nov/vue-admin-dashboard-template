import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUsersStore = defineStore('users', () => {
    // Mock Data
    // Mock Data Generator
    const generateUsers = (count) => {
        const rolesList = ['Admin', 'Editor', 'Viewer']
        const statusesList = ['Active', 'Inactive']
        const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen']
        const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin']

        return Array.from({ length: count }, (_, i) => {
            const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
            const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
            return {
                id: i + 1,
                name: `${firstName} ${lastName}`,
                email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
                role: rolesList[Math.floor(Math.random() * rolesList.length)],
                status: statusesList[Math.floor(Math.random() * statusesList.length)]
            }
        })
    }

    const users = ref(generateUsers(120)) // Generate 120 users for extensive pagination testing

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
