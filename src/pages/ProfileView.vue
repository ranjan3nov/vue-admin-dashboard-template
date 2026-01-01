<template>
  <div class="profile-view">
    <div class="grid">
      <!-- Profile Card -->
      <div class="col-12 md:col-4">
        <div class="surface-card shadow-2 border-round h-full p-4">
          <div class="flex flex-column align-items-center text-center">
            <div class="surface-50 border-circle flex align-items-center justify-content-center" style="width: 100px; height: 100px; margin-bottom: 1rem;">
              <i class="ri-user-3-line text-5xl text-500"></i>
            </div>
            <h5 class="text-xl font-bold mb-1">Admin User</h5>
            <p class="text-500 mb-3">admin@comprog.com</p>
            <Tag value="Administrator" severity="info" />
            

          </div>
        </div>
      </div>

      <!-- Details Card with Tabs -->
      <div class="col-12 md:col-8">
        <div class="surface-card shadow-2 border-round h-full">
            <Tabs value="0">
                <TabList>
                    <Tab value="0" class="flex align-items-center gap-2">
                        <i class="pi pi-user"></i>
                        Personal Info
                    </Tab>
                    <Tab value="1" class="flex align-items-center gap-2">
                        <i class="pi pi-shield"></i>
                        Security
                    </Tab>
                    <Tab value="2" class="flex align-items-center gap-2">
                        <i class="pi pi-cog"></i>
                        Settings
                    </Tab>
                </TabList>
                <TabPanels>
                    <!-- Personal Info Panel -->
                    <TabPanel value="0">
                        <div class="flex justify-content-between align-items-center mb-4">
                            <h5 class="font-bold text-lg m-0">Personal Information</h5>
                            <Button v-if="!isEditing" label="Edit" icon="pi pi-pencil" text @click="isEditing = true" />
                            <div v-else class="flex gap-2">
                                <Button label="Cancel" severity="secondary" text @click="cancelEdit" />
                                <Button label="Save Changes" @click="saveProfile" />
                            </div>
                        </div>
                        <div class="grid">
                            <div class="col-12 md:col-6 mb-4">
                                <label class="block text-sm font-medium mb-2">Full Name</label>
                                <InputText v-model="form.name" class="w-full" :disabled="!isEditing" />
                            </div>
                            <div class="col-12 md:col-6 mb-4">
                                <label class="block text-sm font-medium mb-2">Email Address</label>
                                <InputText v-model="form.email" class="w-full" disabled />
                            </div>
                            <div class="col-12 md:col-6 mb-4">
                                <label class="block text-sm font-medium mb-2">Phone Number</label>
                                <InputText v-model="form.phone" class="w-full" :disabled="!isEditing" placeholder="+1 (555) 000-0000" />
                            </div>
                            <div class="col-12 md:col-6 mb-4">
                                <label class="block text-sm font-medium mb-2">Location</label>
                                <InputText v-model="form.location" class="w-full" :disabled="!isEditing" />
                            </div>
                            <div class="col-12 mb-4">
                                <label class="block text-sm font-medium mb-2">Bio</label>
                                <Textarea v-model="form.bio" rows="4" class="w-full" :disabled="!isEditing" autoResize />
                            </div>
                        </div>
                    </TabPanel>

                    <!-- Security Panel -->
                    <TabPanel value="1">
                        <div class="header mb-4 border-bottom-1 surface-border pb-3">
                            <h5 class="font-bold text-lg m-0">Change Password</h5>
                            <p class="text-sm text-500 m-0 mt-1">Ensure your account is using a long, random password to stay secure.</p>
                        </div>
                        <div class="grid max-w-30rem">
                            <div class="col-12 mb-3">
                                <label class="block text-sm font-medium mb-2">Current Password</label>
                                <Password v-model="passwordForm.current" toggleMask :feedback="false" class="w-full" inputClass="w-full" />
                            </div>
                            <div class="col-12 mb-3">
                                <label class="block text-sm font-medium mb-2">New Password</label>
                                <Password v-model="passwordForm.new" toggleMask class="w-full" inputClass="w-full" />
                            </div>
                            <div class="col-12 mb-3">
                                <label class="block text-sm font-medium mb-2">Confirm Password</label>
                                <Password v-model="passwordForm.confirm" toggleMask :feedback="false" class="w-full" inputClass="w-full" />
                            </div>
                            <div class="col-12 mt-2">
                                <Button label="Update Password" icon="pi pi-check" @click="updatePassword" />
                            </div>
                        </div>
                    </TabPanel>

                    <!-- Settings Panel -->
                    <TabPanel value="2">
                        <div class="header mb-4 border-bottom-1 surface-border pb-3">
                            <h5 class="font-bold text-lg m-0">Notification Preferences</h5>
                            <p class="text-sm text-500 m-0 mt-1">Manage how you receive updates and alerts.</p>
                        </div>
                        <div class="flex flex-column gap-4">
                            <div class="flex align-items-center justify-content-between p-3 surface-ground border-round">
                                <div>
                                    <h6 class="font-semibold m-0">Email Notifications</h6>
                                    <p class="text-sm text-500 m-0">Receive daily updates and weekly reports via email</p>
                                </div>
                                <ToggleSwitch v-model="form.notifications.email" />
                            </div>
                            <div class="flex align-items-center justify-content-between p-3 surface-ground border-round">
                                <div>
                                    <h6 class="font-semibold m-0">Desktop Notifications</h6>
                                    <p class="text-sm text-500 m-0">Show popup notifications on your desktop</p>
                                </div>
                                <ToggleSwitch v-model="form.notifications.desktop" />
                            </div>
                        </div>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'
import Tag from 'primevue/tag'

import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import ToggleSwitch from 'primevue/toggleswitch'
import Password from 'primevue/password'
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import TabPanels from 'primevue/tabpanels'
import TabPanel from 'primevue/tabpanel'

const toast = useToast()
const isEditing = ref(false)

const passwordForm = ref({
  current: '',
  new: '',
  confirm: ''
})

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

const updatePassword = () => {
  if (!passwordForm.value.current || !passwordForm.value.new || !passwordForm.value.confirm) {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Please fill in all password fields', life: 3000 })
    return
  }
  
  if (passwordForm.value.new !== passwordForm.value.confirm) {
    toast.add({ severity: 'error', summary: 'Error', detail: 'New passwords do not match', life: 3000 })
    return
  }

  // Simulate API call
  setTimeout(() => {
    passwordForm.value = { current: '', new: '', confirm: '' }
    toast.add({ severity: 'success', summary: 'Password Updated', detail: 'Your password has been changed successfully', life: 3000 })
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
