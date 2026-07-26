<template>
  <div class="space-y-8">

    <div>
      <h1 class="text-3xl font-bold text-gray-800">
        Watering Schedule 💧
      </h1>

      <p class="text-gray-500 mt-2">
        Keep track of your plant watering schedule.
      </p>
    </div>

    <div class="grid grid-cols-2 gap-6">

      <div
        v-for="plant in plantStore.plants"
        :key="plant.id"
        class="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4"
      >

        <img
          :src="plant.image"
          class="w-20 h-20 rounded-xl object-cover"
        />

        <div class="flex-1">

          <h3 class="font-bold text-lg">
            {{ plant.name }}
          </h3>

          <p class="text-gray-500">
            {{ plant.category }}
          </p>

          <p class="mt-2 text-[#5C7C4F] font-semibold">
            💧 {{ plant.water }}
          </p>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { usePlantStore } from '../stores/plantStore'

const plantStore = usePlantStore()
</script>