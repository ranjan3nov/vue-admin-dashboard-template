<template>
  <div>
    <div class="text-center mb-5">
      <h5 class="text-primary text-xl font-medium mb-2">Welcome Back !</h5>
      <p class="text-500">Sign in to continue to Comprog.</p>
    </div>

    <form @submit.prevent="handleLogin">
      <div class="mb-4">
          <label for="email" class="block text-900 font-medium mb-2">Email</label>
          <InputText id="email" v-model="email" type="text" class="w-full" placeholder="Enter email address" />
      </div>

      <div class="mb-4">
          <div class="flex align-items-center justify-content-between mb-2">
              <label for="password" class="text-900 font-medium">Password</label>
              <router-link to="/auth/password-reset" class="text-500 text-sm no-underline hover:text-primary transition-colors">Forgot password?</router-link>
          </div>
          <Password id="password" v-model="password" :feedback="false" toggleMask class="w-full" inputClass="w-full" placeholder="Enter password" />
      </div>

      <div class="mb-4">
        <Button label="Sign In" type="submit" class="w-full" :loading="loading" />
      </div>
      
      <div class="text-center">
          <p class="text-500 mb-0">Don't have an account? <a href="#" class="text-primary font-bold no-underline cursor-pointer">Sign up</a></p>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('admin@example.com')
const password = ref('')
const loading = ref(false)

const handleLogin = async () => {
    loading.value = true
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // Perform login (mock)
    const success = authStore.login(email.value, password.value)
    
    if (success) {
        router.push('/')
    }
    loading.value = false
}
</script>
