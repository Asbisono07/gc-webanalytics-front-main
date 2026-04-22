<template>
  <div class="pt-4 pb-6 px-4 md:px-6 bg-gray-50 min-h-screen relative font-sans text-gray-900">

    <!-- MODAL LOGOUT -->
    <transition name="fade">
      <div v-if="mostrarModalLogout" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
        <div class="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 text-center border border-gray-300">
          <h3 class="text-2xl font-extrabold text-gray-900 mb-3 uppercase">Cerrar Sesión</h3>
          <p class="text-sm text-gray-500 font-bold mb-6 italic">¿Estás seguro de que deseas salir?</p>
          <div class="flex space-x-4">
            <button @click="mostrarModalLogout = false" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg uppercase text-sm">Cancelar</button>
            <button @click="confirmarCerrarSesion" class="flex-1 bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-lg uppercase text-sm shadow-md">Salir</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- MODAL CERTIFICADO DE RENDIMIENTO -->
    <transition name="fade">
      <div v-if="mostrarModalDetalle" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
        <div class="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 border border-gray-300 flex flex-col max-h-[90vh]">

          <!-- Header -->
          <div class="flex items-center justify-between p-4 bg-gray-900 rounded-t-xl">
            <div>
              <h3 class="text-base font-black text-white uppercase tracking-widest">Certificado de Rendimiento</h3>
              <p class="text-xs text-gray-400 font-bold mt-0.5">{{ filasSeleccionadas.length }} batch(es)</p>
            </div>
            <button @click="mostrarModalDetalle = false" class="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Contenido scrollable -->
          <div class="overflow-y-auto flex-1 p-4 space-y-4">
            <div v-for="(fila, i) in filasSeleccionadas" :key="i" class="border border-gray-300 rounded-lg overflow-hidden">

              <!-- Sub-header del batch -->
              <div class="bg-gray-800 text-white px-4 py-2 flex items-center justify-between">
                <span class="rounded-full font-bold">#{{ fila.Lote }}</span>
                <span class="rounded-full font-bold">{{ fila.identificador }}</span>
              </div>

              <!-- Tabla -->
              <table class="w-full border-collapse text-sm">
                <tbody>
                  <tr class="border-b border-gray-200">
                    <td class="px-4 py-2.5 text-gray-700 font-medium bg-gray-50 w-2/3">No. cortes x hoja</td>
                    <td class="px-4 py-2.5 text-gray-900 font-bold text-right bg-white">
                      {{ fila.cert_cortesporhoja != null ? Number(fila.cert_cortesporhoja).toFixed(1) : '—' }}
                    </td>
                  </tr>
                  <tr class="border-b border-gray-200">
                    <td class="px-4 py-2.5 text-gray-700 font-medium bg-gray-50">Cantidad Hojas</td>
                    <td class="px-4 py-2.5 text-gray-900 font-bold text-right bg-white">
                      {{ fila.cert_canthojas != null ? Number(fila.cert_canthojas).toLocaleString() : '—' }}
                    </td>
                  </tr>
                  <tr class="border-b-2 border-gray-400 bg-gray-100">
                    <td class="px-4 py-2.5 text-gray-900 font-black">Cantidad cortes</td>
                    <td class="px-4 py-2.5 text-gray-900 font-black text-right text-lg">
                      {{ fila.cert_cantcortes != null ? Number(fila.cert_cantcortes).toLocaleString() : '—' }}
                    </td>
                  </tr>

                  <tr><td colspan="2" class="py-2 bg-white"></td></tr>

                  <tr class="border-b border-gray-200">
                    <td class="px-4 py-2.5 text-gray-700 font-medium bg-gray-50">Lbds picadura</td>
                    <td class="px-4 py-2.5 text-gray-900 font-bold text-right bg-white">
                      {{ fila.cert_picaduralbs != null ? Number(fila.cert_picaduralbs).toFixed(2) : '—' }}
                    </td>
                  </tr>
                  <tr class="border-b border-gray-200">
                    <td class="px-4 py-2.5 text-gray-700 font-medium bg-gray-50">Lbds cortes</td>
                    <td class="px-4 py-2.5 text-gray-900 font-bold text-right bg-white">
                      {{ fila.cert_corteslbs != null ? Number(fila.cert_corteslbs).toFixed(2) : '—' }}
                    </td>
                  </tr>

                  <tr><td colspan="2" class="py-2 bg-white"></td></tr>

                  <tr class="bg-gray-100">
                    <td class="px-4 py-3 text-gray-900 font-black">Cortes en una libra</td>
                    <td class="px-4 py-3 text-gray-900 font-black text-right text-xl">
                      {{ fila.cert_cantidadcortes != null ? Number(fila.cert_cantidadcortes).toLocaleString() : '—' }}
                    </td>
                  </tr>
                </tbody>
              </table>

            </div>
          </div>

          <!-- Footer -->
          <div class="p-4 border-t border-gray-200 bg-gray-50 rounded-b-xl flex justify-end">
            <button @click="mostrarModalDetalle = false" class="bg-gray-900 hover:bg-black text-white font-black py-2 px-8 rounded-lg uppercase text-sm">
              Cerrar
            </button>
          </div>

        </div>
      </div>
    </transition>

    <!-- HEADER -->
    <div class="bg-white rounded-t-lg shadow-md border border-gray-300 p-4 md:p-6 mb-3 w-full max-w-[1920px] mx-auto">
      <div class="grid grid-cols-3 items-center w-full">
        <div class="flex justify-start">
          <button @click="router.push('/menu')" class="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-bold bg-gray-100 px-4 py-2 rounded-lg shadow-sm border border-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
            </svg>
            <span class="font-black uppercase text-sm">Volver</span>
          </button>
        </div>

        <div class="flex flex-col items-center justify-center text-center">
          <img src="@/assets/img/logo-gcg.jpeg" class="h-14 md:h-20 object-contain" />
          <h2 class="text-sm md:text-lg font-black text-gray-800 underline tracking-widest uppercase mt-2">
            PRODUCCIÓN CORTES POR BATCH
          </h2>
        </div>

        <div class="flex justify-end">
          <div class="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-200 shadow-sm">
            <img :src="`https://ui-avatars.com/api/?name=${userName}&background=111827&color=fff&rounded=true&bold=true`" class="w-10 h-10 shadow-sm" />
            <div class="text-left hidden lg:block">
              <p class="text-sm font-black text-gray-900 uppercase leading-none">{{ userName }}</p>
              <p class="text-[10px] text-gray-500 font-bold uppercase mt-1">{{ userRol }}</p>
            </div>
            <button @click="mostrarModalLogout = true" class="text-gray-400 hover:text-gray-900 p-2 rounded-full border-l border-gray-200 ml-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="mt-4 flex flex-wrap justify-center items-center gap-6 bg-gray-50 p-3 rounded-lg border border-gray-200 shadow-inner">
        <div class="flex items-center space-x-3">
          <label class="font-black text-gray-800 text-sm uppercase">Desde:</label>
          <input type="date" v-model="fechaIni" class="border border-gray-400 rounded px-3 py-1.5 text-sm font-bold outline-none focus:ring-1 focus:ring-gray-800"/>
        </div>
        <div class="flex items-center space-x-3">
          <label class="font-black text-gray-800 text-sm uppercase">Hasta:</label>
          <input type="date" v-model="fechaFin" class="border border-gray-400 rounded px-3 py-1.5 text-sm font-bold outline-none focus:ring-1 focus:ring-gray-800"/>
        </div>
        <div class="flex items-center space-x-3 border-l pl-4 border-gray-300">
          <label class="font-black text-gray-800 text-sm uppercase">Módulo:</label>
          <select v-model="selectedModulo" class="border border-gray-400 rounded px-3 py-1.5 text-sm font-bold bg-white outline-none focus:ring-2 focus:ring-gray-800">
            <option v-for="mod in listaModulosCompleta" :key="mod" :value="mod">{{ mod }}</option>
          </select>
        </div>
        <button @click="consultarReporte" :disabled="cargando" class="bg-gray-900 text-white px-8 py-2 rounded text-sm font-black hover:bg-black uppercase shadow-md transition-all disabled:opacity-70">
          {{ cargando ? 'VERIFICANDO...' : 'CONSULTAR' }}
        </button>
      </div>
    </div>

    <!-- TABLA -->
    <div class="bg-white shadow-md rounded-b-lg border border-gray-300 p-4 w-full max-w-[1920px] mx-auto overflow-hidden">
      <div class="overflow-x-auto border border-gray-400 rounded-md">
        <table class="w-full text-center bg-white border-collapse">
          <thead class="bg-gray-200 text-gray-800 font-bold border-b-2 border-gray-400 uppercase text-[10px]">
            <tr class="bg-gray-300">
              <th class="border border-gray-400 p-2 w-10 bg-gray-200"></th>
              <th colspan="3" class="border border-gray-400 p-1">GENERAL DEL BATCH</th>
              <th colspan="4" class="border border-gray-400 p-1">LIBRAS (LBS)</th>
              <th class="border border-gray-400 p-1">EXPECTATIVA</th>
              <th colspan="2" class="border border-gray-400 p-1">UNIDADES REALES</th>
              <th colspan="2" class="border border-gray-400 p-1">DIFERENCIAS (%)</th>
            </tr>
            <tr>
              <th class="border border-gray-400 p-2 w-28 bg-gray-100 sticky left-0 z-20">NO.BATCH</th>
              <th class="border border-gray-400 p-2 w-36">MODULO</th>
              <th class="border border-gray-400 p-2 min-w-[280px]">DETALLE</th>
              <th class="border border-gray-400 p-2 bg-gray-50">CAPA</th>
              <th class="border border-gray-400 p-2 bg-gray-50">CORTES</th>
              <th class="border border-gray-400 p-2 bg-gray-50">PICADURA</th>
              <th class="border border-gray-400 p-2 bg-gray-50">PICADURA SUELO</th>
              <th class="border border-gray-400 p-2 font-black text-gray-900 bg-gray-100">SEGÚN CERT.</th>
              <th class="border border-gray-400 p-2">OPERARIOS</th>
              <th class="border border-gray-400 p-2">LBS CORTES</th>
              <th class="border border-gray-400 p-2">SEGÚN CERT.</th>
              <th class="border border-gray-400 p-2">SEGÚN OPER.</th>
            </tr>
          </thead>

          <tbody class="text-gray-900 divide-y divide-gray-300">
            <tr
              v-for="(fila, i) in dataParaMostrar"
              :key="i"
              class="hover:bg-gray-50 transition-colors"
            >
              <!-- BOTÓN OJO -->
             

              <td class="border border-gray-400 p-3 bg-gray-100 sticky left-0 z-10 text-center">
                <div class="text-lg font-black italic underline">#{{ fila.nobatch }}</div>
                <div class="text-[9px] text-gray-500 font-bold uppercase mt-1 leading-tight">
                  <div>{{ fila.hora_inicio }}</div>
                  <div>{{ fila.hora_final }}</div>
                </div>
              </td>
              <td class="border border-gray-400 p-2">
                <div class="text-xs font-black uppercase text-gray-800">{{ fila.Modulo }}</div>
               <div class="text-[10px] font-bold text-gray-500 italic mt-1 bg-gray-50 px-2 py-0.5">
               {{ fila.Personal }} Pers.
</div>
              </td>
              <td class="border border-gray-400 p-3 text-left leading-tight bg-white">
             <div class="space-y-1">
  <div class="flex items-center gap-2">
   <!-- Línea del lote -->
<div class="text-[11px]">{{ fila.Lote }}</div>


<!-- Línea de capa y variedad -->
<div class="flex items-center gap-2">
  <div class="text-[11px]">{{ fila.capa }}</div>
  
</div>
    <a
      href="#"
      @click.stop.prevent="verCertificado(fila)"
      class="text-blue-600 hover:text-blue-800 underline text-xs"
    >
      Certificado
    </a>
  </div>

<!-- Línea del identificador (ya correcto) -->
<div class="text-[11px]">{{ fila.identificador }}</div>
<div class="text-[10px] text-gray-500 uppercase font-black italic">
    {{ fila.Variedad }}
  </div>
<div class="flex items-center gap-2">
  <div class="text-[11px]">{{ fila.capa }}</div>
  
 </div>
</div>
              </td>
              <td class="border border-gray-400 p-2 text-right font-bold text-base bg-gray-50">{{ Number(fila.capalbs || 0).toFixed(1) }}</td>
              <td class="border border-gray-400 p-2 text-right font-bold text-base bg-gray-50">{{ Number(fila.corteslbs || 0).toFixed(1) }}</td>
              <td class="border border-gray-400 p-2 text-right font-bold text-base bg-gray-50">{{ Number(fila.picaduralbs || 0).toFixed(1) }}</td>
              <td class="border border-gray-400 p-2 text-right font-bold text-base bg-gray-50">{{ Number(fila.picadurasuelolbs || 0).toFixed(1) }}</td>
              <td class="border border-gray-400 p-2 text-right font-black text-base bg-gray-100">{{ Number(fila.undsesperadas || 0).toLocaleString() }}</td>
              <td class="border border-gray-400 p-2 text-right font-bold text-base">{{ Number(fila.undreales_balanza || 0).toLocaleString() }}</td>
              <td class="border border-gray-400 p-2 text-right font-bold text-base">{{ Number(fila.undreales_cortes || 0).toLocaleString() }}</td>
              <td class="border border-gray-400 p-2 text-right font-black text-base">{{ fila.porcdif_balanza }}%</td>
              <td class="border border-gray-400 p-2 text-right font-black text-base">{{ fila.porcdif_cortes }}%</td>
            </tr>

            <tr v-if="dataParaMostrar.length === 0">
              <td colspan="13" class="py-32 text-gray-400 italic text-center bg-gray-50">
                <p class="text-lg font-bold uppercase tracking-widest">Esperando consulta...</p>
                <p class="text-xs">Seleccione los filtros arriba y presione el botón consultar.</p>
              </td>
            </tr>
          </tbody>

          <tfoot v-if="dataParaMostrar.length > 0" class="bg-gray-200 text-gray-950 font-black uppercase text-[11px] border-t-4 border-gray-400">
            <tr>
              <td class="bg-gray-300"></td>
              <td colspan="3" class="p-4 text-right pr-8 bg-gray-300">TOTALES GENERALES:</td>
              <td class="p-4 text-right text-lg border-l border-gray-400">{{ formatSum('capalbs') }}</td>
              <td class="p-4 text-right text-lg border-l border-gray-400">{{ formatSum('corteslbs') }}</td>
              <td class="p-4 text-right text-lg border-l border-gray-400">{{ formatSum('picaduralbs') }}</td>
              <td class="p-4 text-right text-lg border-l border-gray-400">{{ formatSum('picadurasuelolbs') }}</td>
              <td class="p-4 text-right text-xl border-l border-gray-400 bg-gray-300">{{ formatSum('undsesperadas') }}</td>
              <td class="p-4 text-right text-lg border-l border-gray-400">{{ formatSum('undreales_balanza') }}</td>
              <td class="p-4 text-right text-lg border-l border-gray-400">{{ formatSum('undreales_cortes') }}</td>
              <td colspan="2" class="bg-gray-400"></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const cargando = ref(false);
const mostrarModalLogout = ref(false);
const mostrarModalDetalle = ref(false);

const userName = ref(localStorage.getItem('usuario_nombre') || 'Usuario');
const userRol = ref(localStorage.getItem('rol') || 'Admin');

const fechaIni = ref(new Date().toISOString().substr(0, 10));
const fechaFin = ref(new Date().toISOString().substr(0, 10));
const selectedModulo = ref('(Resumen General)');
const listaModulosBD = ref([]);
const dataParaMostrar = ref([]);

// filasSeleccionadas ahora es solo la fila que se está viendo
const filasSeleccionadas = ref([]);

const listaModulosCompleta = computed(() => ['(Resumen General)', ...listaModulosBD.value]);

const verCertificado = (fila) => {
  filasSeleccionadas.value = [fila];
  mostrarModalDetalle.value = true;
};

const cargarModulos = async () => {
  const token = localStorage.getItem('token');
  try {
    const res = await axios.get(`http://${window.location.hostname}:3000/api/modulos-cortes-es`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    listaModulosBD.value = res.data.map(m => m.Descripcion);
  } catch (error) {
    console.error("Error en Frontend al mapear módulos:", error);
  }
};

const consultarReporte = async () => {
  if (cargando.value) return;
  cargando.value = true;
  dataParaMostrar.value = [];

  const token = localStorage.getItem('token');
  try {
    const res = await axios.get(`http://${window.location.hostname}:3000/api/reporte-cortes-batch`, {
      params: { fechaIni: fechaIni.value, fechaFin: fechaFin.value },
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (res.data && res.data.length > 0) {
      dataParaMostrar.value = selectedModulo.value === '(Resumen General)'
        ? res.data
        : res.data.filter(f => f.Modulo === selectedModulo.value);
    } else {
      dataParaMostrar.value = [];
    }
  } catch (error) {
    console.error("Error cargando reporte:", error);
    dataParaMostrar.value = [];
  } finally {
    cargando.value = false;
  }
  
};

const formatSum = (key) => {
  const total = dataParaMostrar.value.reduce((acc, f) => acc + (Number(f[key]) || 0), 0);
  return total.toLocaleString('en-US', { minimumFractionDigits: 1 });
};

const confirmarCerrarSesion = () => { localStorage.clear(); router.push('/'); };

onMounted(() => { cargarModulos(); });
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-down-enter-active, .slide-down-leave-active { transition: all 0.25s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-10px); }
</style>