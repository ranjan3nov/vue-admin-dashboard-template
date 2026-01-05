
<script setup>
import Select from 'primevue/select';

defineProps({
    modelValue: [String, Number, Object],
    options: Array,
    optionLabel: String,
    optionValue: String
});
defineEmits(['update:modelValue']);
</script>

<template>
    <Select :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" :options="options" :optionLabel="optionLabel" :optionValue="optionValue" v-bind="$attrs" />
</template>
