import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import PrivacyView from '@/views/PrivacyView.vue'
import ContactView from '@/views/ContactView.vue'
import InvoiceView from '@/views/InvoiceView.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/privacity', name: 'Privacy', component: PrivacyView },
  { path: '/contact', name: 'Contact', component: ContactView },
  { path: '/invoice', name: 'Invoice', component: InvoiceView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router