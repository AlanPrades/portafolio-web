import Home from "@/pages/home/Home.vue";
import Updates from "@/pages/latest/Updates.vue";
import Commissions from "@/pages/comissions/Commissions.vue";
import Portfolio from "@/pages/Portfolio/Portfolio.vue";
import FAQ from "@/pages/Preguntas Frecuentes/FAQ.vue";
import { createRouter, createWebHashHistory } from "vue-router";
import TOS from "@/pages/Terminos y Condiciones/TOS.vue";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'typophobik',
      component: Home
    },
    {
      path: '/typophobik/Comisiones',
      name: 'Comisiones',
      component: Commissions
    },
    {
      path: '/Updates',
      name: 'Lo último',
      component: Updates
    },
    {
      path: '/Portfolio',
      name: 'Portfolio',
      component: Portfolio
    },
    {
      path: '/FAQ',
      name: 'FAQ',
      component: FAQ
    },
    {
      path: '/TerminosyCondiciones',
      name: 'TOS',
      component: TOS
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})