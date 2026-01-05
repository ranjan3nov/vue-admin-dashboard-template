<template>
  <div class="user-index">
    <!-- Header -->
    <div class="header-actions flex justify-content-between align-items-center mb-4">
      <h4 class="m-0 text-xl font-semibold">Users</h4>
      <Button label="Add User" icon="pi pi-plus" @click="openDrawer()" />
    </div>

    <!-- Main Card -->
    <div class="surface-card shadow-1 border-round-xl p-0 overflow-hidden">
        
        <!-- Toolbar (Filters) inside the card header -->
        <div class="p-4 border-bottom-1 surface-border">
             <TableFilter 
                v-model:filters="tableFilters" 
                @clear="clearFilters"
            />
        </div>

        <!-- Table -->
        <Table 
          :value="paginatedUsers" 
          rowHover
          class="p-datatable-lg"
          selectionMode="single"
          v-model:selection="selectedUser"
          @rowSelect="openDrawer($event.data)"
        >
          <Column field="name" header="Name" sortable style="min-width: 14rem">
             <template #body="{ data }">
                 <div class="font-medium text-900">{{ data.name }}</div>
             </template>
          </Column>
          <Column field="email" header="Email" sortable style="min-width: 14rem">
             <template #body="{ data }">
                 <span class="text-500">{{ data.email }}</span>
             </template>
          </Column>
          <Column field="role" header="Role" sortable>
            <template #body="{ data }">
              <Tag :value="data.role" :severity="getRoleSeverity(data.role)" class="text-xs font-bold px-2 py-1" rounded />
            </template>
          </Column>
          <Column field="status" header="Status" sortable>
            <template #body="{ data }">
                <div class="flex align-items-center gap-2">
                    <span class="w-2rem h-2rem border-circle flex align-items-center justify-content-center" :class="{
                        'bg-green-100 text-green-600': data.status === 'Active',
                        'bg-red-100 text-red-600': data.status === 'Inactive'
                    }">
                        <i :class="data.status === 'Active' ? 'pi pi-check' : 'pi pi-times'" class="text-xs"></i>
                    </span>
                    <span class="text-700 font-medium">{{ data.status }}</span>
                </div>
            </template>
          </Column>
          <Column header="Actions" :exportable="false" style="min-width:8rem" alignFrozen="right" frozen>
            <template #body="slotProps">
              <Button icon="pi pi-pencil" text rounded severity="secondary" class="mr-1 hover:surface-100" @click.stop="openDrawer(slotProps.data)" />
              <Button icon="pi pi-trash" text rounded severity="danger" class="hover:bg-red-50" @click.stop="confirmDelete(slotProps.data)" />
            </template>
          </Column>
        </Table>
        
        <!-- Custom Pagination Footer -->
        <div class="p-4 border-top-1 surface-border">
          <Pagination 
            :first="paginationState.first"
            :rows="paginationState.rows"
            :totalRecords="filteredUsers.length"
            @page="onPageChange"
          />
        </div>
    </div>

    <!-- Drawer Component -->
    <UserForm
        v-model:visible="drawerVisible" 
        :user="selectedUser"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUsersStore } from '@/stores/usersStore'
import { useToast } from 'primevue/usetoast'
import { useConfirm } from 'primevue/useconfirm'

// Components
import Table from '@/components/Library/Table.vue'
import Column from 'primevue/column'
import Button from '@/components/Library/Button.vue'
import Tag from 'primevue/tag'
import TableFilter from '@/components/Library/TableFilter.vue'
import Pagination from '@/components/Library/Pagination.vue'
import UserForm from '@/pages/User/Form.vue'

const usersStore = useUsersStore()
const toast = useToast()
const confirm = useConfirm()

const drawerVisible = ref(false)
const selectedUser = ref(null)

// Filter state
const tableFilters = ref({
    search: '',
    role: null,
    status: null
})

// Pagination state
const paginationState = ref({
    first: 0,
    rows: 10
})

// Filtered users based on filter criteria
const filteredUsers = computed(() => {
    let users = [...usersStore.users]
    
    // Apply search filter
    if (tableFilters.value.search) {
        const searchLower = tableFilters.value.search.toLowerCase()
        users = users.filter(user => 
            user.name.toLowerCase().includes(searchLower) ||
            user.email.toLowerCase().includes(searchLower)
        )
    }
    
    // Apply role filter
    if (tableFilters.value.role) {
        users = users.filter(user => user.role === tableFilters.value.role)
    }
    
    // Apply status filter
    if (tableFilters.value.status) {
        users = users.filter(user => user.status === tableFilters.value.status)
    }
    
    return users
})

// Paginated users
const paginatedUsers = computed(() => {
    const start = paginationState.value.first
    const end = start + paginationState.value.rows
    return filteredUsers.value.slice(start, end)
})

const onPageChange = (event) => {
    paginationState.value.first = event.first
    paginationState.value.rows = event.rows
}

const clearFilters = () => {
    tableFilters.value = {
        search: '',
        role: null,
        status: null
    }
    paginationState.value.first = 0
}

const openDrawer = (user = null) => {
    selectedUser.value = user
    drawerVisible.value = true
}

const confirmDelete = (user) => {
    confirm.require({
        message: 'Are you sure you want to delete ' + user.name + '?',
        header: 'Confirm',
        icon: 'pi pi-exclamation-triangle',
        accept: () => {
            usersStore.deleteUser(user.id)
            toast.add({ severity: 'success', summary: 'Successful', detail: 'User Deleted', life: 3000 })
        }
    })
}

const getRoleSeverity = (role) => {
    switch (role) {
        case 'Admin': return 'danger'
        case 'Editor': return 'info'
        case 'Viewer': return 'success'
        default: return null
    }
}

const getStatusSeverity = (status) => {
    switch (status) {
        case 'Active': return 'success'
        case 'Inactive': return 'secondary'
        default: return null
    }
}
</script>
