
<script setup>
import Paginator from 'primevue/paginator';

const props = defineProps({
    first: { type: Number, default: 0 },
    rows: { type: Number, default: 10 },
    totalRecords: { type: Number, required: true },
    rowsPerPageOptions: { type: Array, default: () => [5, 10, 20, 50] }
});

const emit = defineEmits(['page']);

const onPage = (event) => {
    emit('page', event);
};
</script>

<template>
    <div class="flex flex-column md:flex-row align-items-center justify-content-between px-2">
        <span class="text-500 text-sm hidden md:block">
            Showing {{ first + 1 }} to {{ Math.min(first + rows, totalRecords) }} of {{ totalRecords }} entries
        </span>
        <Paginator 
            :first="first"
            :rows="rows" 
            :totalRecords="totalRecords" 
            :rowsPerPageOptions="rowsPerPageOptions"
            @page="onPage" 
            v-bind="$attrs"
            template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
            class="p-0 border-none bg-transparent"
        />
    </div>
</template>

