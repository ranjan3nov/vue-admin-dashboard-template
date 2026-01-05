
<script setup>
import SelectButton from 'primevue/selectbutton';
defineProps({ modelValue: [String, Number, Object], options: Array });
defineEmits(['update:modelValue']);
</script>
<template>
    <SelectButton :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" :options="options" v-bind="$attrs" />
</template>
