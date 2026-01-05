<script setup>
import { ref, computed } from 'vue'
import Select from './Select.vue'
import Input from './Input.vue'
import Button from './Button.vue'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'

const props = defineProps({
    filters: Object
})

const emit = defineEmits(['update:filters', 'clear'])

const localFilters = computed({
    get: () => props.filters,
    set: (val) => emit('update:filters', val)
})

const clearFilters = () => {
    emit('clear')
}
</script>

<template>
    <div class="flex flex-column md:flex-row align-items-center mb-4 gap-3">
        <!-- Search -->
        <IconField iconPosition="left" class="w-full md:w-20rem">
            <InputIcon class="pi pi-search" />
            <Input 
                id="search" 
                v-model="localFilters.search" 
                placeholder="Search..." 
                class="w-full" 
            />
        </IconField>
        
        <!-- Filters & Actions -->
        <div class="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <Select 
                id="role-filter"
                v-model="localFilters.role" 
                :options="[
                    { label: 'All Roles', value: null },
                    { label: 'Admin', value: 'Admin' },
                    { label: 'Editor', value: 'Editor' },
                    { label: 'Viewer', value: 'Viewer' }
                ]"
                optionLabel="label"
                optionValue="value"
                placeholder="Role"
                class="w-10rem"
                showClear
            />
            
            <Select 
                id="status-filter"
                v-model="localFilters.status" 
                :options="[
                    { label: 'All Statuses', value: null },
                    { label: 'Active', value: 'Active' },
                    { label: 'Inactive', value: 'Inactive' }
                ]"
                optionLabel="label"
                optionValue="value"
                placeholder="Status"
                class="w-10rem"
                showClear
            />

            <!-- Clear Button -->
            <Button 
                label="Clear"
                @click="clearFilters" 
                severity="secondary"
                outlined
            />
        </div>
    </div>
</template>

<style scoped>
:deep(.p-select-label) {
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
}
</style>
