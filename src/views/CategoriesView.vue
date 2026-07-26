<template>
  <div class="space-y-8">

    <div>
      <h1 class="text-3xl font-bold text-gray-800">
        Plant Categories 🍃
      </h1>

      <p class="text-gray-500 mt-2">
        Browse your plants by category.
      </p>
    </div>

    <div class="grid grid-cols-3 gap-6">

      <div
        v-for="category in categories"
        :key="category.name"
        class="bg-white rounded-2xl p-6 shadow-sm"
      >

        <h2 class="text-xl font-bold text-[#5C7C4F]">
          {{ category.name }}
        </h2>

        <p class="text-gray-500 mt-2">
          {{ category.total }} Plants
        </p>

      </div>

    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePlantStore } from '../stores/plantStore'

const plantStore = usePlantStore()

const categories = computed(() => {
  const result = {}

  plantStore.plants.forEach(plant => {
    if (!result[plant.category]) {
      result[plant.category] = 0
    }

    result[plant.category]++
  })

  return Object.keys(result).map(category => ({
    name: category,
    total: result[category]
  }))
})
</script>