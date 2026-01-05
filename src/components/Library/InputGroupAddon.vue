
<script setup>
import InputGroupAddon from 'primevue/inputgroupaddon';
</script>

<template>
    <InputGroupAddon v-bind="$attrs">
        <slot />
    </InputGroupAddon>
</template>
