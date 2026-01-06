<template>
  <div class="user-advanced-index">
    <!-- Header -->
    <div class="header-actions flex justify-content-between align-items-center mb-4">
      <h4 class="m-0 text-xl font-semibold">Advanced Users List</h4>
      <Button label="Add User" icon="pi pi-plus" @click="openDrawer()" />
    </div>

    <!-- Main Card -->
    <div class="surface-card shadow-1 border-round-xl p-0 overflow-hidden">
        
        <!-- Table -->
        <Table 
          :value="paginatedUsers" 
          dataKey="id"
          v-model:filters="filters"
          filterDisplay="row"
          :globalFilterFields="['name', 'email', 'role', 'status']"
          class="p-datatable-lg"
          selectionMode="single"
          v-model:selection="selectedUser"
          @rowSelect="openDrawer($event.data)"
        >
          <template #header>
            <div class="flex justify-content-between align-items-center">
                <!-- Global Search -->
                <span class="p-input-icon-left">
                    <i class="pi pi-search" />
                    <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                </span>

                <!-- Column Toggler -->
                <MultiSelect 
                    :modelValue="selectedColumns" 
                    :options="columns" 
                    optionLabel="header" 
                    @update:modelValue="onToggle"
                    display="chip"
                    placeholder="Select Columns"
                    class="w-20rem"
                />
            </div>
          </template>
            
          <template #empty> No users found. </template>
          <template #loading> Loading users data. Please wait. </template>

          <!-- Dynamic Columns -->
          <Column v-for="(col, index) in selectedColumns" :key="col.field" :field="col.field" :header="col.header" :sortable="true" style="min-width: 12rem">
            
            <!-- Custom Body Templates based on field -->
            <template #body="{ data }">
                <!-- Name -->
                <div v-if="col.field === 'name'" class="font-medium text-900">{{ data.name }}</div>
                
                <!-- Email -->
                <span v-else-if="col.field === 'email'" class="text-500">{{ data.email }}</span>
                
                <!-- Role -->
                <Tag v-else-if="col.field === 'role'" :value="data.role" :severity="getRoleSeverity(data.role)" class="text-xs font-bold px-2 py-1" rounded />
                
                <!-- Status -->
                <div v-else-if="col.field === 'status'" class="flex align-items-center gap-2">
                    <span class="w-2rem h-2rem border-circle flex align-items-center justify-content-center" :class="{
                        'bg-green-100 text-green-600': data.status === 'Active',
                        'bg-red-100 text-red-600': data.status === 'Inactive'
                    }">
                        <i :class="data.status === 'Active' ? 'pi pi-check' : 'pi pi-times'" class="text-xs"></i>
                    </span>
                    <span class="text-700 font-medium">{{ data.status }}</span>
                </div>

                <!-- Default Fallback -->
                <span v-else>{{ data[col.field] }}</span>
            </template>

            <!-- Custom Filter Templates -->
            <template #filter="{ filterModel, filterCallback }">
                <!-- Text Filter for Name/Email -->
                <InputText v-if="['name', 'email'].includes(col.field)" v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" :placeholder="`Search by ${col.header}`" />
                
                <!-- Dropdown Filter for Role -->
                <MultiSelect v-else-if="col.field === 'role'" v-model="filterModel.value" :options="roles" placeholder="Select Roles" class="p-column-filter" :showClear="true" @change="filterCallback()" :maxSelectedLabels="1">
                    <template #option="slotProps">
                        <Tag :value="slotProps.option" :severity="getRoleSeverity(slotProps.option)" />
                    </template>
                </MultiSelect>

                <!-- Dropdown Filter for Status -->
                <MultiSelect v-else-if="col.field === 'status'" v-model="filterModel.value" :options="statuses" placeholder="Select Statuses" class="p-column-filter" :showClear="true" @change="filterCallback()" :maxSelectedLabels="1">
                    <template #option="slotProps">
                        <span :class="{'text-green-600': slotProps.option === 'Active', 'text-red-600': slotProps.option === 'Inactive'}">{{ slotProps.option }}</span>
                    </template>
                </MultiSelect>
            </template>
          </Column>

          <!-- Actions Column (Always visible) -->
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
import { FilterMatchMode } from '@primevue/core/api'
import { useUsersStore } from '@/stores/usersStore'
import { useToast } from 'primevue/usetoast'
import { useConfirm } from 'primevue/useconfirm'

// Components
import Table from '@/components/Library/Table.vue'
import Column from 'primevue/column'
import Button from '@/components/Library/Button.vue'
import Tag from 'primevue/tag'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import MultiSelect from 'primevue/multiselect'
import UserForm from '@/pages/User/Form.vue'
import Pagination from '@/components/Library/Pagination.vue'

const usersStore = useUsersStore()
const toast = useToast()
const confirm = useConfirm()

const drawerVisible = ref(false)
const selectedUser = ref(null)
const totalRecords = ref(0) // Unused in manual mode since we use filteredUsers.length

const paginationState = ref({
    first: 0,
    rows: 10
})

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    email: { value: null, matchMode: FilterMatchMode.CONTAINS },
    role: { value: null, matchMode: FilterMatchMode.IN },
    status: { value: null, matchMode: FilterMatchMode.IN }
})

// COMPUTED: Manually Filter Users
const filteredUsers = computed(() => {
    let users = [...usersStore.users]

    // 1. Global Search
    if (filters.value.global.value) {
        const searchTerm = filters.value.global.value.toLowerCase()
        users = users.filter(user => 
            user.name.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            user.role.toLowerCase().includes(searchTerm) ||
            user.status.toLowerCase().includes(searchTerm)
        )
    }

    // 2. Name Filter (Starts With)
    if (filters.value.name.value) {
        const nameFilter = filters.value.name.value.toLowerCase()
        users = users.filter(user => user.name.toLowerCase().startsWith(nameFilter))
    }

    // 3. Email Filter (Contains)
    if (filters.value.email.value) {
        const emailFilter = filters.value.email.value.toLowerCase()
        users = users.filter(user => user.email.toLowerCase().includes(emailFilter))
    }

    // 4. Role Filter (MultiSelect - IN)
    if (filters.value.role.value && filters.value.role.value.length > 0) {
        users = users.filter(user => filters.value.role.value.includes(user.role))
    }

    // 5. Status Filter (MultiSelect - IN)
    if (filters.value.status.value && filters.value.status.value.length > 0) {
        users = users.filter(user => filters.value.status.value.includes(user.status))
    }

    return users
})

// COMPUTED: Slice for Pagination
const paginatedUsers = computed(() => {
    const start = paginationState.value.first
    const end = start + paginationState.value.rows
    return filteredUsers.value.slice(start, end)
})

const roles = ['Admin', 'Editor', 'Viewer']
const statuses = ['Active', 'Inactive']

const columns = ref([
    { field: 'name', header: 'Name' },
    { field: 'email', header: 'Email' },
    { field: 'role', header: 'Role' },
    { field: 'status', header: 'Status' }
])

const selectedColumns = ref(columns.value)

const onToggle = (val) => {
    selectedColumns.value = columns.value.filter(col => val.includes(col));
};

const onPageChange = (event) => {
    paginationState.value.first = event.first
    paginationState.value.rows = event.rows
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
</script>

<style scoped>
:deep(.p-dropdown) {
    width: 100%;
}
</style>
