<template>
  <aside class="w-64 bg-white border-r border-gray-200 flex flex-col">

    <div class="px-6 py-8">
      <h1 class="text-2xl font-bold text-[#5C7C4F]">
        🌿 FloraTrack
      </h1>

      <p class="text-sm text-gray-500 mt-1">
        Plant Management System
      </p>
    </div>

    <nav class="flex-1 px-4">

      <RouterLink to="/dashboard" class="menu-item">
        Dashboard
      </RouterLink>

      <RouterLink to="/plants" class="menu-item">
        Plants
      </RouterLink>

      <RouterLink to="/schedule" class="menu-item">
        Schedule
      </RouterLink>

      <RouterLink to="/categories" class="menu-item">
        Categories
      </RouterLink>

      <RouterLink to="/about" class="menu-item">
        About
      </RouterLink>

    </nav>

    <div class="p-6 border-t text-sm text-gray-400">
      FloraTrack © 2026
    </div>

  </aside>
</template>

<style scoped>
.menu-item {
  display: block;
  padding: 12px 16px;
  margin-bottom: 10px;
  border-radius: 12px;
  color: #4b5563;
  font-weight: 500;
  transition: .3s;
}

.menu-item:hover {
  background: #EEF5E5;
  color: #5C7C4F;
}

.router-link-active {
  background: #EEF5E5;
  color: #5C7C4F;
  font-weight: 700;
}
</style>