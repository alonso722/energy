<script setup>
import { ref, computed, onMounted } from 'vue'
import CustomSelect from '@/components/miscellaneous/CustomSelect.vue'
import ContactView from './ContactView.vue'
import PrivacyView from './PrivacyView.vue'
import useApi from '../../hooks/useApi'

const api = useApi()
const isMobile = ref(window.innerWidth <= 768)

const supplier = ref([])
const locations = ref([])
const stations = ref([])

const selectedSupplier = ref(null)
const selectedLocation = ref(null)
const selectedStation = ref(null)

const dialog = ref(false)
const privacyView = ref(false)
const contactView = ref(false)

const lLocations = computed(() =>
  selectedSupplier.value
    ? locations.value.filter(u => u.supplierId === selectedSupplier.value)
    : []
)

const locNames = computed(() =>
  selectedLocation.value
    ? stations.value.filter(n => n.locationId === selectedLocation.value)
    : []
)

const backgroundStyle = computed(() => {
  let image = ''
  if (contactView.value) {
    image = isMobile.value ? '/img/contact_mobile.svg' : '/img/bg_contact.png'
  } else if (!isMobile.value) {
    image = '/img/bg.png'
  }

  return {
    backgroundImage: image ? `url('${image}')` : '',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'top center',
    backgroundSize: 'contain',
    minHeight: '94vh',
    width: '100%'
  }
})

async function onSupplierChange(value) {
  selectedSupplier.value = value
  selectedLocation.value = null
  selectedStation.value = null
  try {
    const res = await api.get(`user/locations/getLocations/${value}`)
    locations.value = res.data.map(loc => ({
      text: loc.t02_location_name,
      value: loc.t02_location_id,
      supplierId: value
    }))
  } catch {
    locations.value = []
  }
}

async function onLocationChange(value) {
  selectedLocation.value = value
  selectedStation.value = null
  try {
    const res = await api.get(`user/stations/getStations/${value}`)
    stations.value = res.data.map(station => ({
      text: station.t03_station_name,
      value: station.t03_station_id,
      locationId: value,
      link: station.t03_station_link
    }))
  } catch {
    stations.value = []
  }
}

function search() {
  if (!selectedStation.value) return
  dialog.value = true
}

function redirect() {
  const selected = stations.value.find(s => s.value === selectedStation.value)
  if (selected?.link) window.open(selected.link, '_blank')
  dialog.value = false
}

function showPrivacy() {
  privacyView.value = true
  window.history.pushState({ privacityVw: true }, '')
}
function showContact() {
  contactView.value = true
  window.history.pushState({ contactVw: true }, '')
}

onMounted(() => {
  api.get('user/suppliers/getSuppliers')
    .then(res => {
      supplier.value = res.data.map(item => ({
        text: item.t01_supplier_name,
        value: item.t01_supplier_id
      }))
    })

  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth <= 768
  })
  window.addEventListener('popstate', () => {
    privacyView.value = false
    contactView.value = false
  })
})
</script>

<template>
  <v-app>
    <div v-if="!privacyView && !contactView" :style="backgroundStyle">
      <v-main class="pa-0">
        <v-container class="mt-16">
          <v-row :justify="isMobile ? 'center' : 'start'">
            <v-col cols="12" md="8" :class="isMobile ? 'text-center' : ''">
              <p :class="isMobile ? 'text-h4 font-weight-bold' : 'text-h3 font-weight-bold'">
                Factura en línea<br>fácil y rápido.
              </p>
              <p class="mt-4" style="color: #4E5562;">Encuentra tu estación de servicio</p>
            </v-col>
          </v-row>
        </v-container>

        <v-container class="mt-10" :style="!isMobile ? 'width: 750px; margin-left: 150px;' : ''">
          <v-row class="border bg-white rounded-lg py-4 px-2" align="center" justify="center" no-gutters>
            <v-col cols="12" md="3">
              <CustomSelect label="Estación de servicio" :options="supplier" :model-value="selectedSupplier" :isMobile="isMobile" @update:modelValue="onSupplierChange" />
            </v-col>
            <v-col cols="12" md="3">
              <CustomSelect label="Ubicación" :options="lLocations" :model-value="selectedLocation" :isMobile="isMobile" @update:modelValue="onLocationChange" />
            </v-col>
            <v-col cols="12" md="3">
              <CustomSelect label="Nombre" :options="locNames" v-model="selectedStation" :isMobile="isMobile" />
            </v-col>
            <v-col cols="12" md="2" class="d-flex justify-center">
              <v-btn color="#FECF39" class="text-white" :class="isMobile ? 'w-100' : ''" @click="search">
                Buscar
                <img v-if="!isMobile" src="/icon/search.png" alt="Buscar" width="18" height="18" class="ml-2" />
              </v-btn>
            </v-col>
          </v-row>
        </v-container>

        <div v-if="isMobile">
          <img src="/img/bg_mobileF.png" alt="Fondo móvil inferior" style="width: 100%; height: auto;" />
        </div>
      </v-main>
    </div>
    <div v-else-if="contactView" :style="backgroundStyle">
      <v-main>
        <v-container class="py-1" :style="{ maxWidth: '1100px', height: isMobile ? '1050px' : '700px' }">
          <ContactView />
        </v-container>
      </v-main>
    </div>

    <PrivacyView v-if="privacyView" />

    <v-dialog class="rounded-lg" v-model="dialog" max-width="800">
      <v-card class="pa-6">
        <img src="/img/urbanus_energy.png" alt="Energy Logo" width="235" height="60" style="position: absolute; top: 16px; right: 16px;" />
        <v-card-title class="text-h6 mt-11"><b>Aviso Importante - CFDI 4.0</b></v-card-title>
        <v-card-text>
          <p>Por disposición fiscal... <b>RFC, el nombre o razón social, código postal y régimen fiscal</b>...</p>
          <p class="mt-4"><b>No olvides validar que tu información fiscal sea la misma que tiene registrada el SAT en su base de datos.</b></p>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="redirect" class="text-black rounded-lg" style="background-color: #FECF39;">Continuar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>
