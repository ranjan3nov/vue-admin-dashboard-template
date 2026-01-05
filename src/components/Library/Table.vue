
<script setup>
import DataTable from 'primevue/datatable';
</script>
<template>
    <DataTable v-bind="$attrs">
        <slot />
    </DataTable>
</template>
