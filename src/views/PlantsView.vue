<template>
  <div class="space-y-8">

    <!-- Header -->
    <section class="flex justify-between items-center">

      <div>
        <h1 class="text-3xl font-bold text-gray-800">
          My Plants 🌿
        </h1>

        <p class="text-gray-500 mt-2">
          Manage and monitor your plants
        </p>
      </div>


      <RouterLink
        to="/plants/add"
        class="bg-[#5C7C4F] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#4D6B42] transition"
      >
        + Add Plant
      </RouterLink>

    </section>



    <!-- Search -->
    <section>

      <input
        v-model="search"
        type="text"
        placeholder="Search plant..."
        class="w-full bg-white rounded-xl px-5 py-4 border border-gray-200 outline-none focus:ring-2 focus:ring-[#5C7C4F]"
      />

    </section>



    <!-- Empty Search -->
    <div
      v-if="filteredPlants.length === 0"
      class="bg-white rounded-2xl p-10 text-center text-gray-500"
    >
      No plants found 🌱
    </div>



    <!-- Plant Cards -->
    <section class="grid grid-cols-3 gap-6">


      <div
        v-for="plant in filteredPlants"
        :key="plant.id"
        class="bg-white rounded-2xl p-5 shadow-sm"
      >

        <img
          :src="plant.image"
          :alt="plant.name"
          class="w-full aspect-square object-cover rounded-2xl"
        />


        <h3 class="text-xl font-bold mt-5">
          {{ plant.name }}
        </h3>


        <p class="text-gray-500">
          {{ plant.category }}
        </p>


        <span
          :class="[
            'inline-block mt-4 px-4 py-1 rounded-full text-sm',
            plant.status === 'Healthy'
              ? 'bg-[#EEF5E5] text-[#5C7C4F]'
              : 'bg-yellow-100 text-yellow-700'
          ]"
        >
          {{ plant.status }}
        </span>


        <div class="flex gap-3 mt-6">

          <RouterLink
            :to="`/plants/${plant.id}`"
            class="flex-1 border border-gray-200 rounded-xl py-2 text-center hover:bg-gray-50"
          >
            Detail
          </RouterLink>


          <RouterLink
            :to="`/plants/edit/${plant.id}`"
            class="flex-1 bg-[#5C7C4F] text-white rounded-xl py-2 text-center hover:bg-[#4D6B42]"
          >
            Edit
          </RouterLink>

        </div>


      </div>


    </section>


  </div>
</template>


<script setup>

import { ref, computed } from 'vue'
import { usePlantStore } from '../stores/plantStore'


const plantStore = usePlantStore()


const search = ref('')


const filteredPlants = computed(() => {

  return plantStore.plants.filter(plant =>

    plant.name
      .toLowerCase()
      .includes(search.value.toLowerCase())

  )

})


</script>