<template>
  <div class="space-y-8">

    <!-- Welcome -->
    <section
      class="bg-[#5C7C4F] rounded-3xl p-8 flex justify-between items-center overflow-hidden"
    >

      <div class="text-white">

        <h1 class="text-3xl font-bold">
          Welcome back, Jisuu 🌿
        </h1>

        <p class="mt-2 text-white/80">
          Take care of your plants and keep them growing.
        </p>

        <RouterLink
          to="/plants/add"
          class="mt-6 inline-block bg-white text-[#5C7C4F] px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
        >
          + Add New Plant
        </RouterLink>

      </div>


      <img
        :src="welcome"
        alt="welcome.jpg"
        class="w-72 h-48 rounded-3xl object-cover"
      />

    </section>



    <!-- Statistics -->
    <section class="grid grid-cols-4 gap-6">


      <div class="bg-white rounded-2xl p-6">

        <p class="text-gray-500 text-sm">
          Total Plants
        </p>

        <div class="flex justify-between items-center mt-4">

          <h2 class="text-3xl font-bold">
            {{ totalPlants }}
          </h2>

          <span class="text-3xl">
            🌱
          </span>

        </div>

      </div>



      <div class="bg-white rounded-2xl p-6">

        <p class="text-gray-500 text-sm">
          Need Watering
        </p>

        <div class="flex justify-between items-center mt-4">

          <h2 class="text-3xl font-bold">
            3
          </h2>

          <span class="text-3xl">
            💧
          </span>

        </div>

      </div>



      <div class="bg-white rounded-2xl p-6">

        <p class="text-gray-500 text-sm">
          Categories
        </p>

        <div class="flex justify-between items-center mt-4">

          <h2 class="text-3xl font-bold">
            {{ totalCategories }}
          </h2>

          <span class="text-3xl">
            🍃
          </span>

        </div>

      </div>



      <div class="bg-white rounded-2xl p-6">

        <p class="text-gray-500 text-sm">
          Healthy Plants
        </p>

        <div class="flex justify-between items-center mt-4">

          <h2 class="text-3xl font-bold">
            {{ healthyPlants }}
          </h2>

          <span class="text-3xl">
            🌿
          </span>

        </div>

      </div>


    </section>




    <!-- Health & Care -->

    <section class="grid grid-cols-2 gap-6">


      <!-- Health Overview -->
      <div class="bg-white rounded-2xl p-6">

        <h3 class="text-lg font-bold mb-5">
          Plant Health Overview 🌱
        </h3>


        <div class="space-y-5">


          <div>

            <div class="flex justify-between mb-2">

              <p class="text-sm text-gray-600">
                Healthy Plants
              </p>

              <p class="text-sm font-semibold text-[#5C7C4F]">
                {{ healthyPercentage }}%
              </p>

            </div>


            <div class="bg-gray-100 rounded-full h-3">

             <div
              class="bg-[#5C7C4F] h-3 rounded-full"
              :style="{ width: healthyPercentage + '%' }"
            ></div>

            </div>

          </div>



          <div>

            <div class="flex justify-between mb-2">

              <p class="text-sm text-gray-600">
                Need Attention
              </p>

              <p class="text-sm font-semibold text-[#5C7C4F]">
                {{ needCarePercentage }}%
              </p>

            </div>


            <div class="bg-gray-100 rounded-full h-3">

              <div
                class="bg-[#9BAF8A] h-3 rounded-full"
                :style="{ width: needCarePercentage + '%' }"
              ></div>

            </div>

          </div>


        </div>

      </div>




      <!-- Upcoming Care -->

      <div class="bg-white rounded-2xl p-6">


        <h3 class="text-lg font-bold mb-5">
          Upcoming Care 📅
        </h3>


        <div class="space-y-4">


          <div
            class="flex items-center justify-between bg-[#F8F7F2] rounded-xl p-4"
          >

            <div class="flex items-center gap-3">

              <img
                :src="monstera"
                class="w-12 h-12 rounded-xl object-cover"
              />


              <div>

                <p class="font-semibold">
                  Monstera
                </p>

                <p class="text-sm text-gray-500">
                  Watering
                </p>

              </div>

            </div>


            <span class="text-sm text-[#5C7C4F]">
              Today
            </span>


          </div>




          <div
            class="flex items-center justify-between bg-[#F8F7F2] rounded-xl p-4"
          >

            <div class="flex items-center gap-3">

              <img
                :src="cactus"
                class="w-12 h-12 rounded-xl object-cover"
              />


              <div>

                <p class="font-semibold">
                  Cactus
                </p>

                <p class="text-sm text-gray-500">
                  Fertilizer
                </p>

              </div>

            </div>


            <span class="text-sm text-[#5C7C4F]">
              Tomorrow
            </span>


          </div>


        </div>

      </div>


    </section>

  <!-- Recent Plants -->
<section>

  <div class="bg-white rounded-2xl p-6">

    <h3 class="text-lg font-bold mb-5">
      Recent Plants 🌿
    </h3>

    <div class="grid grid-cols-3 gap-5">

      <div
        v-for="plant in recentPlants"
        :key="plant.id"
        class="bg-[#F8F7F2] rounded-2xl p-5"
      >

        <img
          :src="plant.image"
          class="w-full aspect-square object-cover rounded-xl mb-4"
        />

        <h4 class="font-bold">
          {{ plant.name }}
        </h4>

        <p class="text-sm text-gray-500">
          {{ plant.category }}
        </p>

      </div>

    </div>

  </div>

</section>
</div>
</template>

<script setup>
import { computed } from 'vue'
import { usePlantStore } from '../stores/plantStore'

import welcome from '../assets/welcome.jpg'
import monstera from '../assets/monstera.jpg'
import cactus from '../assets/cactus.jpg'

const plantStore = usePlantStore()

const totalPlants = computed(() => plantStore.plants.length)

const healthyPlants = computed(() =>
  plantStore.plants.filter(
    plant => plant.status === 'Healthy'
  ).length
)

const totalCategories = computed(() => {
  return [...new Set(plantStore.plants.map(
    plant => plant.category
  ))].length
})

const healthyPercentage = computed(() => {
  if (totalPlants.value === 0) return 0

  return Math.round(
    (healthyPlants.value / totalPlants.value) * 100
  )
})

const needCarePercentage = computed(() => {
  return 100 - healthyPercentage.value
})

const recentPlants = computed(() => {
  return [...plantStore.plants]
    .slice(-3)
    .reverse()
})
</script>