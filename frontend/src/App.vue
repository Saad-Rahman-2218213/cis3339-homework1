<script setup>
import NavBar from './components/NavBar.vue'
import ToastMessage from './components/ToastMessage.vue'
</script>

<template>
  <a class="skip-link" href="#main">Skip to main content</a>
  <NavBar />
  <ToastMessage />
  <main id="main" class="container">
    <RouterView />
  </main>
</template>
