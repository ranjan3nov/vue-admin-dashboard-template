<template>
    <Drawer v-model:visible="visibleProxy" position="right" class="user-drawer w-full md:w-6 lg:w-5">
      <template #header>
        <h3 class="font-bold text-xl">{{ isEditMode ? 'Edit User' : 'New User Profile' }}</h3>
      </template>
      
      <div class="p-fluid form-content pb-6">
        
        <!-- SECTION 1: ESSENTIAL INFO -->
        <h6 class="text-primary font-bold mb-3 uppercase text-sm border-bottom-1 border-200 pb-2">Essential Information</h6>
        
        <div class="formgrid grid">
            <div class="field col-12 md:col-6 mb-4">
                <label for="name" class="font-medium mb-2 block">Full Name</label>
                <Input id="name" v-model="formData.name" required class="w-full" />
            </div>
            
            <div class="field col-12 md:col-6 mb-4">
                <label for="email" class="font-medium mb-2 block">Email Address</label>
                <Input id="email" v-model="formData.email" required class="w-full" />
            </div>

            <div class="field col-12 md:col-6 mb-4">
                <label for="role" class="font-medium mb-2 block">Role</label>
                <Select id="role" v-model="formData.role" :options="roles" optionLabel="label" optionValue="value" placeholder="Select Role" class="w-full" />
            </div>

            <div class="field col-12 md:col-6 mb-4">
               <label for="status" class="font-medium mb-2 block">Status</label>
               <SelectButton v-model="formData.status" :options="['Active', 'Inactive']" aria-labelledby="basic" />
            </div>

            <!-- Generated Password -->
            <!-- Generated Password -->
             <div class="field col-12 mb-4" v-if="!isEditMode">
                <label for="gen-pass" class="font-medium mb-2 block">Auto-Generated Password</label>
                <InputGroup>
                    <Input 
                        :type="showPassword ? 'text' : 'password'" 
                        v-model="formData.password" 
                        placeholder="Password" 
                        class="w-full flex-1" 
                    />
                    <InputGroupAddon class="cursor-pointer" @click="showPassword = !showPassword">
                        <i :class="showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
                    </InputGroupAddon>
                    <Button 
                        type="button"
                        icon="pi pi-refresh" 
                        label="Generate" 
                        severity="help" 
                        class="flex-none"
                        @click="generatePassword" 
                        v-tooltip="'Generate Random Password'" 
                    />
                </InputGroup>
            </div>
        </div>

        <!-- SECTION 2: PERSONAL DETAILS -->
        <h6 class="text-primary font-bold mt-4 mb-3 uppercase text-sm border-bottom-1 border-200 pb-2">Personal Details</h6>

        <div class="formgrid grid">
            <div class="field col-12 mb-4">
                <label for="bio" class="font-medium mb-2 block">Bio</label>
                <TextArea id="bio" v-model="formData.bio" rows="3" autoResize placeholder="Tell us about yourself..." class="w-full" />
            </div>

            <div class="field col-12 md:col-6 mb-4">
                <label for="dob" class="font-medium mb-2 block">Date of Birth</label>
                <DateInput id="dob" v-model="formData.dob" dateFormat="dd/mm/yy" showIcon class="w-full" />
            </div>

            <div class="field col-12 md:col-6 mb-4">
                <label for="contract-period" class="font-medium mb-2 block">Contract Period (Range)</label>
                <DateRange id="contract-period" v-model="formData.contractPeriod" class="w-full" />
            </div>

            <div class="field col-12 md:col-6 mb-4">
                <label for="age" class="font-medium mb-2 block">Age: {{ formData.age }}</label>
                <Slider v-model="formData.age" :min="18" :max="100" class="mt-3" />
            </div>

            <div class="field col-12 mb-4">
                <label for="skills" class="font-medium mb-2 block">Skills (Chips)</label>
                <Chips id="skills" v-model="formData.skills" separator="," placeholder="Type skill & hit enter" class="w-full" />
            </div>
        </div>

        <!-- SECTION 3: PREFERENCES & METRICS -->
        <h6 class="text-primary font-bold mt-4 mb-3 uppercase text-sm border-bottom-1 border-200 pb-2">Settings & Metrics</h6>
        
        <div class="formgrid grid align-items-center">
            <div class="field col-12 md:col-6 mb-4">
                <label class="font-medium mb-2 block">Department (Custom Auto-complete)</label>
                <Autocomplete 
                    v-model="formData.department" 
                    placeholder="Select Department"
                    :staticList="departmentOptions"
                    searchResultKey="label"
                />
            </div>

            <div class="field col-12 md:col-6 mb-4 flex flex-column align-items-center">
                <label class="font-medium mb-3 block">Performance Score</label>
                <Knob v-model="formData.performance" :min="0" :max="100" valueTemplate="{value}%" :size="70" />
            </div>

            <div class="field col-12 md:col-6 mb-4">
                <label class="font-medium mb-2 block">Satisfaction Rating</label>
                <Rating v-model="formData.satisfaction" :cancel="false" />
            </div>

            <div class="field col-12 md:col-6 mb-4">
                <label class="font-medium mb-2 block">Theme Color</label>
                <ColorPicker v-model="formData.themeColor" />
            </div>

            <div class="field col-12 md:col-6 mb-4">
                <label class="font-medium mb-2 block">Notifications</label>
                <div class="flex align-items-center">
                    <ToggleField v-model="formData.notifications" inputId="notif" />
                    <label for="notif" class="ml-2 text-500">{{ formData.notifications ? 'Enabled' : 'Disabled' }}</label>
                </div>
            </div>

             <div class="field col-12 md:col-6 mb-4">
                <label class="font-medium mb-2 block">Contract Type</label>
                <div class="flex flex-wrap gap-3">
                    <div class="flex align-items-center">
                        <RadioButton v-model="formData.contract" inputId="fulltime" name="contract" value="Full-Time" />
                        <label for="fulltime" class="ml-2">Full-Time</label>
                    </div>
                    <div class="flex align-items-center">
                        <RadioButton v-model="formData.contract" inputId="contractor" name="contract" value="Contractor" />
                        <label for="contractor" class="ml-2">Contractor</label>
                    </div>
                </div>
            </div>
            
             <div class="field col-12 mb-4">
                <div class="flex align-items-center">
                    <Checkbox v-model="formData.terms" inputId="terms" binary />
                    <label for="terms" class="ml-2">I agree to the <a href="#" class="text-primary no-underline hover:underline">Terms & Conditions</a></label>
                </div>
            </div>
        </div>

      </div>

      <template #footer>
        <div class="flex justify-content-end gap-2 pt-3 border-top-1 border-200">
            <Button label="Cancel" icon="pi pi-times" @click="closeDrawer" text severity="secondary" />
            <Button :label="isEditMode ? 'Update User' : 'Create User'" icon="pi pi-check" @click="handleSave" autofocus />
        </div>
      </template>
    </Drawer>
</template>

<script setup>
import { ref, watch, computed, toRef } from 'vue'
import { useToast } from 'primevue/usetoast'
import { useUsersStore } from '@/stores/usersStore'

// Components
// Library Components
import Button from '@/components/Library/Button.vue'
import Drawer from 'primevue/drawer'
// Actually, let's just use PrimeVue Sidebar for container but wrap inputs.
import Input from '@/components/Library/Input.vue'
import Select from '@/components/Library/Select.vue'
import TextArea from '@/components/Library/TextArea.vue'
import DateInput from '@/components/Library/DateInput.vue'
import DateRange from '@/components/Library/DateRange.vue'
import Slider from '@/components/Library/Slider.vue'
import Chips from '@/components/Library/Chips.vue'
import Knob from '@/components/Library/Knob.vue'
import Rating from '@/components/Library/Rating.vue'
import ColorPicker from '@/components/Library/ColorPicker.vue'
import ToggleField from '@/components/Library/ToggleField.vue'
import RadioButton from '@/components/Library/RadioButton.vue'
import Checkbox from '@/components/Library/Checkbox.vue'
import SelectButton from '@/components/Library/SelectButton.vue'
import Autocomplete from '@/components/Library/Autocomplete.vue'
import InputGroup from '@/components/Library/InputGroup.vue'
import InputGroupAddon from '@/components/Library/InputGroupAddon.vue'

const props = defineProps({
    visible: Boolean,
    user: Object
})

const emit = defineEmits(['update:visible', 'saved'])

const toast = useToast()
const usersStore = useUsersStore()

// State
const formData = ref({})
const showPassword = ref(false)
const isEditMode = computed(() => !!props.user)
const visibleProxy = computed({
    get: () => props.visible,
    set: (val) => emit('update:visible', val)
})

// Options
const roles = computed(() => usersStore.roles)
const departments = ref(['Engineering', 'Human Resources', 'Marketing', 'Sales', 'Finance', 'Legal', 'Product'])
const departmentOptions = computed(() => departments.value.map(d => ({ label: d })))

// Watch user prop to reset form
watch(() => props.user, (newUser) => {
    if (newUser) {
        formData.value = { ...newUser }
    } else {
        resetForm()
    }
}, { immediate: true })

function resetForm() {
    formData.value = { 
        name: '', 
        email: '', 
        role: null, 
        status: 'Active', 
        password: '',
        bio: '',
        dob: null,
        contractPeriod: null, 
        age: 25,
        skills: [],
        department: '',
        performance: 75,
        satisfaction: 4,
        themeColor: '405189',
        notifications: true,
        contract: 'Full-Time',
        terms: false
    }
}

const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let password = '';
    for (let i = 0; i < 12; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    formData.value.password = password;
    toast.add({ severity: 'info', summary: 'Generated', detail: 'New random password created', life: 2000 });
}

const closeDrawer = () => {
    visibleProxy.value = false
}

const handleSave = () => {
    if (formData.value.name && formData.value.email) {
        if (isEditMode.value) {
            usersStore.updateUser(formData.value)
            toast.add({ severity: 'success', summary: 'Successful', detail: 'User Updated', life: 3000 })
        } else {
            usersStore.addUser(formData.value)
            toast.add({ severity: 'success', summary: 'Successful', detail: 'User Created', life: 3000 })
        }
        emit('saved')
        closeDrawer()
    } else {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Name and Email are required', life: 3000 })
    }
}
</script>

<style scoped>
.formgrid .field {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
}
</style>
