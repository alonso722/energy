<template>
  <v-footer color="#2C2A26" padless class="flex-column max-h-32">
    <v-container class="d-flex flex-column flex-md-row justify-center align-start text-white gap-6">
      <v-container class="text-white pa-0">
        <img src="/img/Urbanus_energy 1.svg" alt="Energy Logo" width="214" height="39" />
        <p class="mt-2">contacto@urbanus.energy</p>
        <p class="mt-2">55 8984 7368</p>
      </v-container>

      <template v-if="isMobile">
        <v-container class="text-white pa-0 py-3" style="min-width: 150px;">
          <details style="background: transparent; color: #fff; font-weight: bold; font-size: 1rem; margin: 0;">
            <summary
              class="pb-3"
              style="cursor: pointer; list-style: none; padding: 0; margin: 0; border-bottom: 1px solid #333D4C; display: flex; justify-content: space-between; align-items: center;"
            >
              Urbanus Global
              <img src="/icon/down.svg" alt="Toggle" style="width: 16px; height: 16px;" />
            </summary>
            <div style="margin-top: 0.5rem; color: #CAD0D9; font-size: 10px;">
              <p style="margin: 0;">Quiénes somos</p>
              <p class="my-2" style="margin: 0;">Servicios</p>
              <router-link to="/aviso-privacidad" style="margin: 0; cursor: pointer; display: block; color: #CAD0D9;">
                Aviso de privacidad
              </router-link>
            </div>
          </details>
        </v-container>

        <v-container class="text-white pa-0" style="min-width: 150px;">
          <details style="background: transparent; color: #fff; font-weight: bold; font-size: 1rem; margin: 0;">
            <summary
              class="pb-3"
              style="cursor: pointer; list-style: none; padding: 0; margin: 0; border-bottom: 1px solid #333D4C; display: flex; justify-content: space-between; align-items: center;"
            >
              Ayuda
              <img src="/icon/down.svg" alt="Toggle" style="width: 16px; height: 16px;" />
            </summary>
            <div style="margin-top: 0.5rem; color: #CAD0D9; font-size: 10px;">
              <router-link to="/contacto" style="margin: 0; cursor: pointer; display: block; color: #CAD0D9;">
                Contacto
              </router-link>
              <p style="margin: 0;">Políticas de cookies</p>
            </div>
          </details>
        </v-container>
      </template>

      <template v-else>
        <v-container class="text-white pa-0">
          <h4 class="mb-2"><b>Urbanus Global</b></h4>
          <p class="mt-2 text-[10px]" style="color: #CAD0D9;">Quiénes somos</p>
          <p class="mt-2 text-[10px]" style="color: #CAD0D9;">Servicios</p>
          <router-link to="/aviso-privacidad" class="mt-2 text-[10px]" style="color: #CAD0D9;">
            Aviso de privacidad
          </router-link>
        </v-container>

        <v-container class="text-white pa-0">
          <h4 class="text-h6 mb-2"><b>Ayuda</b></h4>
          <router-link to="/contacto" class="mt-2" style="color: #CAD0D9;">
            Contacto
          </router-link>
          <p class="mt-2" style="color: #CAD0D9;">Políticas de cookies</p>
        </v-container>
      </template>

      <v-container class="pa-0">
        <v-container class="text-center text-white d-flex justify-center">
          <img src="/icon/ig.svg" alt="IG" width="14" height="14" class="mr-4" />
          <img src="/icon/Facebook.svg" alt="FB" width="10" height="14" class="mr-4" />
          <img src="/icon/ln.svg" alt="LinkedIn" width="13" height="13" class="mr-4" />
          <img src="/icon/yt.svg" alt="YT" width="14" height="10" class="mt-1" />
        </v-container>
      </v-container>
    </v-container>

    <p class="text-center mt-4" style="color: #CAD0D9;">
      © Todos los derechos reservados {{ currentYear }}
    </p>
  </v-footer>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const isMobile = ref(window.innerWidth <= 768)
const currentYear = new Date().getFullYear()

onMounted(() => {
  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth <= 768
  })
})
</script>
