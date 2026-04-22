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
          <img src="@/assets/img/logo-gcg.jpeg" class="h-14 md:h-20 object-contain" />
          <h2 class="text-sm md:text-lg font-black text-gray-800 underline tracking-widest uppercase mt-2">
            PRODUCCION SOBRES ESP
          </h2>
        </div>

        <div class="flex justify-end">
          <div class="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-200 shadow-sm">
            <img :src="`https://ui-avatars.com/api/?name=${userName}&background=111827&color=fff&rounded=true&bold=true`" class="w-10 h-10 shadow-sm" />
            <div class="text-left hidden lg:block">
              <p class="text-sm font-black text-gray-900 uppercase leading-none">{{ userName }}</p>
              <p class="text-[10px] text-gray-500 font-bold uppercase mt-1">{{ userRol }}</p>
            </div>
            <button @click="mostrarModalLogout = true" class="text-gray-400 hover:text-gray-900 p-2 rounded-full transition-colors ml-1 border-l border-gray-200">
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
          <select v-model="selectedModulo" 
                  class="border border-gray-400 rounded px-3 py-1.5 text-sm font-bold bg-white outline-none focus:ring-2 focus:ring-gray-800 transition-all">
            <option v-for="mod in listaModulosCompleta" :key="mod" :value="mod">{{ mod }}</option>
          </select>
        </div>

        <button @click="consultarReporte" :disabled="cargando" class="bg-gray-900 text-white px-8 py-2 rounded text-sm font-black hover:bg-black uppercase shadow-md transition-all disabled:opacity-70">
          {{ cargando ? 'VERIFICANDO...' : 'CONSULTAR' }}
        </button>
      </div>
    </div>

    <div class="bg-white shadow-md rounded-b-lg border border-gray-300 p-4 w-full max-w-[1920px] mx-auto overflow-hidden min-h-[400px]">
      <div class="overflow-x-auto border border-gray-400 rounded-md">
        <table class="w-full text-center bg-white border-collapse">
          <thead class="bg-gray-200 text-gray-800 font-bold border-b-2 border-gray-400 uppercase text-[10px]">
            <tr>
              <th class="border border-gray-400 p-2 bg-gray-300 sticky left-0 z-20 w-24">MÓDULO</th>
              <th class="border border-gray-400 p-2 w-48">PRODUCTO</th>
              <th class="border border-gray-400 p-2 w-20">ID</th>
              <th class="border border-gray-400 p-2 min-w-[200px]">EMPLEADO</th>
              <th v-for="h in ['8AM','9AM','10AM','11AM','12PM','2PM','3PM','4PM','5PM']" :key="h" class="border border-gray-400 p-2">{{ h }}</th>
              <th class="border border-gray-400 p-2 bg-gray-300">EXTRA</th>
              <th class="border border-gray-400 p-2 bg-gray-300 font-black text-gray-900">TOTAL</th>
            </tr>
          </thead>
          <tbody class="text-gray-900 divide-y divide-gray-300">
            <tr v-for="(fila, i) in dataParaMostrar" :key="i" class="hover:bg-gray-50 transition-colors">
              <td class="border border-gray-400 p-2 text-left bg-gray-100 uppercase text-[9px] font-black sticky left-0 z-10">
                {{ fila.Modulo }}
              </td>
              <td class="border border-gray-400 p-2 text-left text-[9px] text-gray-600 bg-gray-50 italic leading-tight">
                {{ fila.Producto }}
              </td>
              <td class="border border-gray-400 p-2 text-center text-xs font-bold bg-white">
                {{ fila.EmpleadoIden }}
              </td>
              <td class="border border-gray-400 p-2 text-left text-xs font-black bg-white">
                {{ fila.EmpleadoNombre }}
              </td>
              <td v-for="h in horasKey" :key="h" class="border border-gray-400 p-2 text-right pr-3 font-bold text-sm">
                {{ Number(fila[h] || 0).toLocaleString('en-US') }}
              </td>
              <td class="border border-gray-400 p-2 bg-gray-50 text-right pr-3 font-black text-sm text-gray-700">
                {{ Number(fila.Extra || 0).toLocaleString('en-US') }}
              </td>
              <td class="border border-gray-400 p-2 bg-gray-100 text-right pr-3 font-black text-base text-black">
                {{ Number(fila.TotalEmpaque || 0).toLocaleString('en-US') }}
              </td>
            </tr>
            <tr v-if="dataParaMostrar.length === 0">
              <td colspan="16" class="py-20 text-gray-400 italic text-center">
                No hay registros disponibles. Seleccione los filtros y presione CONSULTAR.
              </td>
            </tr>
          </tbody>
          <tfoot class="bg-gray-300 font-black uppercase text-gray-900 border-t-2 border-gray-400">
            <tr>
              <td colspan="4" class="p-4 text-right pr-6 bg-gray-200 text-xs">TOTALES GENERALES:</td>
              <td v-for="h in horasKey" :key="h" class="p-4 text-right pr-4 border-l border-gray-400 text-base">
                {{ Number(sumarColumna(h)).toLocaleString('en-US') }}
              </td>
              <td class="p-4 text-right pr-4 border-l border-gray-400 text-base">
                {{ Number(sumarColumna('Extra')).toLocaleString('en-US') }}
              </td>
              <td class="p-4 text-right pr-4 bg-gray-400 text-2xl">
                {{ Number(totalGeneral).toLocaleString('en-US') }}
              </td>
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

// --- IDENTIDAD (Basado en tu Login) ---
const userName = ref(localStorage.getItem('usuario_nombre') || 'Usuario');
const userRol = ref(localStorage.getItem('rol') || 'Consultor');

// --- FILTROS (Vinculados a los inputs) ---
const fechaIni = ref(new Date().toISOString().substr(0, 10));
const fechaFin = ref(new Date().toISOString().substr(0, 10));
const selectedModulo = ref('(Resumen General)');

// --- DATOS ---
const listaModulosBD = ref([]); // Nombres de la Vista SQL
const dataParaMostrar = ref([]); // Lo que realmente se ve en la tabla
const horasKey = ['8am','9am','10am','11am','12am','2pm','3pm','4pm','5pm'];

// --- LÓGICA DE MÓDULOS ---

// Esta lista llena el selector desde que carga la página
const listaModulosCompleta = computed(() => {
  return ['(Resumen General)', ...listaModulosBD.value];
});

// --- FUNCIONES ---

// 1. Carga los módulos de la Vista de SQL (Ejecuta al entrar)
const cargarModulosDesdeVista = async () => {
  const token = localStorage.getItem('token');
  try {
    const res = await axios.get(`http://${window.location.hostname}:3000/api/modulos-sobres-esp`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    listaModulosBD.value = res.data;
  } catch (error) {
    console.error("Error cargando módulos de la vista:", error);
  }
};

// 2. Consulta el reporte (Solo aquí se actualiza la tabla)
const consultarReporte = async () => {
  if (cargando.value) return;
  cargando.value = true;
  const token = localStorage.getItem('token');

  try {
    const res = await axios.get(`http://${window.location.hostname}:3000/api/reporte-empaque-bag`, {
      params: { fechaIni: fechaIni.value, fechaFin: fechaFin.value },
      headers: { 'Authorization': `Bearer ${token}` }
    });

    // APLICA EL FILTRO AQUÍ (Dentro de la función, no en una computada)
    // Así la tabla solo cambia cuando el usuario le da al botón.
    if (selectedModulo.value === '(Resumen General)') {
      dataParaMostrar.value = res.data;
    } else {
      dataParaMostrar.value = res.data.filter(f => f.Modulo === selectedModulo.value);
    }

  } catch (error) {
    console.error("Error cargando reporte:", error);
    if(error.response?.status === 403) alert("Sesión expirada o sin permisos.");
  } finally {
    cargando.value = false;
  }
};

// --- TOTALES (Basados en la data estática de la tabla) ---
const totalGeneral = computed(() => {
  return dataParaMostrar.value.reduce((acc, f) => acc + (Number(f.TotalEmpaque) || 0), 0);
});

const sumarColumna = (col) => {
  return dataParaMostrar.value.reduce((acc, f) => acc + (Number(f[col]) || 0), 0);
};

// --- SESIÓN ---
const confirmarCerrarSesion = () => {
  localStorage.clear();
  router.push('/');
};

// --- INICIO ---
onMounted(() => {
  cargarModulosDesdeVista(); // Llena el select de inmediato
  consultarReporte();        // Carga la tabla inicial
});
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>