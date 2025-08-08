<template>
  <div class="navbar-wrapper">
    <v-sheet
      color="white"
      width="100%"
      height="70"
      class="pa-0 position-absolute top-0 left-0 z-index-1"
      elevation="6"
    >
      <v-container
        fluid
        class="d-flex align-center fill-height px-6"
      >
        <div style="width: 300px;"></div>
        <div class="d-flex ga-2">
          <v-btn
            v-for="item in menuItems"
            :key="item.label"
            variant="text"
            color="black"
            class="text-button font-weight-semibold text-body-2"
            @click="navigateTo(item.route)"
          >
            {{ item.label }}
          </v-btn>
        </div>
      </v-container>
    </v-sheet>

    <img
      src="/img/energy_logoLM.png"
      alt="Energy"
      height="90"
      width="300"
      style="position: absolute; top: 0; left: 0; z-index: 2; display: block; margin: 0; padding: 0;"
    />

    <v-btn
      color="#FDD240"
      class="white--text rounded"
      style="position: absolute; top: 20px; right: 50px; z-index: 3; color: antiquewhite; height: 70px;"
      @click="goToInvoice"
    >
      <b>Facturar mi compra</b>
    </v-btn>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: 'NavBar',
  setup() {
    const router = useRouter()

    const menuItems = [
      { label: 'Inicio', route: '/' },
      { label: 'Quiénes somos', route: '/quienes-somos' },
      { label: 'Servicios', route: '/servicios' },
      { label: 'Estaciones', route: '/estaciones' },
      { label: 'Noticias', route: '/noticias' }
    ]

    function navigateTo(route) {
      router.push(route)
    }

    function goToInvoice() {
      router.push('/invoice')
    }

    return {
      menuItems,
      navigateTo,
      goToInvoice
    }
  }
}
</script>

<style scoped>
.navbar-wrapper {
  position: relative;
  width: 100vw;
  margin: 0;
  padding: 0;
}

img {
  display: block;
  margin: 0;
  padding: 0;
  border: none;
}
</style>
