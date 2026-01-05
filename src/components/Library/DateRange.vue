
<script setup>
import DatePicker from 'primevue/datepicker';

defineProps({
    modelValue: Array,
    dateFormat: { type: String, default: 'dd/mm/yy' },
    placeholder: { type: String, default: 'Start - End Date' }
});
defineEmits(['update:modelValue']);
</script>

<template>
    <DatePicker 
        :modelValue="modelValue" 
        @update:modelValue="$emit('update:modelValue', $event)" 
        selectionMode="range" 
        :manualInput="false" 
        :dateFormat="dateFormat" 
        showIcon 
        :placeholder="placeholder"
        v-bind="$attrs" 
    />
</template>
