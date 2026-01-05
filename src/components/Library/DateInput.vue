
<script setup>
import DatePicker from 'primevue/datepicker';

defineProps({
    modelValue: [Date, Array, String],
    dateFormat: { type: String, default: 'dd/mm/yy' },
    showIcon: { type: Boolean, default: true }
});
defineEmits(['update:modelValue']);
</script>

<template>
    <DatePicker :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" :dateFormat="dateFormat" :showIcon="showIcon" v-bind="$attrs" />
</template>
