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
            12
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
            5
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
            10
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
                80%
              </p>

            </div>


            <div class="bg-gray-100 rounded-full h-3">

              <div
                class="bg-[#5C7C4F] h-3 rounded-full w-[80%]"
              ></div>

            </div>

          </div>



          <div>

            <div class="flex justify-between mb-2">

              <p class="text-sm text-gray-600">
                Need Attention
              </p>

              <p class="text-sm font-semibold text-[#5C7C4F]">
                20%
              </p>

            </div>


            <div class="bg-gray-100 rounded-full h-3">

              <div
                class="bg-[#9BAF8A] h-3 rounded-full w-[20%]"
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


      <!-- Monstera -->
      <div class="bg-[#F8F7F2] rounded-2xl p-5">

        <img
          :src="monstera"
          class="w-82 h-82 object-cover rounded-xl mx-auto mb-4"
        />

        <h4 class="font-bold">
          Monstera
        </h4>

        <p class="text-sm text-gray-500">
          Indoor Plant
        </p>

      </div>




      <!-- Cactus -->
      <div class="bg-[#F8F7F2] rounded-2xl p-5">

        <img
          :src="cactus"
          class="w-82 h-82 object-cover rounded-xl mx-auto mb-4"
        />

        <h4 class="font-bold">
          Cactus
        </h4>

        <p class="text-sm text-gray-500">
          Succulent
        </p>

      </div>




      <!-- Fern -->
      <div class="bg-[#F8F7F2] rounded-2xl p-5">

        <img
          :src="fern"
          class="w-82 h-82 object-cover rounded-xl mx-auto mb-4"
        />

        <h4 class="font-bold">
          Fern
        </h4>

        <p class="text-sm text-gray-500">
          Tropical Plant
        </p>

      </div>


    </div>


  </div>

</section>

  </div>
</template>



<script setup>
import welcome from '../assets/welcome.jpg'
import monstera from '../assets/monstera.jpg'
import cactus from '../assets/cactus.jpg'
import fern from '../assets/fern.jpg'
</script>