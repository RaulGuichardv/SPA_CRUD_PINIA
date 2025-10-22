<template>
  <div class="container">
    <NavBar />
    <main class="content">
      <router-view />
    </main>

  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>
