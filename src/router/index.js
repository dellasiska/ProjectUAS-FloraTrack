import { createRouter, createWebHistory } from 'vue-router'

import Layout from '../components/layout/Layout.vue'

import DashboardView from '../views/DashboardView.vue'
import PlantsView from '../views/PlantsView.vue'
import AddPlantView from '../views/AddPlantView.vue'
import EditPlantView from '../views/EditPlantView.vue'
import PlantDetailView from '../views/PlantDetailView.vue'
import ScheduleView from '../views/ScheduleView.vue'
import CategoriesView from '../views/CategoriesView.vue'
import AboutView from '../views/AboutView.vue'


const router = createRouter({
  history: createWebHistory(),

  routes: [

    {
      path: '/',
      component: Layout,

      children: [

        {
          path: '',
          redirect: '/dashboard'
        },

        {
          path: 'dashboard',
          component: DashboardView
        },

        {
          path: 'plants',
          component: PlantsView
        },

        {
          path: 'plants/add',
          component: AddPlantView
        },

        {
          path: 'plants/:id',
          component: PlantDetailView
        },

        {
          path: 'plants/edit/:id',
          component: EditPlantView
        },

        {
          path: 'schedule',
          component: ScheduleView
        },

        {
          path: 'categories',
          component: CategoriesView
        },

        {
          path: 'about',
          component: AboutView
        }

      ]
    }

  ]
})


export default router