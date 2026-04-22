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

    <div class="w-full max-w-5xl flex justify-between items-center mb-4 z-10 relative mt-4">
      <button @click="router.push('/menu')" class="flex items-center text-gray-600 hover:text-gray-900 font-bold bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Volver al Menú
      </button>

      <div class="flex items-center space-x-3 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
        <img :src="`https://ui-avatars.com/api/?name=${userName}&background=111827&color=fff&rounded=true&bold=true`" class="w-10 h-10 shadow-sm" />
        <div class="text-left hidden sm:block">
          <p class="text-sm font-extrabold text-gray-900 leading-tight uppercase">{{ userName }}</p>
          <p class="text-xs text-gray-500 font-bold leading-tight">{{ userRol }}</p>
        </div>
        <button @click="mostrarModalLogout = true" class="ml-2 text-gray-500 hover:text-gray-900 hover:bg-gray-200 p-2 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>
    </div>

    <div class="w-full max-w-5xl bg-white rounded-lg shadow-sm border border-gray-300 p-8 mb-8 text-center">
      <img src="@/assets/img/logo-gcg.jpeg" alt="Logo GTG" class="h-24 mx-auto mb-4 object-contain" />
      <h1 class="text-3xl font-extrabold text-gray-900 tracking-wider">GESTIÓN DE ACCESOS</h1>
      <h2 class="text-lg font-bold text-gray-500 mt-2 uppercase">Administración de permisos múltiples</h2>
    </div>

    <div class="w-full max-w-5xl bg-white p-8 rounded-xl shadow-md border-t-8 border-gray-800 mb-8">
      <div class="flex items-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-800 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
        <h3 class="text-xl font-extrabold text-gray-800">Dar acceso a un nuevo usuario</h3>
      </div>

      <form @submit.prevent="agregarUsuario" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="relative flex flex-col">
            <label class="text-sm font-bold text-gray-700 mb-2">Buscar Empleado (Fábrica):</label>
            <div class="relative">
              <input 
                type="text" 
                v-model="searchQuery" 
                @focus="mostrarDropdown = true"
                @blur="ocultarDropdown"
                placeholder="Escribe nombre o ID..." 
                class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 outline-none font-semibold"
              />
            </div>
            <ul v-if="mostrarDropdown && empleadosFiltrados.length > 0" class="absolute z-20 w-full bg-white border shadow-2xl max-h-48 overflow-y-auto rounded-lg mt-14">
              <li v-for="emp in empleadosFiltrados" :key="emp.ID" @mousedown.prevent="seleccionarEmpleado(emp)" class="p-3 hover:bg-gray-100 cursor-pointer font-medium text-sm text-gray-700">
                <span class="font-extrabold">{{ emp.ID }}</span> - {{ emp.NOMBRE }}
              </li>
            </ul>
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-bold text-gray-700 mb-2">Seleccionar Módulos/Permisos:</label>
            <div class="grid grid-cols-2 gap-2 bg-gray-50 p-3 rounded-lg border border-gray-300">
              <label v-for="rol in listaRoles" :key="rol" class="flex items-center space-x-2 cursor-pointer p-1 hover:bg-gray-200 rounded">
                <input type="checkbox" :value="rol" v-model="rolesSeleccionadosNuevos" class="w-4 h-4 text-gray-900 rounded focus:ring-gray-800">
                <span class="text-xs font-bold text-gray-700 uppercase">{{ rol }}</span>
              </label>
            </div>
          </div>
        </div>

        <button type="submit" class="w-full md:w-max bg-gray-900 hover:bg-black text-white font-bold py-3 px-12 rounded-lg transition-all shadow-md flex items-center justify-center">
          Conceder Acceso Seleccionado
        </button>
      </form>
    </div>

    <div class="w-full max-w-5xl bg-white p-8 rounded-xl shadow-md border border-gray-200 overflow-hidden">
      <div class="flex items-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-800 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        <h3 class="text-xl font-extrabold text-gray-800">Usuarios con acceso</h3>
      </div>
      
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50 text-gray-500 text-xs font-bold uppercase">
            <tr>
              <th class="px-6 py-3 text-left">ID</th>
              <th class="px-6 py-3 text-left">Nombre</th>
              <th class="px-6 py-3 text-left font-bold text-gray-800">Permisos Asignados</th>
              <th class="px-6 py-3 text-center">Acción</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="user in usuariosActivos" :key="user.IdUsuario" class="hover:bg-gray-50 transition-colors">
              <td class="px-6 py-4 text-sm font-extrabold text-gray-900">{{ user.IdUsuario }}</td>
              <td class="px-6 py-4 text-sm text-gray-700 font-semibold uppercase">{{ user.Nombre }}</td>
              
              <td class="px-6 py-4">
                <div v-if="editandoId !== user.IdUsuario" class="flex flex-wrap gap-1">
                  <span v-for="r in user.Rol.split(',')" :key="r" class="bg-gray-800 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                    {{ r.trim() }}
                  </span>
                </div>
                <div v-else class="grid grid-cols-2 gap-1 bg-blue-50 p-2 rounded border border-blue-200">
                  <label v-for="rol in listaRoles" :key="rol" class="flex items-center space-x-1">
                    <input type="checkbox" :value="rol" v-model="rolesEditados" class="w-3 h-3 text-blue-600 rounded">
                    <span class="text-[10px] font-bold text-blue-900 uppercase">{{ rol }}</span>
                  </label>
                </div>
              </td>
              
              <td class="px-6 py-4 text-sm font-medium flex justify-center space-x-2">
                <button v-if="editandoId !== user.IdUsuario" @click="activarEdicion(user)" class="text-blue-600 hover:text-blue-900 bg-blue-50 px-3 py-1 rounded-md font-bold text-xs uppercase transition-colors">Editar</button>
                <button v-else @click="guardarEdicion(user.IdUsuario)" class="text-green-700 hover:text-green-900 bg-green-100 px-3 py-1 rounded-md font-extrabold text-xs uppercase transition-colors">Guardar</button>
                
                <button v-if="editandoId !== user.IdUsuario" @click="revocarAcceso(user.IdUsuario)" class="text-red-600 hover:text-red-900 bg-red-50 px-3 py-1 rounded-md font-bold text-xs uppercase transition-colors">Revocar</button>
                <button v-else @click="editandoId = null" class="text-gray-600 bg-gray-100 px-3 py-1 rounded-md font-bold text-xs uppercase">Cancelar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
// Mantenemos tus claves de localStorage tal cual las tienes en este archivo
const userRol = ref(localStorage.getItem('usuario_rol') || '');
const userName = ref(localStorage.getItem('usuario_nombre') || 'Usuario');
const mostrarModalLogout = ref(false);

const confirmarCerrarSesion = () => {
  localStorage.clear();
  router.push('/');
};

// ============================================================
// CONFIGURACIÓN DE ROLES (Agregado Produccion_Cortes_PL)
// ============================================================
const listaRoles = [
  'Administrador', 
  'PRODUCCION TOBACCO', 
  'MODULO A', 
  'MODULO B', 
  'MODULO C', 
  'Produccion_Cortes_PL', 
  'Produccion_Cortes_BO', 
  'Produccion_Cortes_EP'
];

const rolesSeleccionadosNuevos = ref([]);
const rolesEditados = ref([]);

// Variables de Datos
const usuariosActivos = ref([]);
const empleadosDisponibles = ref([]);
const nuevoUsuario = ref({ idUsuario: '' });
const searchQuery = ref('');
const mostrarDropdown = ref(false);
const editandoId = ref(null);

const empleadosFiltrados = computed(() => {
  if (!searchQuery.value) return empleadosDisponibles.value;
  return empleadosDisponibles.value.filter(emp => 
    emp.NOMBRE.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
    String(emp.ID).includes(searchQuery.value)
  );
});

const seleccionarEmpleado = (emp) => {
  nuevoUsuario.value.idUsuario = emp.ID;
  searchQuery.value = `${emp.ID} - ${emp.NOMBRE}`;
  mostrarDropdown.value = false;
};

const ocultarDropdown = () => { setTimeout(() => { mostrarDropdown.value = false; }, 200); };

const activarEdicion = (user) => {
  editandoId.value = user.IdUsuario;
  rolesEditados.value = user.Rol.split(',').map(r => r.trim());
};

// API
const baseUrl = `http://${window.location.hostname}:3000/api`;
const getAuthHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

const cargarUsuarios = async () => {
  try {
    const res = await fetch(`${baseUrl}/usuarios`, { headers: getAuthHeaders() });
    if (res.ok) usuariosActivos.value = await res.json();
    else if (res.status === 401) confirmarCerrarSesion();
  } catch (e) { console.error(e); }
};

const cargarDisponibles = async () => {
  try {
    const res = await fetch(`${baseUrl}/usuarios-disponibles`, { headers: getAuthHeaders() });
    if (res.ok) empleadosDisponibles.value = await res.json();
  } catch (e) { console.error(e); }
};

const agregarUsuario = async () => {
  if (!nuevoUsuario.value.idUsuario) return alert('Selecciona un empleado.');
  if (rolesSeleccionadosNuevos.value.length === 0) return alert('Selecciona al menos un permiso.');
  
  try {
    const res = await fetch(`${baseUrl}/usuarios`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ 
        idUsuario: nuevoUsuario.value.idUsuario, 
        rol: rolesSeleccionadosNuevos.value.join(', ') 
      })
    });
    if (res.ok) {
      alert('¡Acceso concedido!');
      rolesSeleccionadosNuevos.value = [];
      searchQuery.value = '';
      await cargarUsuarios(); await cargarDisponibles();
    }
  } catch (e) { console.error(e); }
};

const guardarEdicion = async (idUsuario) => {
  if (rolesEditados.value.length === 0) return alert('El usuario debe tener al menos un permiso.');
  try {
    const res = await fetch(`${baseUrl}/usuarios/${idUsuario}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ rol: rolesEditados.value.join(', ') })
    });
    if (res.ok) {
      editandoId.value = null;
      await cargarUsuarios();
    }
  } catch (e) { console.error(e); }
};

const revocarAcceso = async (idUsuario) => {
  if (confirm(`¿Revocar acceso al ID ${idUsuario}?`)) {
    try {
      const res = await fetch(`${baseUrl}/usuarios/${idUsuario}`, { method: 'DELETE', headers: getAuthHeaders() });
      if (res.ok) { await cargarUsuarios(); await cargarDisponibles(); }
    } catch (e) { console.error(e); }
  }
};

onMounted(() => { cargarUsuarios(); cargarDisponibles(); });
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: scale(0.95); }
.overflow-x-auto::-webkit-scrollbar { height: 8px; }
.overflow-x-auto::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 4px; }
.overflow-x-auto::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
</style>