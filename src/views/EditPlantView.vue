<template>
  <div
    v-if="plant"
    class="space-y-8"
  >


    <!-- Header -->
    <section>

      <h1 class="text-3xl font-bold text-gray-800">
        Edit Plant 🌿
      </h1>

      <p class="text-gray-500 mt-2">
        Update your plant information
      </p>

    </section>




    <!-- Form -->
    <section class="bg-white rounded-2xl p-8">


      <form class="space-y-6">


        <!-- Image Preview -->
        <div class="flex items-center gap-5">

          <img
            :src="plant.image"
            :alt="plant.name"
            class="w-32 h-32 rounded-2xl object-cover"
          />


          <div>

            <h3 class="font-bold text-xl">
              {{ plant.name }}
            </h3>

            <p class="text-gray-500">
              Current Image
            </p>

          </div>

        </div>




        <!-- Name -->
        <div>

          <label class="block text-sm font-semibold mb-2">
            Plant Name
          </label>

          <input
            v-model="plant.name"
            type="text"
            class="w-full border border-gray-200 rounded-xl px-4 py-3"
          />

        </div>




        <!-- Category -->
        <div>

          <label class="block text-sm font-semibold mb-2">
            Category
          </label>

          <select
            v-model="plant.category"
            class="w-full border border-gray-200 rounded-xl px-4 py-3"
          >

            <option>
              Indoor Plant
            </option>

            <option>
              Succulent
            </option>

            <option>
              Tropical Plant
            </option>

          </select>

        </div>




        <!-- Water -->
        <div>

          <label class="block text-sm font-semibold mb-2">
            Watering Schedule
          </label>

          <input
            v-model="plant.water"
            type="text"
            class="w-full border border-gray-200 rounded-xl px-4 py-3"
          />

        </div>




        <!-- Status -->
        <div>

          <label class="block text-sm font-semibold mb-2">
            Health Status
          </label>

          <select
            v-model="plant.status"
            class="w-full border border-gray-200 rounded-xl px-4 py-3"
          >

            <option>
              Healthy
            </option>

            <option>
              Need Care
            </option>

          </select>

        </div>




        <!-- Notes -->
        <div>

          <label class="block text-sm font-semibold mb-2">
            Notes
          </label>

          <textarea
            v-model="plant.notes"
            rows="4"
            class="w-full border border-gray-200 rounded-xl px-4 py-3"
          ></textarea>

        </div>




        <!-- Button -->
        <div class="flex gap-4">


          <RouterLink
            :to="`/plants/${plant.id}`"
            class="flex-1 border border-gray-200 rounded-xl py-3 text-center font-semibold"
          >
            Cancel
          </RouterLink>



          <button
            type="button"
            @click="save"
            class="flex-1 bg-[#5C7C4F] text-white rounded-xl py-3 font-semibold"
          >
            Save Changes
          </button>


        </div>


      </form>


    </section>


  </div>

  <div
  v-else
  class="bg-white rounded-2xl p-10 text-center"
>

  <h2 class="text-2xl font-bold">
    Plant Not Found 🌿
  </h2>

  <RouterLink
    to="/plants"
    class="inline-block mt-6 bg-[#5C7C4F] text-white px-6 py-3 rounded-xl"
  >
    Back to My Plants
  </RouterLink>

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

function save(){

  plantStore.updatePlant({
    ...plant.value
  })

  router.push(`/plants/${plant.value.id}`)

}

</script>