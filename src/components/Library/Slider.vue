
<script setup>
import Slider from 'primevue/slider';

defineProps({
    modelValue: Number
});
defineEmits(['update:modelValue']);
</script>

<template>
    <Slider :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" v-bind="$attrs" />
</template>
