<template>
  <div class="pt-4 pb-6 px-6 bg-gray-50 min-h-screen relative font-sans text-gray-900">
    
    <!-- MODAL -->
    <transition name="fade">
      <div v-if="mostrarModalLogout" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
        <div class="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 text-center border border-gray-300">
            <h3 class="text-2xl font-extrabold text-gray-900 mb-3 uppercase">Cerrar Sesión</h3>
            <p class="text-sm text-gray-500 font-bold mb-6 italic">¿Estás seguro de que deseas salir?</p>
            <div class="flex space-x-4">
              <button @click="mostrarModalLogout = false" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg transition-colors uppercase text-sm">Cancelar</button>
              <button @click="confirmarCerrarSesion" class="flex-1 bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-colors shadow-md uppercase text-sm">Salir</button>
            </div>
        </div>
      </div>
    </transition>

    <!-- HEADER -->
    <div class="bg-white rounded-t-lg shadow-md border border-gray-300 p-4 md:p-6 mb-3 w-full max-w-[1400px] mx-auto">
      <div class="grid grid-cols-3 items-center w-full">
        
        <!-- BOTÓN VOLVER -->
        <div class="flex justify-start">
          <button @click="router.push('/menu')" class="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-bold bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg shadow-sm transition-all border border-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
            </svg>
            <span class="font-black uppercase text-sm">Volver</span>
          </button>
        </div>

        <!-- LOGO Y TÍTULO -->
        <div class="flex flex-col items-center justify-center text-center">
          <img src="@/assets/img/logo-gcg.jpeg" alt="Logo" class="h-14 md:h-25 object-contain" />
          <h2 class="text-sm md:text-lg font-black text-gray-700 underline tracking-widest uppercase mt-2">
            REPORTE DE CLASIFICACIÓN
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
            <button @click="mostrarModalLogout = true" class="text-gray-400 hover:text-gray-900 p-2 rounded-full transition-colors">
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
          <input type="date" v-model="startDate" class="border border-gray-400 rounded px-3 py-1.5 text-sm font-bold outline-none focus:ring-1 focus:ring-gray-800"/>
        </div>

        <div class="flex items-center space-x-3">
          <label class="font-black text-gray-800 text-sm uppercase">Hasta:</label>
          <input type="date" v-model="endDate" class="border border-gray-400 rounded px-3 py-1.5 text-sm font-bold outline-none focus:ring-1 focus:ring-gray-800"/>
        </div>
<div v-if="tienePermiso('Administrador') || tienePermiso('PRODUCCION TOBACCO') || modulosDisponibles.length > 1" 
     class="flex items-center space-x-3 border-l pl-4 border-gray-300">
  
  <label class="font-black text-gray-800 text-sm uppercase ">Módulo:</label>
  
  <select v-model="selectedModulo" 
          class="border border-gray-400 rounded px-3 py-1.5 text-sm font-bold bg-white outline-none focus:ring-2 focus:ring-gray-800 transition-all">
    
    <option v-if="tienePermiso('Administrador') || tienePermiso('PRODUCCION TOBACCO')" 
            value="PRODUCCION TOBACCO">
      (Resumen General)
    </option>
    
    <option v-for="mod in modulosDisponibles" 
            :key="mod" 
            :value="mod">
      {{ mod }}
    </option>

  </select>
</div>

      </div>
    </div>

    <!-- CONTENIDO -->
   <div class="bg-white shadow-md rounded-b-lg border border-gray-300 p-5 md:p-6 w-full max-w-[1400px] mx-auto min-h-[500px]">
      <h3 class="text-xs md:text-sm font-black text-gray-800 mb-5 bg-gray-100 p-1.5 text-center rounded mx-auto px-12 uppercase tracking-widest">
        DETALLE DE PRODUCCIÓN
      </h3>

      <div class="flex flex-col lg:flex-row gap-6 items-start">
        <div class="flex-1 w-full overflow-x-auto border border-gray-200 rounded-sm shadow-sm">
          <table class="w-full text-center border-collapse border border-gray-800 whitespace-nowrap bg-white">
            <thead class="bg-gray-200 text-gray-800 font-bold border-b-2 border-gray-800 text-[10px] md:text-xs">
              <tr>
                <th class="border border-gray-800 p-2 bg-gray-300 min-w-[150px] sticky left-0 z-20 shadow-sm uppercase tracking-tighter">Métricas</th>
                <th class="border border-gray-800 p-2 w-24 md:w-32">LÍNEA 1</th>
                <th class="border border-gray-800 p-2 w-24 md:w-32">LÍNEA 2</th>
                <th class="border border-gray-800 p-2 w-24 md:w-32">LÍNEA 3</th>
                <th class="border border-gray-800 p-2 w-24 md:w-32">LÍNEA 4</th>
                <th class="border border-gray-800 p-2 w-24 md:w-32">LÍNEA 5</th>
                <th class="border border-gray-800 p-2 w-24 md:w-32">LÍNEA 6</th>
                <th class="border border-gray-800 p-2 w-24 md:w-32">LÍNEA 7</th>
                <th class="border border-gray-800 p-2 w-24 md:w-32">LÍNEA 8</th>
                
                
                <th class="border border-gray-800 p-2 w-28 md:w-32 bg-gray-300 uppercase font-black">Total</th>
              </tr>
            </thead>
            <tbody class="text-sm md:text-base"> <template v-for="(metric, index) in metricsConfig" :key="index">
                <tr :class="metric.isTotal ? 'font-black bg-gray-200' : 'hover:bg-gray-50 bg-white transition-colors'">
                  <td class="border border-gray-800 p-2 font-bold text-left bg-gray-100 sticky left-0 z-10 shadow-sm uppercase text-xs">{{ metric.label }}</td>
                  <td class="border border-gray-800 p-2 text-right pr-4">{{ getCellValue('LINEA 1', metric.key) }}</td>
                  <td class="border border-gray-800 p-2 text-right pr-4">{{ getCellValue('LINEA 2', metric.key) }}</td>
                  <td class="border border-gray-800 p-2 text-right pr-4">{{ getCellValue('LINEA 3', metric.key) }}</td>
                  <td class="border border-gray-800 p-2 text-right pr-4">{{ getCellValue('LINEA 4', metric.key) }}</td>
                  <td class="border border-gray-800 p-2 text-right pr-4">{{ getCellValue('LINEA 5', metric.key) }}</td>
                  <td class="border border-gray-800 p-2 text-right pr-4">{{ getCellValue('LINEA 6', metric.key) }}</td>
                  <td class="border border-gray-800 p-2 text-right pr-4">{{ getCellValue('LINEA 7', metric.key) }}</td>
                  <td class="border border-gray-800 p-2 text-right pr-4">{{ getCellValue('LINEA 8', metric.key) }}</td>
                  <td class="border border-gray-800 p-2 font-black bg-gray-100 text-right pr-8">
                    {{ getCellValue('TOTAL MODULO', metric.key) }}
                  </td>
                </tr>
                <tr v-if="index === 1">
                  <td colspan="6" class="h-2 bg-gray-50 border-l border-r border-gray-800 border-y border-gray-200"></td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>

        <div class="w-full lg:w-72 flex flex-col gap-4">
          <div class="bg-white border-t-4 border-gray-800 shadow-lg rounded-xl p-5 border border-gray-200">
            <h4 class="text-xs font-black text-gray-900 uppercase tracking-tighter mb-5 border-b pb-2">Analisis de resultado</h4>
            <div class="mb-5">
              <div class="flex justify-between items-end mb-1">
                <span class="text-[9px] font-black text-gray-500 uppercase tracking-tight">Castaño / Claro / Oscuro</span>
                <span class="text-sm font-black text-green-700">{{ formatNumber(resumenCalidad.bueno) }} LB</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2.5 shadow-inner overflow-hidden border border-gray-300">
                <div class="bg-green-600 h-full transition-all duration-1000" :style="{ width: resumenCalidad.porcentajeBueno + '%' }"></div>
              </div>
              <p class="text-right text-xs font-black text-green-700 mt-1.5 uppercase">{{ resumenCalidad.porcentajeBueno }}% Eficiencia</p>
            </div>
            <div class="mb-2">
              <div class="flex justify-between items-end mb-1">
                <span class="text-[9px] font-black text-gray-500 uppercase tracking-tight">Otros</span>
                <span class="text-sm font-black text-gray-800">{{ formatNumber(resumenCalidad.otros) }} LB</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2.5 shadow-inner overflow-hidden border border-gray-300">
                <div class="bg-gray-800 h-full transition-all duration-1000" :style="{ width: resumenCalidad.porcentajeOtros + '%' }"></div>
              </div>
              <p class="text-right text-xs font-black text-gray-500 mt-1.5 uppercase">{{ resumenCalidad.porcentajeOtros }}% Otros</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router'; 
import axios from 'axios';

const router = useRouter();
const route = useRoute();

// CORRECCIÓN: Usar la clave 'rol' que definimos en el Login corregido
const userRol = ref(localStorage.getItem('rol') || '');
const userName = ref(localStorage.getItem('usuario_nombre') || 'Usuario');
const mostrarModalLogout = ref(false);

const confirmarCerrarSesion = () => {
  localStorage.clear(); 
  router.push('/');     
};

const selectedModulo = ref(route.query.modulo || 'PRODUCCION TOBACCO'); 
const dataLineas = ref([]); 

// Función de permisos corregida
const tienePermiso = (permisoBuscado) => {
  if (!userRol.value) return false;
  // Si es Administrador o TODOS, tiene acceso total
  if (userRol.value === 'Administrador' || userRol.value === 'PRODUCCION TOBACCO') return true;
  // Si no, buscamos si el string del rol contiene el permiso (ej. "MODULO A")
  return userRol.value.includes(permisoBuscado);
};

const getTodayDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

const startDate = ref(getTodayDate()); 
const endDate = ref(getTodayDate()); 

const metricsConfig = [
  { label: 'INVENTARIO INICIAL', key: 'Inventario_Inicial' },
  { label: 'LB RECIBIDAS', key: 'LB_Recibidas' },
  { label: 'CASTAÑO 17', key: 'Castaño_17' },
  { label: 'CASTAÑO 15', key: 'Castaño_15' },
  { label: 'CLARO 16', key: 'Claro_16' },
  { label: 'VERDE', key: 'Verde' },
  { label: 'CAPOTE', key: 'Capote' },
  { label: 'PARA CORTAR', key: 'ParaCortar' },
  { label: 'ESTRECHO', key: 'Estrecho' },
  { label: 'TRIPA', key: 'Tripa' },
  { label: 'OSCURO', key: 'Oscuro' },
  { label: 'TOTAL CLASIFICADO', key: 'Total_Clasificado', isTotal: true }
];

onMounted(async () => {
  // Volvemos a leer por si acaso hubo cambios en la sesión
  userRol.value = localStorage.getItem('rol') || '';
  
  try {
    const baseUrl = `http://${window.location.hostname}:3000/api`;
    const token = localStorage.getItem('token');
    const response = await axios.get(`${baseUrl}/reporte-lineas`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    dataLineas.value = response.data;
  } catch (error) {
    console.error('Error cargando los datos:', error);
  }
});

// CORRECCIÓN: Lógica de módulos disponibles para el Administrador
const modulosDisponibles = computed(() => {
  if (!dataLineas.value.length) return [];
  
  // Extraemos todos los nombres de módulos que existen en la data
  const modsRaw = new Set(dataLineas.value.map(item => item.ModuloTexto).filter(Boolean));
  const todosLosModulos = Array.from(modsRaw).sort();

  // Si es Admin, ve todos los que encuentre en la base de datos
  if (userRol.value === 'Administrador' || userRol.value === 'PRODUCCION TOBACCO') {
    return todosLosModulos;
  }
  
  // Si no es admin, filtramos por sus permisos específicos
  return todosLosModulos.filter(m => tienePermiso(m));
});

const isDateInRange = (dateStr) => {
  if (!dateStr) return false;
  const rowDate = dateStr.split('T')[0];
  return rowDate >= startDate.value && rowDate <= endDate.value;
};

const formatNumber = (value) => {
  if (value === null || value === undefined || value === 0) return '';
  return Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const getCellValue = (lineaNombre, metricaKey) => {
  let registros = dataLineas.value.filter(item => isDateInRange(item.Fecha));
  
  if (selectedModulo.value !== 'PRODUCCION TOBACCO') {
    registros = registros.filter(item => item.ModuloTexto === selectedModulo.value);
  }
  
  if (lineaNombre !== 'TOTAL MODULO') {
    const numeroLinea = lineaNombre.replace('LINEA ', '').trim();
    registros = registros.filter(item => String(item.Linea).trim() === numeroLinea);
  }
  
  if (registros.length === 0) return '';
  
  // Lógica especial para Inventario Inicial (toma el del primer día del rango)
  if (metricaKey === 'Inventario_Inicial') {
    const earliestDate = registros.reduce((minDate, p) => {
        const pDate = p.Fecha.split('T')[0];
        return pDate < minDate ? pDate : minDate;
    }, registros[0].Fecha.split('T')[0]);
    
    const totalInicial = registros
      .filter(r => r.Fecha.split('T')[0] === earliestDate)
      .reduce((acc, item) => acc + Number(item[metricaKey] || 0), 0);
    return formatNumber(totalInicial);
  } 
  
  const sum = registros.reduce((acc, item) => acc + Number(item[metricaKey] || 0), 0);
  return formatNumber(sum);
};

const resumenCalidad = computed(() => {
  const parseNum = (val) => {
    if (!val) return 0;
    // Quitamos comas para poder sumar matemáticamente
    return Number(String(val).replace(/,/g, '')) || 0;
  };

  const c17 = parseNum(getCellValue('TOTAL MODULO', 'Castaño_17'));
  const c15 = parseNum(getCellValue('TOTAL MODULO', 'Castaño_15'));
  const claro = parseNum(getCellValue('TOTAL MODULO', 'Claro_16'));
  const oscuro = parseNum(getCellValue('TOTAL MODULO', 'Oscuro'));
  const total = parseNum(getCellValue('TOTAL MODULO', 'Total_Clasificado'));

  const sumaBueno = c17 + c15 + claro + oscuro;
  const sumaOtros = total > 0 ? (total - sumaBueno) : 0;

  let percBueno = 0;
  if (total > 0) percBueno = Math.round((sumaBueno / total) * 100);

  return {
    bueno: sumaBueno,
    otros: sumaOtros,
    porcentajeBueno: percBueno,
    porcentajeOtros: total > 0 ? (100 - percBueno) : 0
  };
});
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: scale(0.95); }
.overflow-x-auto::-webkit-scrollbar { height: 8px; }
.overflow-x-auto::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 4px; }
.overflow-x-auto::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
</style>