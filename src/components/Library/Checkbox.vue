
<script setup>
import Checkbox from 'primevue/checkbox';

defineProps({
    modelValue: [Boolean, Array],
    binary: Boolean
});
defineEmits(['update:modelValue']);
</script>

<template>
    <Checkbox :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" :binary="binary" v-bind="$attrs" />
</template>
