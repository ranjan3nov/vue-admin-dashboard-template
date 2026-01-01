<template>
  <div class="profile-view">
    <div class="cp-row">
      <!-- Profile Card -->
      <div class="cp-col-4">
        <div class="cp-card h-full">
          <div class="cp-card-body flex flex-col items-center text-center">
            <div class="cp-user-avatar-circle" style="width: 100px; height: 100px; font-size: 40px; margin-bottom: 1rem;">
              <i class="ri-user-3-line"></i>
            </div>
            <h5 class="text-xl font-bold mb-1">Admin User</h5>
            <p class="text-gray-500 mb-3">admin@comprog.com</p>
            <Tag value="Administrator" severity="info" />
            
            <div class="mt-6 w-full text-left">
              <h6 class="text-sm font-semibold text-gray-500 uppercase mb-3">Performance</h6>
              <div class="mb-2">
                <div class="flex justify-between mb-1">
                  <span class="text-sm">Project Completion</span>
                  <span class="text-sm font-bold">85%</span>
                </div>
                <ProgressBar :value="85" style="height: 6px" :showValue="false" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Details Card -->
      <div class="cp-col-8">
        <div class="cp-card">
          <div class="header p-4 border-b border-gray-100 flex justify-between items-center">
            <h5 class="font-bold text-lg">Personal Information</h5>
            <Button v-if="!isEditing" label="Edit" icon="pi pi-pencil" text @click="isEditing = true" />
            <div v-else class="flex gap-2">
              <Button label="Cancel" severity="secondary" text @click="cancelEdit" />
              <Button label="Save Changes" @click="saveProfile" />
            </div>
          </div>
          <div class="cp-card-body">
            <div class="cp-row">
              <div class="cp-col-6 mb-4">
                <label class="block text-sm font-medium mb-2">Full Name</label>
                <InputText v-model="form.name" class="w-full" :disabled="!isEditing" />
              </div>
              <div class="cp-col-6 mb-4">
                <label class="block text-sm font-medium mb-2">Email Address</label>
                <InputText v-model="form.email" class="w-full" disabled />
              </div>
              <div class="cp-col-6 mb-4">
                <label class="block text-sm font-medium mb-2">Phone Number</label>
                <InputText v-model="form.phone" class="w-full" :disabled="!isEditing" placeholder="+1 (555) 000-0000" />
              </div>
              <div class="cp-col-6 mb-4">
                <label class="block text-sm font-medium mb-2">Location</label>
                <InputText v-model="form.location" class="w-full" :disabled="!isEditing" />
              </div>
              <div class="cp-col-12 mb-4">
                <label class="block text-sm font-medium mb-2">Bio</label>
                <Textarea v-model="form.bio" rows="4" class="w-full" :disabled="!isEditing" autoResize />
              </div>
            </div>
          </div>
        </div>
        
        <!-- Notifications Settings -->
        <div class="cp-card mt-4">
          <div class="header p-4 border-b border-gray-100">
            <h5 class="font-bold text-lg">Notification Settings</h5>
          </div>
          <div class="cp-card-body">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h6 class="font-semibold">Email Notifications</h6>
                <p class="text-sm text-gray-500">Receive updates via email</p>
              </div>
              <ToggleSwitch v-model="form.notifications.email" />
            </div>
            <div class="flex items-center justify-between">
              <div>
                <h6 class="font-semibold">Desktop Notifications</h6>
                <p class="text-sm text-gray-500">Show popup notifications on desktop</p>
              </div>
              <ToggleSwitch v-model="form.notifications.desktop" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'
import Tag from 'primevue/tag'
import ProgressBar from 'primevue/progressbar'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import ToggleSwitch from 'primevue/toggleswitch'

const toast = useToast()
const isEditing = ref(false)

const originalData = {
  name: 'Admin User',
  email: 'admin@comprog.com',
  phone: '',
  location: 'California, United States',
  bio: 'Lead developer and founder of Comprog Solutions. Passionate about Vue.js and clean architecture.',
  notifications: {
    email: true,
    desktop: false
  }
}

const form = ref(JSON.parse(JSON.stringify(originalData)))

const cancelEdit = () => {
  form.value = JSON.parse(JSON.stringify(originalData))
  isEditing.value = false
}

const saveProfile = () => {
  // Simulate API call
  setTimeout(() => {
    Object.assign(originalData, JSON.parse(JSON.stringify(form.value)))
    isEditing.value = false
    toast.add({ severity: 'success', summary: 'Profile Updated', detail: 'Your changes have been saved successfully', life: 3000 })
  }, 500)
}
</script>

<style scoped>
.h-full { height: 100%; }
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.text-center { text-align: center; }
.text-left { text-align: left; }
.justify-between { justify-content: space-between; }
.w-full { width: 100%; }
.mt-6 { margin-top: 1.5rem; }
.mt-4 { margin-top: 1rem; }
.mb-1 { margin-bottom: 0.25rem; }
.mb-2 { margin-bottom: 0.5rem; }
.mb-3 { margin-bottom: 0.75rem; }
.mb-4 { margin-bottom: 1rem; }
.p-4 { padding: 1rem; }
.gap-2 { gap: 0.5rem; }
.border-b { border-bottom-width: 1px; }
.border-gray-100 { border-color: #f3f4f6; }
.text-xl { font-size: 1.25rem; }
.text-lg { font-size: 1.125rem; }
.text-sm { font-size: 0.875rem; }
.font-bold { font-weight: 700; }
.font-semibold { font-weight: 600; }
.font-medium { font-weight: 500; }
.uppercase { text-transform: uppercase; }
.text-gray-500 { color: #6b7280; }
</style>
