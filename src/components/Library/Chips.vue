
<script setup>
import AutoComplete from 'primevue/autocomplete';

defineProps({
    modelValue: Array
});
defineEmits(['update:modelValue']);
</script>

<template>
    <AutoComplete 
        :modelValue="modelValue" 
        @update:modelValue="$emit('update:modelValue', $event)" 
        multiple
        typeahead
        v-bind="$attrs" 
    />
</template>
