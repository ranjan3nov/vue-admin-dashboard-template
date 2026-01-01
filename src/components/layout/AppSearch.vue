<template>
    <Dialog v-model:visible="visible" modal :showHeader="false" :style="{ width: '600px', maxWidth: '90vw' }" contentClass="p-0 border-round-xl overflow-hidden" :breakpoints="{ '960px': '75vw', '641px': '100vw' }">
      <div class="flex flex-column h-full">
        <!-- Search Header -->
        <div class="flex align-items-center p-4 border-bottom-1 surface-border">
          <i class="pi pi-search text-2xl text-primary mr-3"></i>
          <InputText 
            v-model="searchQuery" 
            placeholder="Search invoices..." 
            class="flex-1 border-none shadow-none text-xl p-0" 
            autofocus 
            autocomplete="off" 
            @keydown.esc="closeSearch" 
            @keydown="handleKeydown"
          />
        </div>
        
        <!-- Search Body -->
        <div class="p-4" style="min-height: 200px;">
            <div v-if="searchQuery && filteredResults.length > 0" class="search-results">
                <h6 class="text-xs font-bold text-500 uppercase mb-3 px-2">Results</h6>
                <ul class="list-none p-0 m-0">
                    <li v-for="(item, index) in filteredResults" 
                        :key="item.label" 
                        class="flex align-items-center p-3 border-round cursor-pointer transition-colors transition-duration-150"
                        :class="[selectedIndex === index ? 'surface-hover text-primary' : 'hover:surface-hover text-700']"
                        @click="navigateTo(item.to)"
                        @mouseenter="selectedIndex = index"
                    >
                        <span class="flex align-items-center justify-content-center surface-100 border-round mr-3" style="width: 32px; height: 32px;">
                            <i :class="[item.icon, 'text-600']"></i>
                        </span>
                        <span class="font-medium">{{ item.label }}</span>
                        <i class="pi pi-angle-right ml-auto text-400"></i>
                    </li>
                </ul>
            </div>
            <div v-else-if="searchQuery && filteredResults.length === 0" class="flex flex-column align-items-center justify-content-center h-full py-6 text-500">
                <i class="pi pi-info-circle text-4xl mb-3"></i>
                <span>No results found for "{{ searchQuery }}"</span>
            </div>
            <div v-else class="flex flex-column align-items-center justify-content-center h-full py-6 text-500">
                <p class="m-0">No recent searches</p>
            </div>
        </div>

        <!-- Search Footer -->
        <div class="flex align-items-center justify-content-between p-3 surface-50 border-top-1 surface-border">
            <div class="flex gap-3 text-xs text-600">
                <span class="flex align-items-center gap-1">
                    <kbd class="surface-100 border-1 border-200 border-round px-1 font-mono text-xs">↵</kbd>
                    <span>to select</span>
                </span>
                <span class="flex align-items-center gap-1">
                    <kbd class="surface-100 border-1 border-200 border-round px-1 font-mono text-xs">↓</kbd>
                    <kbd class="surface-100 border-1 border-200 border-round px-1 font-mono text-xs">↑</kbd>
                    <span>to navigate</span>
                </span>
                <span class="flex align-items-center gap-1">
                    <kbd class="surface-100 border-1 border-200 border-round px-1 font-mono text-xs">esc</kbd>
                    <span>to close</span>
                </span>
            </div>
        </div>
      </div>
    </Dialog>
</template>

<script setup>
import { ref, computed, watch, defineModel } from 'vue'
import { useRouter } from 'vue-router'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'

const router = useRouter()
const visible = defineModel('visible') // Two-way binding for visibility

const searchQuery = ref('')
const selectedIndex = ref(-1)

const searchItems = [
  { label: 'Dashboard', icon: 'ri-dashboard-line', to: '/' },
  { label: 'Users', icon: 'ri-user-line', to: '/users' },
  { label: 'Profile', icon: 'ri-profile-line', to: '/profile' },
  { label: 'Settings', icon: 'ri-settings-line', to: '/settings' }
]

const filteredResults = computed(() => {
  if (!searchQuery.value) return []
  return searchItems.filter(item => 
    item.label.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

watch(searchQuery, () => {
  selectedIndex.value = -1
})

function closeSearch() {
  visible.value = false
}

function handleKeydown(e) {
  const results = filteredResults.value
  if (results.length === 0) return

  if (e.key === 'ArrowDown') {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value + 1) % results.length
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    selectedIndex.value = (selectedIndex.value - 1 + results.length) % results.length
  } else if (e.key === 'Enter') {
    e.preventDefault()
    if (selectedIndex.value >= 0 && selectedIndex.value < results.length) {
      navigateTo(results[selectedIndex.value].to)
    } else if (results.length > 0) {
      navigateTo(results[0].to)
    }
  }
}

function navigateTo(path) {
  router.push(path)
  visible.value = false
  searchQuery.value = ''
  selectedIndex.value = -1
}
</script>
