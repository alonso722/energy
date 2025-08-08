<template>
  <v-main>
    <v-container fluid class="py-16 px-0 d-flex flex-column align-center text-center">
      <v-container class="pa-0" style="max-width: 1920px; width: 100%;">
        <img
          src="/img/HP_c.svg"
          alt="Energy Logo"
          style="width: 100%; height: auto;"
        />
      </v-container>
      <div class="px-6 py-8" style="max-width: 1000px; width: 100%; margin-top: 10px;">
        <h2 class="text-h5 font-weight-bold mb-6" style="color: #4D4D4D;">
          Descubre una experiencia transparente, cercana <br />
          y siempre a tu alcance.
        </h2>
        <div
          class="d-flex justify-space-between"
          style="gap: 120px;">
          <btn
            class="text-none"
            style="
              display: flex;
              align-items: center;
              justify-content: center;
              color: black;
              width: 300px;
              height: 260px;
              background-image: url('/img/stations_btn.svg');
              background-size: cover;
              background-position: center;
              background-repeat: no-repeat;
              text-transform: none;
            "
            @click="goToContact"
          >
            Encuentra tu <br /> estación más <br /> cercana
          </btn>
          <btn
            class="text-none"
            style="
              display: flex;
              align-items: center;
              justify-content: center;
              color: black;
              width: 300px;
              height: 260px;
              background-image: url('/img/invoice_btn.svg');
              background-size: cover;
              background-position: center;
              background-repeat: no-repeat;
              text-transform: none;
            "
            @click="goToContact">
            Factura <br />
            tu compra <br />
            en línea
          </btn>
          <btn
            class="text-none"
            style="
              display: flex;
              align-items: center;
              justify-content: center;
              color: black;
              width: 300px;
              height: 260px;
              background-image: url('/img/news_btn.svg');
              background-size: cover;
              background-position: center;
              background-repeat: no-repeat;
              text-transform: none;
            "
            @click="goToContact"
          >
          Conoce <br />
          nuestras <br /> novedades
          </btn>
        </div>
      </div>
      <v-container class="pa-0 d-flex" style="width: 100%;">
        <img
          src="/img/HP_2.png"
          alt="Energy Logo"
          style="width: 571px; height: 596px;"
        />
        <div
          style="
            width: 750px;
            padding-top: 120px;
            padding-left: 120px;
            text-align: left;
          "
        >
          <p class="text-h5 font-weight-bold mb-6" style="color: #4D4D4D;">
            Energía con propósito, <br />
            Impulsada por confianza
          </p>

          <p>
            <b>Urbanus Energy®</b> nace de la visión de transformar el servicio de gasolina en México.
          </p>

          <ul style="list-style: none; padding: 0; margin-top: 24px; margin-bottom: 32px;">
            <li style="display: flex; align-items: center; margin-bottom: 12px;">
              <img src="/icon/HP_check.png" alt="check" style="width: 15px; height: 15px; margin-right: 12px;" />
              Estaciones modernas y seguras
            </li>
            <li style="display: flex; align-items: center; margin-bottom: 12px;">
              <img src="/icon/HP_check.png" alt="check" style="width: 15px; height: 15px; margin-right: 12px;" />
              Atención confiable y profesional
            </li>
            <li style="display: flex; align-items: center; margin-bottom: 12px;">
              <img src="/icon/HP_check.png" alt="check" style="width: 15px; height: 15px; margin-right: 12px;" />
              Combustible de calidad garantizada
            </li>
            <li style="display: flex; align-items: center;">
              <img src="/icon/HP_check.png" alt="check" style="width: 15px; height: 15px; margin-right: 12px;" />
              Compromiso con el medio ambiente
            </li>
          </ul>

          <button
            style="
              background-color: #FDD240;
              color: white;
              border: none;
              padding: 12px 32px;
              font-weight: bold;
              font-size: 16px;
              border-radius: 6px;
              cursor: pointer;
              width: 165px;
              height: 52px;
            "
          >
            Conócenos
          </button>
        </div>
      </v-container>
      <v-container class="pa-0" style="max-width: 1920px; width: 100%;">
        <img
          src="/img/HP_services.png"
          alt="Energy Logo"
          style="width: 100%; height: auto;"
        />
      </v-container>
      <div class="px-6 py-8" style=" width: 100%; margin-top: 100px;">
        <h2 class="text-h4 font-weight-bold mb-6">
          Nuestras Estaciones
        </h2>
        <p>
          Ya operamos en puntos clave del Valle de México y seguimos creciendo.<br/>
          Conoce nuestras ubicaciones actuales:
        </p>
          <button
            style="
              margin-top: 30px;
              margin-bottom: 60px;
              background-color: #FDD240;
              border: none;
              padding: 12px 32px;
              font-weight: bold;
              font-size: 16px;
              border-radius: 6px;
              cursor: pointer;
              width: 350px;
              height: 67px;
            "
          >Ubica tu estación más cercana
          </button>
          <div
            class="d-flex justify-center"
            style="width: 100%;"
          >
            <div style="margin: 0 20px; display: flex; flex-direction: column; align-items: center;">
              <btn
                class="text-none"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: black;
                  width: 330px;
                  height: 326px;
                  border-radius: 16px;
                  background-image: url('/img/HP_Mex.png');
                  background-size: cover;
                  background-position: center;
                  background-repeat: no-repeat;
                  text-transform: none;
                "
                @click="goToContact"
              >
              </btn>
              <p style="margin-top: 12px; color: black;" class="text-h5"><b>Circuito Mexiquense</b></p>
              <p>Av. Plaza San Marcos 4105, Plazas de Aragón,<br/>
                Nezahualcoyotl, Edo. De México.</p>
            </div>

            <div style="margin: 0 20px; display: flex; flex-direction: column; align-items: center;">
              <btn
                class="text-none"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: black;
                  width: 350px;
                  height: 326px;
                  border-radius: 16px;
                  background-image: url('/img/HP_Evolucion.png');
                  background-size: cover;
                  background-position: center;
                  background-repeat: no-repeat;
                  text-transform: none;
                "
                @click="goToContact"
              >
              </btn>
              <p style="margin-top: 12px; color: black;" class="text-h5"><b>Evolución</b> </p>
              <p>Av. Plaza San Marcos 4105, Plazas de Aragón,<br/>
                Nezahualcoyotl, Edo. De México.</p>
            </div>

            <div style="margin: 0 20px; display: flex; flex-direction: column; align-items: center;">
              <btn
                class="text-none"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: black;
                  width: 350px;
                  height: 326px;
                  border-radius: 16px;
                  background-image: url('/img/HP_Lealtad.png');
                  background-size: cover;
                  background-position: center;
                  background-repeat: no-repeat;
                  text-transform: none;
                "
                @click="goToContact"
              >
              </btn>
              <p style="margin-top: 12px; color: black;" class="text-h5"><b>Lealtad</b></p>
              <p>Av. Plaza San Marcos 4105, Plazas de Aragón,<br/>
                Nezahualcoyotl, Edo. De México.</p>
            </div>
          </div>
      </div>
    </v-container>

    <v-container fluid class="pa-0 d-flex">
        <img
          src="/img/HP_3.png"
          alt="Energy Logo"
          style="width: 709px; height: auto;"
        />
        <div
          style="
            width: 1024px;
            padding-top: 120px;
            padding-left: 20px;
            text-align: left;
          "
        >
          <p class="text-h5 font-weight-bold mb-6">
            Factura tu compra en línea
          </p>
          <p style="color: #4D4D4D;">
            ¡Factura de forma rápida y sencilla, en menos de 2 minutos!<br/> 
            🔒 Tu información está protegida. Solo necesitas:
          </p>
          <ul style="list-style: none; padding-left: 120px; margin-top: 24px; margin-bottom: 32px;">
            <li style="display: flex; align-items: center; margin-bottom: 12px;">
              <div
                style="
                  width: 40px;
                  height: 40px;
                  border-radius: 50%;
                  background-color: #FDD240;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-weight: bold;
                  margin-right: 12px;
                "
              >
                1
              </div> 
              <p style="white-space: pre-line;">
                <b>Número de ticket</b><br />
                Se encuentra en la parte superior del ticket<br />
                que recibiste al cargar gasolina.
              </p>
            </li>
            <li style="display: flex; align-items: center; margin-bottom: 12px;">
              <div
                style="
                  width: 40px;
                  height: 40px;
                  border-radius: 50%;
                  background-color: #FDD240;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-weight: bold;
                  margin-right: 12px;
                "
              >
                2
              </div>
              <p style="white-space: pre-line;">
                <b>Estación donde cargaste</b><br />
                Busca el nombre de la estación así como<br />
                se muestra en la imagen izquierda.
              </p>
            </li>
            <li style="display: flex; align-items: center; margin-bottom: 12px;">
              <div
                style="
                  width: 40px;
                  height: 40px;
                  border-radius: 50%;
                  background-color: #FDD240;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-weight: bold;
                  margin-right: 12px;
                "
              >
                3
              </div>
              <p style="white-space: pre-line;">
                <b>RFC y datos fiscales</b><br />
                Ten tus datos a la mano y realiza tu factura<br />
                en línea.
              </p>
            </li>
          </ul>
          <button
            style="
              background-color: #FDD240;
              color: white;
              border: none;
              padding: 12px 32px;
              font-weight: bold;
              font-size: 16px;
              border-radius: 6px;
              cursor: pointer;
              width: 165px;
              height: 52px;
            "
          >
            Conócenos
          </button>
        </div>
      </v-container>
      <v-container fluid class=" px-0 d-flex flex-column align-center text-center" style="background-color: #F7F7F5;">
        <div class="px-6 py-8" style=" width: 100%; ">
          <h2 class="text-h4 font-weight-bold mb-6">
            Nuestras Estaciones
          </h2>
          <p>
            Ya operamos en puntos clave del Valle de México y seguimos creciendo.<br/>
            Conoce nuestras ubicaciones actuales:
          </p>
            <button
              style="
                margin-top: 30px;
                margin-bottom: 60px;
                background-color: #FDD240;
                border: none;
                padding: 12px 32px;
                font-weight: bold;
                font-size: 16px;
                border-radius: 6px;
                cursor: pointer;
                width: 350px;
                height: 67px;
              "
            >Ubica tu estación más cercana
            </button>
            <div
              class="d-flex justify-center"
              style="width: 100%;"
            >
              <div style="margin: 0 20px; display: flex; flex-direction: column; align-items: center;">
                <btn
                  class="text-none"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: black;
                    width: 330px;
                    height: 326px;
                    border-radius: 16px;
                    background-image: url('/img/HP_Mex.png');
                    background-size: cover;
                    background-position: center;
                    background-repeat: no-repeat;
                    text-transform: none;
                  "
                  @click="goToContact"
                >
                </btn>
                <p style="margin-top: 12px; color: black;" class="text-h5"><b>Circuito Mexiquense</b></p>
                <p>Av. Plaza San Marcos 4105, Plazas de Aragón,<br/>
                  Nezahualcoyotl, Edo. De México.</p>
              </div>

              <div style="margin: 0 20px; display: flex; flex-direction: column; align-items: center;">
                <btn
                  class="text-none"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: black;
                    width: 350px;
                    height: 326px;
                    border-radius: 16px;
                    background-image: url('/img/HP_Evolucion.png');
                    background-size: cover;
                    background-position: center;
                    background-repeat: no-repeat;
                    text-transform: none;
                  "
                  @click="goToContact"
                >
                </btn>
                <p style="margin-top: 12px; color: black;" class="text-h5"><b>Evolución</b> </p>
                <p>Av. Plaza San Marcos 4105, Plazas de Aragón,<br/>
                  Nezahualcoyotl, Edo. De México.</p>
              </div>

              <div style="margin: 0 20px; display: flex; flex-direction: column; align-items: center;">
                <btn
                  class="text-none"
                  style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: black;
                    width: 350px;
                    height: 326px;
                    border-radius: 16px;
                    background-image: url('/img/HP_Lealtad.png');
                    background-size: cover;
                    background-position: center;
                    background-repeat: no-repeat;
                    text-transform: none;
                  "
                  @click="goToContact"
                >
                </btn>
                <p style="margin-top: 12px; color: black;" class="text-h5"><b>Lealtad</b></p>
                <p>Av. Plaza San Marcos 4105, Plazas de Aragón,<br/>
                  Nezahualcoyotl, Edo. De México.</p>
              </div>
            </div>
        </div>
      </v-container>
  </v-main>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goToContact() {
  router.push('/invoice')
}
</script>
