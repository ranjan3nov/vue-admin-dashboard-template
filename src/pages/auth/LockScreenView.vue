<template>
  <div class="text-center">
    <div class="mb-4">
      <h5 class="text-primary text-xl font-medium mb-2">Lock Screen</h5>
      <p class="text-500">Enter your password to unlock the screen!</p>
    </div>

    <div class="mb-5">
        <div class="surface-100 border-circle flex align-items-center justify-content-center mx-auto p-1" style="width: 80px; height: 80px;">
            <div class="bg-primary border-circle flex align-items-center justify-content-center w-full h-full">
                 <i class="ri-user-smile-line text-4xl text-white"></i>
            </div>
        </div>
        <h5 class="text-900 font-semibold mt-3 text-lg">Admin User</h5>
    </div>

    <form @submit.prevent="unlock">
      <div class="mb-4 text-left">
        <label for="password" class="block text-900 font-medium mb-2">Password</label>
        <Password id="password" v-model="password" :feedback="false" toggleMask class="w-full" inputClass="w-full" placeholder="Enter password" autofocus />
      </div>
      
      <Button label="Unlock" type="submit" class="w-full" />
      
      <div class="mt-4 text-center">
          <p class="text-500 mb-0">Not you? <router-link to="/auth/signin" class="text-primary font-bold no-underline cursor-pointer">Sign In</router-link></p>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import Password from 'primevue/password'

const router = useRouter()
const password = ref('')

const unlock = () => {
  if (password.value) {
    router.push('/')
  }
}
</script>
