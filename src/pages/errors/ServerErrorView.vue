<template>
  <div class="text-center">
    <div class="mb-5">
      <div class="text-500 text-8xl font-light opacity-50" style="line-height:1">500</div>
    </div>
    
    <h4 class="text-primary font-bold text-2xl mb-3">Internal Server Error!</h4>
    <p class="text-500 mb-5 text-lg">Server Error 500. We're not exactly sure what happened, but our servers say something is wrong.</p>
    
    <router-link to="/">
      <Button label="Back to home" icon="ri-home-line" class="p-button-primary" />
    </router-link>
  </div>
</template>

<script setup>
import Button from 'primevue/button'
</script>
