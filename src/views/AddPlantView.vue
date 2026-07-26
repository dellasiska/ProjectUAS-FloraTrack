<template>
  <div class="space-y-8">


    <!-- Header -->
    <section>

      <h1 class="text-3xl font-bold text-gray-800">
        Add New Plant 🌱
      </h1>

      <p class="text-gray-500 mt-2">
        Add a new plant to your collection
      </p>

    </section>




    <!-- Form -->
    <section class="bg-white rounded-2xl p-8">


      <form @submit.prevent="addNewPlant" class="space-y-6">


        <!-- Name -->
        <div>

          <label class="block font-semibold mb-2">
            Plant Name
          </label>

          <input
            v-model="form.name"
            type="text"
            placeholder="Example: Rose"
            class="w-full border rounded-xl px-4 py-3"
          />

        </div>




        <!-- Category -->
        <div>

          <label class="block font-semibold mb-2">
            Category
          </label>

          <select
            v-model="form.category"
            class="w-full border rounded-xl px-4 py-3"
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




        <!-- Image -->
        <div>

          <label class="block font-semibold mb-2">
            Plant Image
          </label>


          <input
            type="file"
            accept="image/*"
            @change="handleImage"
            class="w-full border rounded-xl px-4 py-3"
          />



          <img
            v-if="previewImage"
            :src="previewImage"
            class="mt-4 w-40 h-40 rounded-2xl object-cover"
          />

        </div>




        <!-- Water -->
        <div>

          <label class="block font-semibold mb-2">
            Watering Schedule
          </label>

          <input
            v-model="form.water"
            type="text"
            placeholder="Example: Every 5 days"
            class="w-full border rounded-xl px-4 py-3"
          />

        </div>




        <!-- Status -->
        <div>

          <label class="block font-semibold mb-2">
            Health Status
          </label>

          <select
            v-model="form.status"
            class="w-full border rounded-xl px-4 py-3"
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

          <label class="block font-semibold mb-2">
            Notes
          </label>

          <textarea
            v-model="form.notes"
            rows="4"
            placeholder="Plant notes..."
            class="w-full border rounded-xl px-4 py-3"
          ></textarea>

        </div>




        <!-- Button -->
        <div class="flex gap-4">


          <RouterLink
            to="/plants"
            class="flex-1 border rounded-xl py-3 text-center font-semibold"
          >
            Cancel
          </RouterLink>



          <button
            type="submit"
            class="flex-1 bg-[#5C7C4F] text-white rounded-xl py-3 font-semibold"
          >
            Add Plant
          </button>


        </div>


      </form>


    </section>


  </div>
</template>




<script setup>

import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

import { usePlantStore } from '../stores/plantStore'


const router = useRouter()

const plantStore = usePlantStore()



const previewImage = ref('')



const form = reactive({

  name: '',

  category: 'Indoor Plant',

  image: '',

  status: 'Healthy',

  water: '',

  notes: ''

})




function handleImage(event){

  const file = event.target.files[0]


  if(file){

    const reader = new FileReader()


    reader.onload = () => {

      form.image = reader.result

      previewImage.value = reader.result

    }


    reader.readAsDataURL(file)

  }

}




function addNewPlant(){


  plantStore.addPlant({

    name: form.name,

    category: form.category,

    image: form.image,

    status: form.status,

    water: form.water,

    notes: form.notes

  })



  router.push('/plants')


}


</script>