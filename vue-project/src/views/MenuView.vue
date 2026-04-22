<template>
  <div class="p-6 bg-gray-50 min-h-screen relative flex flex-col items-center font-sans">
    
    <transition name="fade">
      <div v-if="mostrarModalLogout" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
        <div class="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full mx-4 transform transition-all">
          <div class="text-center">
            <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-200 mb-4 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </div>
            <h3 class="text-xl font-extrabold text-gray-900 mb-2">Cerrar Sesión</h3>
            <p class="text-sm text-gray-500 font-bold mb-6">¿Estás seguro de que deseas salir del sistema?</p>
          </div>
          <div class="flex space-x-3">
            <button @click="mostrarModalLogout = false" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg transition-colors">Cancelar</button>
            <button @click="confirmarCerrarSesion" class="flex-1 bg-gray-900 hover:bg-black text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-md">Salir</button>
          </div>
        </div>
      </div>
    </transition>

    <div class="w-full max-w-5xl bg-white rounded-lg shadow-sm border border-gray-300 p-8 mb-8 text-center relative mt-4">
      <div class="absolute top-6 right-6 flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-full border border-gray-200 shadow-sm">
        <img :src="`https://ui-avatars.com/api/?name=${userName}&background=111827&color=fff&rounded=true&bold=true`" class="w-10 h-10 shadow-sm" />
        <div class="text-left hidden sm:block">
          <p class="text-sm font-extrabold text-gray-900 leading-tight uppercase">{{ userName }}</p>
          <p class="text-xs text-gray-500 font-bold leading-tight">{{ userRol }}</p>
        </div>
        <button @click="mostrarModalLogout = true" class="ml-2 text-gray-500 hover:text-gray-900 hover:bg-gray-200 p-2 rounded-full transition-colors" title="Cerrar Sesión">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>

      <img src="@/assets/img/logo-gcg.jpeg" alt="Logo GTG" class="h-28 mx-auto mb-4 object-contain" />
      <h1 class="text-3xl font-extrabold text-gray-900 tracking-wider uppercase">Módulos Disponibles</h1>
    </div>

    <div class="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <div v-if="tienePermiso('Administrador') || tienePermiso('PRODUCCION TOBACCO')" 
     @click="irAlDashboard('PRODUCCION TOBACCO')" 
     class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-800 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px]">
  <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">GT-Producción TOBACCO</h3>
  <p class="text-gray-500 mt-2 font-bold">Analítica de producción detallada</p>
</div>

      <div  v-if="userRol !== 'Administrador' && userRol !== 'PRODUCCION TOBACCO' && tienePermiso('MODULO A')" class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-600 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px]">
        <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Módulo A</h3>
        <p class="text-gray-500 mt-2 font-bold">Reportes y métricas del Módulo A</p>
      </div>

      <div v-if="userRol !== 'Administrador' && tienePermiso('MODULO B')" @click="irAlDashboard('MODULO B')" class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-600 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px]">
        <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Módulo B</h3>
        <p class="text-gray-500 mt-2 font-bold">Reportes y métricas del Módulo B</p>
      </div>

      <div v-if="userRol !== 'Administrador' && tienePermiso('MODULO C')" @click="irAlDashboard('MODULO C')" class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-600 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px]">
        <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Módulo C</h3>
        <p class="text-gray-500 mt-2 font-bold">Reportes y métricas del Módulo C</p>
      </div>

      <div v-if="userRol !== 'Administrador' && tienePermiso('MODULO D')" @click="irAlDashboard('MODULO D')" class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-600 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px]">
        <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Módulo D</h3>
        <p class="text-gray-500 mt-2 font-bold">Reportes y métricas del Módulo D</p>
      </div>

      <div v-if="tienePermiso('Administrador') || tienePermiso('Produccion_Cortes_PL')" 
           @click="router.push('/produccion-cortes')" 
           class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-600 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px] md:col-span-2">
        <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Producción Cortes PL</h3>
        <p class="text-gray-500 mt-2 font-bold">Control de cortes y unidades producidas</p>
      </div>

      <div v-if="tienePermiso('Administrador') || tienePermiso('Produccion_Cuarto_Secado_PL')" 
           @click="router.push('/clasificacion-cuarto-secado')" 
           class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-600 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px] md:col-span-2">
        <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Clasificación Cuarto Secado</h3>
        <p class="text-gray-500 mt-2 font-bold">Clasificación de grado</p>
      </div>

      <div v-if="tienePermiso('Administrador') || tienePermiso('Produccion_Cortes_BO')" 
           @click="router.push('/produccion-cortes-bo')" 
           class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-600 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px] md:col-span-2">
        <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Producción Cortes BN</h3>
        <p class="text-gray-500 mt-2 font-bold">Control de cortes y unidades producidas (Bonao)</p>
      </div>

      <div v-if="tienePermiso('Administrador') || tienePermiso('Produccion_Cortes_EP')" 
     @click="router.push('/produccion-cortes-ep')" 
     class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-600 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px] md:col-span-2">
  <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Producción Cortes ESP</h3>
  <p class="text-gray-500 mt-2 font-bold">Control de cortes y unidades producidas (Esperanza)</p>
</div>

      

     

      <div v-if="tienePermiso('Administrador') || tienePermiso('PRODUCCION TOBACCO') || tienePermiso('PRODUCCION_SOBRES_EP')" 
     @click="router.push('/produccion-sobres-esp')" 
     class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-800 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px] md:col-span-2">
  <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Producción Sobres ESP</h3>
  <p class="text-gray-500 mt-2 font-bold">Control de empaque y productividad por empleado</p>
</div>

<div v-if="tienePermiso('Administrador') || tienePermiso('PRODUCCION TOBACCO') || tienePermiso('PRODUCCION_SOBRES_EP')" 
     @click="router.push('/produccion-cortes-bach')" 
     class="cursor-pointer bg-white p-8 rounded-xl shadow-md hover:shadow-xl border-t-8 border-gray-800 hover:bg-gray-50 transform hover:-translate-y-1 transition-all group flex flex-col justify-center items-center text-center h-full min-h-[160px] md:col-span-2">
  <h3 class="text-2xl font-extrabold text-gray-800 group-hover:text-black transition-colors uppercase">Producción Cortes por Bach</h3>
  <p class="text-gray-500 mt-2 font-bold">Reporte de cortes por Bach</p>
</div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const userRol = ref('');
const userName = ref('');
const mostrarModalLogout = ref(false);

onMounted(() => {
  // Cargamos los datos de sesión corregidos
  userRol.value = localStorage.getItem('rol') || '';
  userName.value = localStorage.getItem('usuario_nombre') || 'Usuario';
});

const confirmarCerrarSesion = () => {
  localStorage.clear();
  router.push('/');
};

const tienePermiso = (permisoBuscado) => {
  if (!userRol.value) return false;
  // El Administrador ve todo
  if (userRol.value === 'Administrador') return true;
  return userRol.value.includes(permisoBuscado);
};

const irAlDashboard = (moduloElegido) => {
  router.push({ path: '/dashboard', query: { modulo: moduloElegido } });
};
</script>