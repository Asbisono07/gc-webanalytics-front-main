<template>
  <div class="pt-4 pb-6 px-4 md:px-6 bg-gray-50 min-h-screen relative font-sans text-gray-900">
    
    <!-- MODAL -->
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

    <!-- HEADER -->
    <div class="bg-white rounded-t-lg shadow-md border border-gray-300 p-4 md:p-6 mb-3 w-full max-w-[1400px] mx-auto">
      <div class="grid grid-cols-3 items-center w-full">
        
        <!-- VOLVER -->
        <div class="flex justify-start">
          <button @click="router.push('/menu')" class="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-bold bg-gray-100 px-4 py-2 rounded-lg shadow-sm border border-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
            </svg>
            <span class="font-black uppercase text-sm">Volver</span>
          </button>
        </div>

        <!-- LOGO -->
        <div class="flex flex-col items-center justify-center text-center">
          <img src="@/assets/img/logo-gcg.jpeg" class="h-14 md:h-25 object-contain" />
          <h2 class="text-sm md:text-lg font-black text-gray-800 underline tracking-widest uppercase mt-2">
            REPORTE PRODUCCIÓN CORTES BN
          </h2>
        </div>

        <!-- USUARIO -->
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

      <!-- FILTROS -->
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

    <!-- CONTENIDO -->
   <div class="bg-white shadow-md rounded-b-lg border border-gray-300 p-3 md:p-5 w-full max-w-[1920px] mx-auto">
      <h3 class="text-xs md:text-sm font-black text-gray-800 mb-4 bg-gray-100 p-1.5 text-center rounded max-w-max mx-auto px-12 shadow-sm uppercase tracking-widest">
        CONTROL DE CORTES
      </h3>

      <div class="overflow-x-auto border border-gray-200 rounded-sm mb-4 scroll-smooth">
      <table class="w-full text-center border-collapse border border-gray-800 whitespace-nowrap bg-white">
        <thead class="bg-gray-200 text-gray-800 font-bold border-b-2 border-gray-800 uppercase italic text-[10px] md:text-xs">
          <tr>
            <th class="border border-gray-800 p-2 bg-gray-300">Lote</th>
            <th class="border border-gray-800 p-2">Corte GVF</th>
            <th class="border border-gray-800 p-2">Corte Wrap</th>
            <th class="border border-gray-800 p-2">Corte Mini</th>
            <th class="border border-gray-800 p-2">Picadura</th>
            <th class="border border-gray-800 p-2">Capote</th>
            <th class="border border-gray-800 p-2 bg-gray-300 font-black">Total Lbs</th>
          </tr>
        </thead>
        <tbody class="text-gray-800 font-bold text-sm md:text-base"> <tr v-for="(item, i) in datosReporte" :key="i" class="hover:bg-gray-50 border-b border-gray-300">
            <td class="border border-gray-800 p-2 text-left bg-gray-100 shadow-sm uppercase italic text-xs">{{ item.Lote }}</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ formatNumber(item.CorteGvf) }}</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ formatNumber(item.LbsCorteWrap) }}</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ formatNumber(item.LbsCorteMini) }}</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ formatNumber(item.PicaduraNoRachada) }}</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ formatNumber(item.Capote) }}</td>
            <td class="border border-gray-800 p-2 bg-gray-100 font-black text-right pr-4">{{ formatNumber(item.LbsTrabajadas) }}</td>
          </tr>
        </tbody>
        <tfoot class="bg-gray-200 font-black uppercase border-t-2 border-gray-800 text-sm md:text-base"> <tr>
            <td class="border border-gray-800 p-2 text-right px-4 bg-gray-300 shadow-sm text-xs">TOTALES:</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ totalizar('CorteGvf') }}</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ totalizar('LbsCorteWrap') }}</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ totalizar('LbsCorteMini') }}</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ totalizar('PicaduraNoRachada') }}</td>
            <td class="border border-gray-800 p-2 text-right pr-4">{{ totalizar('Capote') }}</td>
            <td class="border border-gray-800 p-2 bg-gray-300 text-right pr-4">{{ totalizar('LbsTrabajadas') }}</td>
          </tr>
        </tfoot>
      </table>
    </div>

      

      <div class="mt-8 border-t-2 border-gray-100 pt-6">
        <div class="flex items-center mb-4">
          <h3 class="text-sm font-black text-gray-800 uppercase tracking-widest">
            Reporte de empleados
          </h3>
        </div>

       <div class="mt-4 mb-4 flex justify-start w-full">
        <div class="bg-white border-2 border-gray-800 shadow-sm rounded-lg p-2 px-6 flex items-center space-x-6 border-r-8 border-r-gray-800">
          <span class="text-[10px] font-black text-gray-700 uppercase tracking-tighter">Unidades producidas:</span>
          <span class="text-lg md:text-xl font-black text-green-800"> {{ totalIncentivosCalculado }}
          </span>
        </div>
      </div>
        
     <div class="max-w-2xl overflow-x-auto border border-gray-200 rounded-sm mb-4 scroll-smooth">
          <table class="w-full text-[10px] md:text-xs text-center border-collapse border border-gray-800 whitespace-nowrap bg-white">
            <thead class="bg-gray-200 text-gray-800 font-bold border-b-2 border-gray-800 uppercase italic">
              <tr>
                <th class="border border-gray-800 p-2 bg-gray-300 w-24">ID</th>
                <th class="border border-gray-800 p-2">Nombre del Empleado</th>
                <th class="border border-gray-800 p-2 bg-gray-300 font-black">Total Unidades</th>
              </tr>
            </thead>
            <tbody class="text-gray-800 font-bold text-sm md:text-base"> 
              <tr v-for="emp in datosIncentivos" :key="emp.EmpleadoIden" class="border-b border-gray-200 hover:bg-gray-200 transition-colors">
  <td class="border border-gray-800 p-2 text-center bg-gray-100 uppercase italic text-[15px]">{{ emp.EmpleadoIden }}</td>
  <td class="border border-gray-800 p-2 text-left px-4 uppercase text-[15px]">{{ emp.EmpleadoNombre }}</td>
  <td class="border border-gray-800 p-2 bg-gray-100 font-black text-right pr-4 text-[15px]">
    {{ Number(emp.Total || 0).toLocaleString('en-US') }}
  </td>
</tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';


const router = useRouter();
const userRol = ref(localStorage.getItem('rol') || '');
const userName = ref(localStorage.getItem('usuario_nombre') || 'Usuario');
const mostrarModalLogout = ref(false);
const cargando = ref(false);

const fechaIni = ref(new Date().toISOString().substr(0, 10));
const fechaFin = ref(new Date().toISOString().substr(0, 10));
const datosReporte = ref([]);
const datosIncentivos = ref([]);

const consultarReporte = async () => {
  if (cargando.value) return;
  cargando.value = true;
  const token = localStorage.getItem('token');
  const params = { fechaIni: fechaIni.value, fechaFin: fechaFin.value };

  try {
    // 1. Intentar cargar Reporte Principal
    try {
      const resReporte = await axios.get(`http://${window.location.hostname}:3000/api/reporte-cortes-bo`, { 
        params, 
        headers: { Authorization: `Bearer ${token}` },
        timeout: 20000 
      });
      datosReporte.value = resReporte.data;
    } catch (e) {
      console.error("Error Lotes:", e);
    }

    // 2. Intentar cargar Incentivos (Independiente)
    try {
      const resIncentivos = await axios.get(`http://${window.location.hostname}:3000/api/reporte-incentivos-bo`, { 
        params, 
        headers: { Authorization: `Bearer ${token}` },
        timeout: 20000 
      });
      datosIncentivos.value = resIncentivos.data;
    } catch (e) {
      console.error("Error Incentivos (Backend no listo):", e);
    }

  } catch (e) {
    console.error("Error General:", e);
  } finally {
    cargando.value = false;
  }
};
const formatNumber = (n) => n ? Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00';

const totalizar = (key, integer = false) => {
  // Sumamos el campo correspondiente (incluyendo Produccion) de todo el array de datos
  const sum = datosReporte.value.reduce((acc, item) => acc + (Number(item[key]) || 0), 0);
  return integer ? Math.round(sum).toLocaleString('en-US') : formatNumber(sum);
};

const confirmarCerrarSesion = () => { localStorage.clear(); router.push('/'); };

const totalIncentivosCalculado = computed(() => {
  if (!datosIncentivos.value || datosIncentivos.value.length === 0) return '0';
  
  const suma = datosIncentivos.value.reduce((acc, emp) => {
    return acc + (Number(emp.Total) || 0);
  }, 0);
  
  return Math.round(suma).toLocaleString('en-US');
});



onMounted(() => {
  consultarReporte();

});
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.overflow-x-auto::-webkit-scrollbar { height: 8px; }
.overflow-x-auto::-webkit-scrollbar-track { background: #f3f4f6; }
.overflow-x-auto::-webkit-scrollbar-thumb { background: #9ca3af; border-radius: 10px; }
</style>