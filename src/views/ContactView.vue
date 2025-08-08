<script>
import { ref, onMounted } from 'vue'
import useApi from '../../hooks/useApi'

export default {
  name: 'ContactView',
  setup() {
    const api = useApi()
    const isMobile = ref(window.innerWidth <= 768)

    const name = ref('')
    const email = ref('')
    const subject = ref('')
    const message = ref('')
    const vistaPrivacidad = ref(false)

    const snackbar = ref(false)
    const snackbarText = ref('')
    const snackbarColor = ref('success')

    const showSnackbar = (message, color = 'success') => {
      snackbarText.value = message
      snackbarColor.value = color
      snackbar.value = true
    }

    const submitForm = async () => {
      if (!name.value || !email.value || !subject.value || !message.value) {
        showSnackbar('Por favor, llena todos los campos.', 'warning')
        return
      }

      const emailS = {
        name: name.value,
        email: email.value,
        subject: subject.value,
        message: message.value
      }

      try {
        const response = await api.post('user/notifications/sendMail', emailS)
        if (response.data.success) {
          showSnackbar('Correo enviado correctamente', 'success')
          name.value = ''
          email.value = ''
          subject.value = ''
          message.value = ''
        } else {
          showSnackbar('Error al enviar el correo', 'error')
        }
      } catch (error) {
        console.error('Error al enviar correo:', error)
        showSnackbar('Error al enviar el correo', 'error')
      }
    }

    onMounted(() => {
      window.addEventListener('popstate', () => {
        vistaPrivacidad.value = false
      })
      window.addEventListener('resize', () => {
        isMobile.value = window.innerWidth <= 768
      })
    })

    return {
      isMobile,
      name,
      email,
      subject,
      message,
      submitForm,
      vistaPrivacidad,
      snackbar,
      snackbarText,
      snackbarColor
    }
  }
}
</script>

<template>
    <v-snackbar
    v-model="snackbar"
    :color="snackbarColor"
    timeout="3000"
    location="top center"
    >
    {{ snackbarText }}
    </v-snackbar>

  <v-app
    class="transparent-bg mt-13"
    style="background-color: transparent; min-height: 100vh; padding: 0; margin: 0;"
  >
    <div v-if="!vistaPrivacidad">
      <v-main style="overflow-y: auto; min-height: 100vh; background-color: transparent;">
        <v-container class="mt-6">
          <v-row :justify="isMobile ? 'center' : 'space-between'" align="start">
            <v-col cols="12" md="5">
              <p :class="isMobile ? 'text-h4 font-weight-bold text-center' : 'text-h3 font-weight-bold mt-10'">
                Contáctanos
              </p>

              <p class="mt-4 text-[#4E5562]">
                Estamos para servirte, si necesitas ayuda o tienes algún <br>
                comentario de alguna de nuestras estaciones de servicio <br>
                no dudes en contactarnos.
              </p>

              <div class="mt-6 text-[#4E5562]" style="display: flex; align-items: flex-start;">
                <img src="/img/mobile-chat.svg" alt="Teléfono" width="20" height="20" style="margin-right: 40px;" />
                <div>contacto@urbanus.energy</div>
              </div>

              <div class="mt-4 text-[#4E5562]" style="display: flex; align-items: flex-start;">
                <img src="/img/property-location.svg" alt="Ubicación" width="20" height="20" style="margin-right: 40px;" />
                <div>
                  Lago Mayor 206, Col. Tamaulipas, <br />
                  Sección Virgencitas, Nezahualcóyotl, <br />
                  Cp. 57300, Edo. de México.
                </div>
              </div>

              <div class="mt-4 text-[#4E5562]" style="display: flex; align-items: flex-start;">
                <img src="/img/email.svg" alt="Correo" width="20" height="20" style="margin-right: 40px;" />
                <div>55 8984 7368</div>
              </div>
            </v-col>

            <v-col cols="12" md="6">
              <div
                class="pa-6"
                :style="{
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                  maxWidth: '550px',
                  width: isMobile ? '90%' : '80%',
                  marginLeft: isMobile ? 'auto' : 'auto',
                  marginRight: isMobile ? 'auto' : '0'
                }"
              >
                <v-text-field
                  v-model="name"
                  label="Nombre"
                  dense
                  variant="solo"
                  class="mt-4 border-3"
                  style="background-color: white; border-radius: 8px;"
                  hide-details
                />
                <v-text-field
                  v-model="email"
                  label="Correo electrónico"
                  dense
                  variant="solo"
                  type="email"
                  class="mt-4 border-3"
                  style="background-color: white; border-radius: 8px;"
                  hide-details
                />
                <v-text-field
                  v-model="subject"
                  label="Asunto"
                  dense
                  variant="solo"
                  class="mt-4 border-3"
                  style="background-color: white; border-radius: 8px;"
                  hide-details
                />
                <v-textarea
                v-model="message"
                label="Mensaje"
                dense
                variant="solo"
                rows="4"
                class="mt-4 border-3"
                :style="{
                    backgroundColor: 'white',
                    height: isMobile ? '160px' : '200px',
                    borderRadius: '8px'
                }"
                hide-details
                />
                <v-btn color="#FECF39" class="mt-4 text-white" @click="submitForm">
                  Enviar
                </v-btn>
              </div>
            </v-col>
          </v-row>
        </v-container>
      </v-main>
    </div>
  </v-app>
</template>
