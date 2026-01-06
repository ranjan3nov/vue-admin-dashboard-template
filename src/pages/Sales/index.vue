<template>
    <div class="flex h-full relative">
        <!-- Page-Level Sidebar (Customers) -->
        <div class="w-20rem surface-card border-right-1 surface-border flex flex-column h-full">
            <div class="p-3">
                <InputText v-model="customerSearch" placeholder="Search Customers..." class="w-full" />
            </div>
            
            <div class="px-3 py-2 text-700 font-bold bg-gray-50 text-sm">
                CUSTOMERS
            </div>

            <div class="flex-1 overflow-y-auto">
                <ul class="list-none p-0 m-0">
                    <li v-for="customer in filteredCustomers" :key="customer.id" 
                        class="p-3 border-bottom-1 surface-border hover:surface-100 cursor-pointer transition-colors transition-duration-150"
                        :class="{'surface-100': selectedCustomer?.id === customer.id}"
                        @click="selectCustomer(customer)">
                        <span class="text-900 font-medium">{{ customer.name }}</span>
                    </li>
                </ul>
            </div>
        </div>

        <!-- Main Content (Invoices Table) -->
        <div class="flex-1 flex flex-column h-full overflow-hidden bg-white">
            <!-- Header -->
            <div class="p-4 flex align-items-center justify-content-between border-bottom-1 surface-border">
                <h2 class="m-0 text-2xl text-900 font-semibold text-color">Sales Invoices</h2>
            </div>

            <!-- Toolbar -->
            <div class="p-3 flex align-items-center gap-3">
                <div class="flex-1">
                    <InputText v-model="globalSearch" placeholder="Search" class="w-full" style="max-width: 30rem" />
                </div>
                <!-- Column Visibility Toggle -->
                <Button icon="pi pi-bars" severity="secondary" text rounded class="p-button-lg" @click="toggleColumnToggler" />
                <Popover ref="columnToggler">
                    <div class="flex flex-column gap-2 p-3 w-15rem">
                        <span class="font-bold text-900 mb-2 block">Column Visibility</span>
                        <div v-for="col in columns" :key="col.field" class="flex align-items-center">
                            <Checkbox v-model="selectedColumnFields" :inputId="col.field" :value="col.field" />
                            <label :for="col.field" class="ml-2 cursor-pointer">{{ col.header }}</label>
                        </div>
                    </div>
                </Popover>
            </div>

            <!-- Table Container -->
            <div class="flex-1 overflow-y-auto px-4 pb-4">
               <Table 
                    :value="paginatedInvoices" 
                    dataKey="id"
                    class="p-datatable-sm custom-sales-table"
                    scrollable 
                    scrollHeight="flex"
                >
                    <Column v-if="selectedColumnFields.includes('sn')" field="sn" header="SN" style="width: 3rem"></Column>
                    
                    <Column v-if="selectedColumnFields.includes('id')" field="id" header="Invoice ID" style="min-width: 10rem">
                        <template #header>
                            <div class="flex align-items-center gap-2">
                                <span>Invoice ID</span>
                                <i class="pi pi-filter text-color-secondary cursor-pointer" @click="toggleFilter($event, 'id')"></i>
                            </div>
                        </template>
                    </Column>

                    <Column v-if="selectedColumnFields.includes('amount')" field="amount" header="Bill Amount" style="min-width: 8rem" class="font-bold">
                        <template #body="{ data }">{{ formatCurrency(data.amount) }}</template>
                    </Column>

                    <Column v-if="selectedColumnFields.includes('fare')" field="fare" header="Fare" style="min-width: 6rem">
                        <template #body="{ data }">{{ formatCurrency(data.fare) }}</template>
                    </Column>

                    <Column v-if="selectedColumnFields.includes('paymentMethod')" field="paymentMethod" header="Payment Method" style="min-width: 10rem">
                        <template #header>
                             <div class="flex align-items-center gap-2">
                                <span>Payment Method</span>
                                <i class="pi pi-filter text-color-secondary cursor-pointer"></i>
                            </div>
                        </template>
                    </Column>

                    <Column v-if="selectedColumnFields.includes('saleValue')" field="saleValue" header="Sale Value" style="min-width: 8rem">
                         <template #body="{ data }">{{ formatCurrency(data.saleValue) }}</template>
                    </Column>

                    <Column v-if="selectedColumnFields.includes('receiptAmount')" field="receiptAmount" header="Receipt Amount" style="min-width: 8rem">
                         <template #body="{ data }">{{ formatCurrency(data.receiptAmount) }}</template>
                    </Column>

                    <Column v-if="selectedColumnFields.includes('customer')" field="customer" header="Customer" style="min-width: 12rem">
                        <template #header>
                             <div class="flex align-items-center gap-2">
                                <span>Customer</span>
                                <i class="pi pi-filter text-color-secondary cursor-pointer"></i>
                            </div>
                        </template>
                    </Column>

                    <!-- Footer for Totals -->
                    <template #footer>
                        <tr class="font-bold text-900 bg-gray-50">
                            <td colspan="2" class="text-right p-3">Total</td>
                            <td class="p-3">{{ formatCurrency(totals.amount) }}</td>
                            <td class="p-3">{{ formatCurrency(totals.fare) }}</td>
                            <td></td>
                            <td class="p-3">{{ formatCurrency(totals.saleValue) }}</td>
                            <td class="p-3">{{ formatCurrency(totals.receiptAmount) }}</td>
                            <td></td>
                        </tr>
                    </template>
                </Table>
            </div>
            
            <!-- Pagination Controls (Standardized Footer) -->
             <div class="p-4 border-top-1 surface-border">
                  <Pagination 
                    :first="paginationState.first"
                    :rows="paginationState.rows"
                    :totalRecords="filteredInvoices.length"
                    @page="onPageChange"
                  />
            </div>
        </div>
        
        <!-- Custom Filter Overlay (Example for Invoice ID) -->
        <Popover ref="filterOp">
             <div class="p-3 flex flex-column gap-3 w-15rem">
                <InputText v-model="filters.id" placeholder="Search Invoice ID..." />
                <div class="flex justify-content-end gap-2">
                    <Button label="Clear" size="small" severity="secondary" @click="clearFilter('id')" />
                    <Button label="Apply" size="small" @click="applyFilter" />
                </div>
            </div>
        </Popover>

    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import InputText from 'primevue/inputtext'
import Button from '@/components/Library/Button.vue'
import Table from '@/components/Library/Table.vue'
import Column from 'primevue/column'
import Pagination from '@/components/Library/Pagination.vue'
import Popover from 'primevue/popover'
import Checkbox from 'primevue/checkbox'

// --- Mock Data ---
const customers = ref([
    { id: 1, name: 'ARORA LASSI' },
    { id: 2, name: 'CURRY LEAF ( YASH FOOD)' },
    { id: 3, name: 'TEST MODE' },
    { id: 4, name: 'PUNJABI DHABA' },
    { id: 5, name: 'SPICE GARDEN' },
    { id: 6, name: 'GREEN VALLEY' },
    { id: 7, name: 'ROYAL KITCHEN' }
])

const invoices = ref([
    { id: 'SI-2512-0001', sn: 1, amount: 2619.05, fare: 0.00, paymentMethod: 'CREDIT', saleValue: 2619.05, receiptAmount: 0.00, customer: 'ARORA LASSI' },
    { id: 'SI-2512-0002', sn: 2, amount: 1398.31, fare: 0.00, paymentMethod: 'CREDIT', saleValue: 1398.31, receiptAmount: 0.00, customer: 'CURRY LEAF ( YASH FOOD)' },
    { id: 'SI-2512-0003', sn: 3, amount: 1398.31, fare: 0.00, paymentMethod: 'CREDIT', saleValue: 1398.31, receiptAmount: 0.00, customer: 'TEST MODE' },
    { id: 'SI-2512-0004', sn: 4, amount: 500.00, fare: 20.00, paymentMethod: 'CASH', saleValue: 520.00, receiptAmount: 520.00, customer: 'PUNJABI DHABA' },
    { id: 'SI-2512-0005', sn: 5, amount: 1200.50, fare: 0.00, paymentMethod: 'CREDIT', saleValue: 1200.50, receiptAmount: 0.00, customer: 'SPICE GARDEN' }
])

// --- State ---
const customerSearch = ref('')
const selectedCustomer = ref(null)
const globalSearch = ref('')
const paginationState = ref({ first: 0, rows: 10 })
const filterOp = ref(null)
const columnToggler = ref(null) // Ref for the column toggler popover
const activeFilterField = ref(null)
const filters = ref({
    id: ''
})

// --- Computed ---
const filteredCustomers = computed(() => {
    if (!customerSearch.value) return customers.value
    return customers.value.filter(c => c.name.toLowerCase().includes(customerSearch.value.toLowerCase()))
})

const filteredInvoices = computed(() => {
    let result = invoices.value

    // Filter by Selected Customer
    if (selectedCustomer.value) {
        result = result.filter(inv => inv.customer === selectedCustomer.value.name)
    }

    // Filter by Global Search
    if (globalSearch.value) {
        const term = globalSearch.value.toLowerCase()
        result = result.filter(inv => 
            inv.id.toLowerCase().includes(term) || 
            inv.customer.toLowerCase().includes(term) ||
            inv.paymentMethod.toLowerCase().includes(term)
        )
    }

    // Filter by ID (Popover)
    if (filters.value.id) {
        result = result.filter(inv => inv.id.toLowerCase().includes(filters.value.id.toLowerCase()))
    }

    return result
})

const paginatedInvoices = computed(() => {
    const start = paginationState.value.first
    const end = start + paginationState.value.rows
    return filteredInvoices.value.slice(start, end)
})

const totals = computed(() => {
    return filteredInvoices.value.reduce((acc, curr) => {
        acc.amount += curr.amount
        acc.fare += curr.fare
        acc.saleValue += curr.saleValue
        acc.receiptAmount += curr.receiptAmount
        return acc
    }, { amount: 0, fare: 0, saleValue: 0, receiptAmount: 0 })
})

// --- Methods ---
const columns = ref([
    { field: 'sn', header: 'SN' },
    { field: 'id', header: 'Invoice ID' },
    { field: 'amount', header: 'Bill Amount' },
    { field: 'fare', header: 'Fare' },
    { field: 'paymentMethod', header: 'Payment Method' },
    { field: 'saleValue', header: 'Sale Value' },
    { field: 'receiptAmount', header: 'Receipt Amount' },
    { field: 'customer', header: 'Customer' }
])

// Use selectedColumnFields to track which columns are checked
const selectedColumnFields = ref(columns.value.map(c => c.field))

// Computed to return the actual column objects based on selected fields
const selectedColumns = computed(() => {
    return columns.value.filter(col => selectedColumnFields.value.includes(col.field))
})

const toggleColumnToggler = (event) => {
    columnToggler.value.toggle(event)
}

const selectCustomer = (customer) => {
    if (selectedCustomer.value?.id === customer.id) {
        selectedCustomer.value = null // Deselect
    } else {
        selectedCustomer.value = customer
    }
}

const toggleFilter = (event, field) => {
    activeFilterField.value = field
    filterOp.value.toggle(event)
}

const applyFilter = () => {
    filterOp.value.hide()
}

const clearFilter = (field) => {
    filters.value[field] = ''
    filterOp.value.hide()
}

const onPageChange = (event) => {
    paginationState.value.first = event.first
    paginationState.value.rows = event.rows
}

const formatCurrency = (value) => {
    return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
</script>

<style scoped>
.custom-sales-table :deep(.p-datatable-thead > tr > th) {
    background-color: #fff;
    color: #374151;
    font-weight: 700;
    border-bottom: 2px solid #e5e7eb;
    padding: 1rem 0.5rem;
}

.custom-sales-table :deep(.p-datatable-tbody > tr > td) {
    padding: 0.75rem 0.5rem;
    color: #4b5563;
}
</style>
