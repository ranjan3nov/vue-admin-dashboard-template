
<script setup>
import Textarea from 'primevue/textarea';

defineProps({
    modelValue: String
});
defineEmits(['update:modelValue']);
</script>

<template>
    <Textarea :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" v-bind="$attrs" />
</template>
