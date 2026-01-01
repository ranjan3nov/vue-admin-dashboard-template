<template>
  <div class="auth-page-wrapper">
    <div class="auth-cover-wrapper">
      <!-- Left Side: Image & Quote -->
      <div class="auth-bg">
        <div class="text-center" style="max-width: 400px;">
          <h1 class="text-white mb-4" style="font-size: 36px;">Comprog</h1>
          <i class="ri-double-quotes-l text-white opacity-50" style="font-size:40px;"></i>
          <p class="text-white text-xl font-italic mt-3 line-height-3">
            "The best solution for your business management needs."
          </p>
        </div>
      </div>

      <!-- Right Side: Form -->
      <div class="auth-form">
        <div class="auth-content">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Auth Layout - Split Screen Design
</script>

<style scoped>
.auth-page-wrapper {
    min-height: 100vh;
    width: 100%;
    background-color: var(--surface-card);
}

.auth-cover-wrapper {
    display: flex;
    width: 100%;
    min-height: 100vh;
    overflow: hidden;
}

.auth-bg {
    width: 50%;
    background-color: var(--color-primary); /* Fallback */
    background-image: linear-gradient(135deg, var(--color-primary), #0a1832);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    padding: 40px;
    border-bottom-right-radius: 200px; /* Curve effect */
}

.auth-bg::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, rgba(255, 255, 255, 0.1), transparent 60%);
    pointer-events: none;
}

.auth-form {
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    background-color: var(--surface-card);
}

.auth-content {
    width: 100%;
    max-width: 450px;
}

/* Responsive: Stack on mobile */
@media (max-width: 991px) {
    .auth-bg {
        display: none;
    }
    .auth-form {
        width: 100%;
    }
}
</style>
