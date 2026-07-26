import { defineStore } from 'pinia'

import monstera from '../assets/monstera.jpg'
import cactus from '../assets/cactus.jpg'
import fern from '../assets/fern.jpg'

const defaultPlants = [
  {
    id: 1,
    name: 'Monstera',
    category: 'Indoor Plant',
    image: monstera,
    status: 'Healthy',
    water: 'Every 3 days 💧',
    notes: 'Keep in bright indirect sunlight.'
  },
  {
    id: 2,
    name: 'Cactus',
    category: 'Succulent',
    image: cactus,
    status: 'Healthy',
    water: 'Every 7 days 💧',
    notes: 'Avoid too much water.'
  },
  {
    id: 3,
    name: 'Fern',
    category: 'Tropical Plant',
    image: fern,
    status: 'Need Care',
    water: 'Every 2 days 💧',
    notes: 'Needs humid environment.'
  }
]

export const usePlantStore = defineStore('plant', {

  state: () => ({

    plants: JSON.parse(localStorage.getItem('plants')) || defaultPlants

  }),

  actions: {

    saveToLocal() {

      localStorage.setItem(
        'plants',
        JSON.stringify(this.plants)
      )

    },

    addPlant(plant) {

      this.plants.push({

        id: Date.now(),

        ...plant

      })

      this.saveToLocal()

    },

    deletePlant(id) {

      this.plants = this.plants.filter(
        plant => plant.id !== id
      )

      this.saveToLocal()

    },

    updatePlant(updatedPlant) {

      const index = this.plants.findIndex(
        plant => plant.id === updatedPlant.id
      )

      if (index !== -1) {

        this.plants[index] = updatedPlant

        this.saveToLocal()

      }

    }

  }

})