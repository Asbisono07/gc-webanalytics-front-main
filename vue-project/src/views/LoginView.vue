<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 p-4">
    
    <div class="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-gray-200">
      
      <div class="text-center mb-8">
        <img src="@/assets/img/logo-gcg.jpeg" alt="Logos Empresas" class="h-32 mx-auto mb-4 object-contain" />
        <p class="text-sm text-gray-500 mt-1 font-bold uppercase tracking-widest">Acceso al sistema</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        
        <div>
          <label for="usuarioId" class="block text-sm font-bold text-gray-700 mb-1">ID de Usuario</label>
          <input 
            id="usuarioId" 
            type="text" 
            v-model="usuarioId" 
            required 
            placeholder="Ej. 0000."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-gray-800 outline-none transition-all font-semibold"
          />
        </div>

        <div>
          <label for="password" class="block text-sm font-bold text-gray-700 mb-1">Clave</label>
          <input 
            id="password" 
            type="password" 
            v-model="password" 
            required 
            placeholder="••••••••"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-gray-800 outline-none transition-all"
          />
        </div>

        <div v-if="mensajeError" class="p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-bold rounded">
          {{ mensajeError }}
        </div>

        <button 
          type="submit" 
          :disabled="cargando"
          class="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center disabled:opacity-70 shadow-md"
        >
          <span v-if="cargando">Verificando...</span>
          <span v-else>Iniciar Sesión</span>
        </button>

      </form>
      
      <div class="mt-8 text-center text-xs text-gray-400 font-bold uppercase">
        &copy; 2026 Empresas Asociadas GTG<br>
        Departamento de TI
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const usuarioId = ref('');
const password = ref('');
const mensajeError = ref('');
const cargando = ref(false);

const router = useRouter();

const handleLogin = async () => {
  mensajeError.value = '';
  cargando.value = true;

  try {
    const apiUrl = `http://${window.location.hostname}:3000/api/login`;
    
    const respuesta = await axios.post(apiUrl, {
      usuario: usuarioId.value, 
      password: password.value
    });

    // Guardado de datos para el Router y el Header
    localStorage.setItem('token', respuesta.data.token);
    localStorage.setItem('rol', respuesta.data.rol); // Nombre exacto que busca el router
    localStorage.setItem('usuario_nombre', respuesta.data.nombre);

    // Redirección exitosa
    router.push('/menu');

  } catch (error) {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // Mensaje desde el Backend
      mensajeError.value = error.response.data.mensaje || 'Credenciales incorrectas';
    } else {
      // Error de conexión o servidor caído
      mensajeError.value = 'Error al conectar con el servidor. Intente más tarde.';
      console.error('Detalle del error:', error);
    }
  } finally {
    cargando.value = false;
  }
};
</script>