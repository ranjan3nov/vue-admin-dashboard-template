
<script setup>
import InputText from 'primevue/inputtext';

defineProps({
    modelValue: String
});
defineEmits(['update:modelValue']);
</script>

<template>
    <InputText :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" v-bind="$attrs" />
</template>
