
<script setup>
import Knob from 'primevue/knob';

defineProps({
    modelValue: Number
});
defineEmits(['update:modelValue']);
</script>

<template>
    <Knob :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" v-bind="$attrs" />
</template>
