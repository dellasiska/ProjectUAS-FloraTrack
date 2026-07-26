<template>
  <div class="flex min-h-screen bg-[#F8F7F2]">

    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col">

      <!-- Navbar (Dashboard Only) -->
      <Navbar v-if="route.path === '/dashboard'" />

      <!-- Page Content -->
      <main class="flex-1 p-8">
        <RouterView />
      </main>

    </div>

  </div>
</template>

<script setup>
import { RouterView, useRoute } from 'vue-router'

import Sidebar from './Sidebar.vue'
import Navbar from './Navbar.vue'

const route = useRoute()
</script>