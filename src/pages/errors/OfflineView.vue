<template>
  <div class="text-center">
    <div class="mb-5 text-500 opacity-50" style="font-size: 80px;">
       <i class="ri-wifi-off-line"></i>
    </div>
    
    <h4 class="text-900 font-bold text-2xl mb-3">We're currently offline</h4>
    <p class="text-500 mb-5 text-lg">
      We can't show you this content because you aren't connected to the internet. 
      When you're back online refresh the page or hit the button below.
    </p>
    
    <Button label="Refresh" icon="ri-refresh-line" class="p-button-primary" @click="refresh" />
  </div>
</template>

<script setup>
import Button from 'primevue/button'

const refresh = () => {
    window.location.reload()
}
</script>
