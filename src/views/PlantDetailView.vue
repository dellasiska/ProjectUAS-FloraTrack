<template>
  <div class="space-y-8">


    <!-- Header -->
    <section class="flex justify-between items-center">


      <div>

        <h1 class="text-3xl font-bold text-gray-800">
          Plant Detail 🌿
        </h1>

        <p class="text-gray-500 mt-2">
          View plant information
        </p>

      </div>



      <div class="flex gap-3">


        <RouterLink
          :to="`/plants/edit/${plant.id}`"
          class="bg-[#5C7C4F] text-white px-6 py-3 rounded-xl font-semibold"
        >
          Edit Plant
        </RouterLink>



        <button
          @click="deletePlant"
          class="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Delete
        </button>


      </div>


    </section>




    <!-- Detail Card -->
    <section class="bg-white rounded-2xl p-8 grid grid-cols-2 gap-8">


      <!-- Image -->

      <div>

        <img
          :src="plant.image"
          :alt="plant.name"
          class="w-full h-80 object-cover rounded-2xl"
        />

      </div>




      <!-- Information -->

      <div class="space-y-5">


        <div>

          <h2 class="text-3xl font-bold text-gray-800">
            {{ plant.name }}
          </h2>


          <p class="text-gray-500 mt-1">
            {{ plant.category }}
          </p>

        </div>




        <div>

          <p class="text-sm text-gray-500">
            Health Status
          </p>


          <span
            class="inline-block mt-2 px-4 py-2 rounded-full bg-[#EEF5E5] text-[#5C7C4F]"
          >
            {{ plant.status }}
          </span>

        </div>




        <div>

          <p class="text-sm text-gray-500">
            Watering Schedule
          </p>


          <p class="font-semibold mt-1">
            {{ plant.water }}
          </p>

        </div>




        <div>

          <p class="text-sm text-gray-500">
            Last Watered
          </p>


          <p class="font-semibold mt-1">
            25 July 2026
          </p>

        </div>




        <div>

          <p class="text-sm text-gray-500">
            Notes
          </p>


          <p class="text-gray-700 mt-1">
            {{ plant.notes }}
          </p>

        </div>


      </div>


    </section>


  </div>
</template>




<script setup>

import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePlantStore } from '../stores/plantStore'

const route = useRoute()
const router = useRouter()

const plantStore = usePlantStore()

const plant = computed(() =>
  plantStore.plants.find(
    item => item.id == route.params.id
  )
)

function deletePlant() {

  const confirmDelete = confirm(
    'Are you sure you want to delete this plant?'
  )

  if (confirmDelete) {

    plantStore.deletePlant(plant.value.id)

    router.push('/plants')

  }

}

</script>