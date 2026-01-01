<template>
  <div class="users-view">
    <!-- Header -->
    <div class="header-actions" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
      <h4 style="margin: 0; font-size: 20px; font-weight: 600;">Users</h4>
      <Button label="Add User" icon="pi pi-plus" @click="openDrawer()" />
    </div>

    <!-- Main Card -->
    <div class="surface-card shadow-2 border-round p-4">
        <!-- PrimeVue DataTable -->
        <DataTable 
          :value="usersStore.users" 
          paginator 
          :rows="10"
          v-model:filters="filters"
          filterDisplay="menu"
          :globalFilterFields="['name', 'email', 'role']"
          stripedRows
          class="p-datatable-sm"
        >
          <template #header>
            <div class="flex justify-content-between align-items-center">
              <IconField iconPosition="left">
                <InputIcon class="pi pi-search" />
                <InputText v-model="filters['global'].value" placeholder="Search users..." />
              </IconField>
            </div>
          </template>

          <Column field="name" header="Name" sortable></Column>
          <Column field="email" header="Email" sortable></Column>
          <Column field="role" header="Role" sortable>
            <template #body="{ data }">
              <Tag :value="data.role" :severity="getRoleSeverity(data.role)" />
            </template>
          </Column>
          <Column field="status" header="Status" sortable>
            <template #body="{ data }">
              <Tag :value="data.status" :severity="getStatusSeverity(data.status)" />
            </template>
          </Column>
          <Column header="Actions" :exportable="false" style="min-width:8rem">
            <template #body="slotProps">
              <Button icon="pi pi-pencil" text rounded severity="info" class="mr-2" @click="openDrawer(slotProps.data)" />
              <Button icon="pi pi-trash" text rounded severity="danger" @click="confirmDelete(slotProps.data)" />
            </template>
          </Column>
        </DataTable>
      </div>
    </div>

    <!-- Add/Edit Drawer (Sidebar) -->
    <Sidebar v-model:visible="drawerVisible" position="right" style="width: 400px" class="user-drawer">
      <template #header>
        <h3>{{ isEditMode ? 'Edit User' : 'Add User' }}</h3>
      </template>
      
      <div class="p-fluid form-content">
        <div class="field mb-4">
          <label for="name" class="block mb-2">Full Name</label>
          <InputText id="name" v-model="formData.name" required autofocus />
        </div>
        
        <div class="field mb-4">
          <label for="email" class="block mb-2">Email</label>
          <InputText id="email" v-model="formData.email" required />
        </div>
        
        <div class="field mb-4">
          <label for="role" class="block mb-2">Role</label>
          <Dropdown id="role" v-model="formData.role" :options="usersStore.roles" optionLabel="label" optionValue="value" placeholder="Select a Role" />
        </div>

        <div class="field mb-4">
          <label for="status" class="block mb-2">Status</label>
          <Dropdown id="status" v-model="formData.status" :options="usersStore.statuses" optionLabel="label" optionValue="value" placeholder="Select Status" />
        </div>
        
        <div class="field mb-4" v-if="!isEditMode">
            <label for="password" class="block mb-2">Password</label>
            <Password id="password" v-model="formData.password" toggleMask :feedback="false" />
        </div>
      </div>

      <template #footer>
        <div class="flex justify-end gap-2">
            <Button label="Cancel" icon="pi pi-times" @click="drawerVisible = false" text severity="secondary" />
            <Button :label="isEditMode ? 'Update' : 'Save'" icon="pi pi-check" @click="saveUser" autofocus />
        </div>
      </template>
    </Sidebar>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUsersStore } from '@/stores/usersStore'
import { useToast } from 'primevue/usetoast'
import { useConfirm } from 'primevue/useconfirm'
import { FilterMatchMode } from '@primevue/core/api'

// Components
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import Sidebar from 'primevue/sidebar' // Use Sidebar for drawer
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import Password from 'primevue/password'
import Tag from 'primevue/tag'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'

const usersStore = useUsersStore()
const toast = useToast()
const confirm = useConfirm()

const drawerVisible = ref(false)
const isEditMode = ref(false)
const formData = ref({})

const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS }
})

const openDrawer = (user = null) => {
    isEditMode.value = !!user
    if (user) {
        formData.value = { ...user } // Clone
    } else {
        formData.value = { name: '', email: '', role: null, status: 'Active', password: '' }
    }
    drawerVisible.value = true
}

const saveUser = () => {
    if (formData.value.name && formData.value.email) {
        if (isEditMode.value) {
            usersStore.updateUser(formData.value)
            toast.add({ severity: 'success', summary: 'Successful', detail: 'User Updated', life: 3000 })
        } else {
            usersStore.addUser(formData.value)
            toast.add({ severity: 'success', summary: 'Successful', detail: 'User Created', life: 3000 })
        }
        drawerVisible.value = false
    } else {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Name and Email are required', life: 3000 })
    }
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

<style scoped>
/* Scoped styles overrides if needed */
.mb-2 { margin-bottom: 0.5rem; }
.mb-4 { margin-bottom: 1rem; }
.mr-2 { margin-right: 0.5rem; }
.block { display: block; }
.flex { display: flex; }
.justify-between { justify-content: space-between; }
.justify-end { justify-content: flex-end; }
.items-center { align-items: center; }
.gap-2 { gap: 0.5rem; }
</style>
