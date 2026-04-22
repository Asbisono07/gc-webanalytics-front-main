<template>
  <div class="pt-4 pb-6 px-4 md:px-6 bg-gray-50 min-h-screen relative font-sans text-gray-900">
    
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
          <img src="@/assets/img/logo-gcg.jpeg" class="h-14 md:h-25 object-contain" />
          <h2 class="text-sm md:text-lg font-black text-gray-800 underline tracking-widest uppercase mt-2">
            REPORTE PRODUCCIÓN CORTES ESP
          </h2>
        </div>

        <div class="flex justify-end">
          <div class="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-200 shadow-sm">
            <img :src="`https://ui-avatars.com/api/?name=${userName}&background=111827&color=fff&rounded=true&bold=true`" class="w-10 h-10 shadow-sm" />
            <div class="text-left hidden lg:block">
              <p class="text-sm font-black text-gray-900 uppercase">{{ userName }}</p>
              <p class="text-xs text-gray-500 font-bold uppercase">{{ userRol }}</p>
            </div>
            <button @click="mostrarModalLogout = true" class="text-gray-400 hover:text-gray-900 p-2 rounded-full">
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
        <button @click="consultarReporte" :disabled="cargando" class="bg-gray-900 text-white px-6 py-2 rounded text-sm font-black hover:bg-black uppercase shadow-md transition-all disabled:opacity-70">
          {{ cargando ? 'VERIFICANDO...' : 'CONSULTAR' }}
        </button>
      </div>
    </div>

    <div class="w-full max-w-[1920px] mx-auto space-y-4">
      
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-5 space-y-3">
          <div class="bg-white border-2 border-gray-300 rounded-lg shadow-md overflow-hidden">
            <table class="w-full text-center border-collapse bg-white">
              <thead class="bg-gray-100 text-gray-1000 font-black border-b-2 border-gray-300 uppercase text-[10px] tracking-widest">
                <tr>
                  <th class="p-2 border-r border-gray-300">MODULO</th>
                  <th class="p-2 border-r border-gray-300">TOTAL CORTES</th>
                  <th class="p-2 border-r border-gray-300">META</th>
                  <th class="p-2">% CUMPL.</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr v-for="item in dataEsperanza" :key="item.Modulo" class="font-black text-gray-1000">
                  <td class="p-3 border-r border-gray-300 text-left bg-gray-50 text-[10px] uppercase">{{ item.Modulo || '--' }}</td>
                  <td class="p-3 border-r border-gray-300 text-xl">{{ Number(item.TotalCortes || 0).toLocaleString('en-US') }}</td>
                  <td class="p-3 border-r border-gray-300 text-xl text-gray-900">{{ Number(item.TotalMeta || 0).toLocaleString('en-US') }}</td>
                  <td class="p-3">
                    <span class="bg-gray-900 text-white px-3 py-1 rounded text-base block w-full">
                      {{ item.TotalMeta > 0 ? Math.round((item.TotalCortes / item.TotalMeta) * 100) : 0 }}%
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="bg-white border border-gray-300 rounded-lg p-4 shadow-sm">
            <h3 class="text-xs font-black text-gray-1000 mb-4 bg-gray-100 p-1.5 text-center rounded shadow-sm uppercase tracking-widest border border-gray-200">
              ESTADO DEL ÁREA DE CORTE
            </h3>
            <div class="space-y-3 px-2">
              <div class="flex justify-between items-center">
                <span class="text-xs font-black text-gray-600 uppercase">TOTAL UNIDADES:</span>
                <span class="text-xl font-black text-gray-900">{{ Number(totalGeneral).toLocaleString('en-US') }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-xs font-black text-gray-600 uppercase">META VS PROD:</span>
                <span 
  class="text-sm font-black uppercase"
  :class="(totalMeta - totalGeneral) > 0 ? 'text-red-700' : 'text-green-700'"
>
  {{ (totalMeta - totalGeneral) > 0 ? 'FALTAN' : 'SOBRAN' }} 
  {{ Number(Math.abs(totalMeta - totalGeneral)).toLocaleString('en-US') }}
</span>
              </div>
              <div class="flex justify-between items-center border-t-2 border-gray-200 pt-3">
                <span class="text-xs font-black text-gray-900 uppercase">CUMPLIMIENTO:</span>
                <span class="text-3xl font-black text-gray-900 underline">{{ cumplimientoGlobal }}%</span>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 bg-white border border-gray-300 rounded-lg p-5 shadow-sm min-h-[400px]">
           <div class="flex justify-between items-center mb-4 border-b-2 border-gray-100 pb-2 font-black uppercase text-sm text-gray-1000">
              <span>META VS PRODUCCIÓN</span>
              <div class="flex space-x-4">
                <span class="bg-gray-100 px-3 py-0.5 border border-gray-200 rounded shadow-sm">HORAS JORNADA: {{ dataEsperanza[0]?.TotalHoras }}</span>
                <span class="bg-gray-900 text-white px-3 py-0.5 rounded shadow-sm">EXTRAS: {{ dataEsperanza[0]?.TotalHorasExtras }}</span>
              </div>
           </div>
           <apexchart type="bar" height="350" :options="chartOptions" :series="chartSeries"></apexchart>
        </div>
      </div>

 <div class="bg-white border-2 border-gray-400 rounded-md shadow-md overflow-hidden relative">
  <h3 class="text-[10px] md:text-xs font-black text-gray-800 bg-gray-100 p-2 text-center uppercase tracking-widest border-b-2 border-gray-400 shadow-inner">
    DETALLE POR HORA MODULAR
  </h3>

  <div class="overflow-x-auto scroll-smooth">
    <table class="w-full text-center bg-white border-collapse border-2 border-gray-400">
      
      <thead class="bg-gray-200 text-gray-800 font-bold border-b-2 border-gray-400 uppercase text-[10px] md:text-[11px]">
        <tr>
          <th class="border-2 border-gray-400 p-3 bg-gray-300 sticky left-0 z-20">MÓDULO</th>
          <th class="border-2 border-gray-400 p-3">PERSONAL</th>
          <th v-for="h in ['8AM','9AM','10AM','11AM','12PM','2PM','3PM','4PM','5PM']" :key="h" class="border-2 border-gray-400 p-3">
            {{ h }}
          </th>
          <th class="border-2 border-gray-400 p-3 bg-gray-300">EXTRA</th>
          <th class="border-2 border-gray-400 p-3 bg-gray-300 font-black text-gray-900">TOTAL</th>
        </tr>
      </thead>

      <tbody class="text-gray-900 font-bold divide-y divide-gray-300 border-2 border-gray-400">
  <tr v-for="fila in dataEsperanza" :key="fila.Modulo" class="hover:bg-gray-50">
    <td class="border-2 border-gray-400 p-4 text-left bg-gray-100 uppercase text-xs sticky left-0 z-10 font-black">
      {{ fila.Modulo || '--' }}
    </td>
    <td class="border-2 border-gray-400 p-4 text-right text-gray-700 font-black text-lg">
      {{ fila.Personal }}
    </td>
    <td v-for="h in ['8am','9am','10am','11am','12am','2pm','3pm','4pm','5pm']" :key="h" class="border-2 border-gray-400 p-4 text-right text-lg font-black text-gray-800">
      {{ Number(fila[h] || 0).toLocaleString('en-US') }}
    </td>
    <td class="border-2 border-gray-400 p-4 text-right bg-gray-50 text-black font-black text-lg">
      {{ Number(fila.Extra || 0).toLocaleString('en-US') }}
    </td>
    <td class="border-2 border-gray-400 p-4 text-right bg-gray-200 font-black text-xl text-black">
      {{ Number(fila.TotalCortes || 0).toLocaleString('en-US') }}
    </td>
  </tr>

  <tr v-if="dataEsperanza.length === 0">
    <td colspan="13" class="py-24 text-center bg-white">
      <div class="flex flex-col items-center justify-center space-y-2">
        
        <p class="text-gray-400 italic font-medium tracking-wide">
          No hay registros de producción para esta fecha.
        </p>
        <p class="text-[10px] text-gray-300 uppercase font-black">
          Esperando datos del sistema...
        </p>
      </div>
    </td>
  </tr>
</tbody>

      <tfoot class="bg-gray-300 font-black uppercase border-t-2 border-gray-400 text-gray-950 border-2 border-gray-400">
        <tr>
          <td class="border-2 border-gray-400 p-4 text-left px-4 bg-gray-200 text-[10px]" style="position: sticky; left: 0; z-index: 10;">
            TOTAL:
          </td>
          <td class="border-2 border-gray-400 p-4 bg-gray-100 text-gray-900 font-black text-right text-lg">
            {{ totalPersonal }}
          </td>
          <td v-for="h in ['8am','9am','10am','11am','12am','2pm','3pm','4pm','5pm']" :key="h" class="border-2 border-gray-400 bg-gray-50 p-4 text-right font-black text-gray-900 text-lg">
            {{ sumarColumna(h) }}
          </td>
          <td class="border-2 border-gray-400 p-4 text-right bg-gray-200 text-lg font-black">
            {{ sumarColumna('Extra') }}
          </td>
          <td class="border-2 border-gray-400 p-4 text-right bg-gray-300 text-black text-xl">
            {{ Number(totalGeneral).toLocaleString('en-US') }}
          </td>
        </tr>
      </tfoot>

    </table>
  </div>
</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';
import VueApexCharts from "vue3-apexcharts";

const apexchart = VueApexCharts;
const router = useRouter();
const userName = ref(localStorage.getItem('usuario_nombre') || 'Usuario');
const userRol = ref(localStorage.getItem('rol') || '');
const mostrarModalLogout = ref(false);
const cargando = ref(false);

const fechaIni = ref(new Date().toISOString().substr(0, 10));
const fechaFin = ref(new Date().toISOString().substr(0, 10));
const dataEsperanza = ref([]);

const consultarReporte = async () => {
  if (cargando.value) return;
  cargando.value = true;
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`http://${window.location.hostname}:3000/api/reporte-cortes-es`, {
      params: { fechaIni: fechaIni.value, fechaFin: fechaFin.value },
      headers: { 'Authorization': `Bearer ${token}` }
    });
    dataEsperanza.value = response.data;
  } catch (error) {
    console.error("Error:", error);
  } finally {
    setTimeout(() => { cargando.value = false; }, 500);
  }
};

const sumarColumna = (key) => {
  const suma = dataEsperanza.value.reduce((acc, fila) => acc + (Number(fila[key]) || 0), 0);
  return suma.toLocaleString('en-US');
};

const totalGeneral = computed(() => dataEsperanza.value.reduce((acc, i) => acc + (Number(i.TotalCortes) || 0), 0));
const totalMeta = computed(() => dataEsperanza.value.reduce((acc, i) => acc + (Number(i.TotalMeta) || 0), 0));
const totalPersonal = computed(() => dataEsperanza.value.reduce((acc, i) => acc + (Number(i.Personal) || 0), 0));
const cumplimientoGlobal = computed(() => totalMeta.value > 0 ? Math.round((totalGeneral.value / totalMeta.value) * 100) : 0);

const chartSeries = computed(() => {
  if (dataEsperanza.value.length === 0) {
    return [
      { name: 'REAL', data: [0] },
      { name: 'META', data: [0] }
    ];
  }
  return [
    { name: 'REAL', data: dataEsperanza.value.map(i => i.TotalCortes) },
    { name: 'META', data: dataEsperanza.value.map(i => i.TotalMeta) }
  ];
});

const chartOptions = computed(() => ({
  chart: { type: 'bar', toolbar: { show: false } },
  colors: ['#111827', '#9ca3af'],
  plotOptions: { bar: { horizontal: false, columnWidth: '55%', borderRadius: 0 } },
  dataLabels: { enabled: false },
  stroke: { show: true, width: 2, colors: ['transparent'] },
  xaxis: { 
    // Si no hay datos, mostramos un label genérico
    categories: dataEsperanza.value.length > 0 ? dataEsperanza.value.map(i => i.Modulo) : ['SIN DATOS'], 
    labels: { style: { fontWeight: 900 } } 
  },
  legend: { position: 'top', fontWeight: 900 },
  noData: {
    text: 'Esperando datos...',
    align: 'center',
    verticalAlign: 'middle',
    style: { color: '#9ca3af', fontSize: '14px' }
  }
}));




const confirmarCerrarSesion = () => { localStorage.clear(); router.push('/'); };

onMounted(consultarReporte);
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.overflow-x-auto::-webkit-scrollbar { height: 10px; }
.overflow-x-auto::-webkit-scrollbar-track { background: #f3f4f6; }
.overflow-x-auto::-webkit-scrollbar-thumb { background: #9ca3af; border-radius: 5px; }
</style>