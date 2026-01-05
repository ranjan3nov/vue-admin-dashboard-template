
<script setup>
import RadioButton from 'primevue/radiobutton';
defineProps({ modelValue: [String, Number, Boolean], value: [String, Number, Boolean] });
defineEmits(['update:modelValue']);
</script>
<template>
    <RadioButton :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)" :value="value" v-bind="$attrs" />
</template>
