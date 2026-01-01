<template>
  <div class="text-center">
    <div class="mb-5">
      <div class="text-primary text-8xl font-bold opacity-20" style="line-height:1">404</div>
    </div>
    
    <div class="mb-4 text-warning text-6xl">
       <i class="ri-error-warning-line"></i>
    </div>
    
    <h4 class="text-900 font-bold text-2xl mb-3">Sorry, Page not Found 😭</h4>
    <p class="text-500 mb-5 text-lg">The page you are looking for not available!</p>
    
    <router-link to="/">
      <Button label="Back to home" icon="ri-home-line" class="p-button-primary" />
    </router-link>
  </div>
</template>

<script setup>
import Button from 'primevue/button'
</script>
