
<script setup>
import Rating from 'primevue/rating';

defineProps({
    modelValue: Number
});
defineEmits(['update:modelValue']);
</script>

<template>
    <Rating :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" v-bind="$attrs" />
</template>
