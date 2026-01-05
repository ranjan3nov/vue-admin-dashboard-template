
<script setup>
import ColorPicker from 'primevue/colorpicker';

defineProps({
    modelValue: String
});
defineEmits(['update:modelValue']);
</script>

<template>
    <ColorPicker :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" v-bind="$attrs" />
</template>
