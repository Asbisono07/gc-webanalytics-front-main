import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import MenuView from '../views/MenuView.vue'
import DashboardView from '../views/DashboardView.vue'
import Usuarios from '../views/Usuarios.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { 
      path: '/', 
      name: 'login', 
      component: LoginView 
    },
    { 
      path: '/menu', 
      name: 'menu', 
      component: MenuView,
      meta: { requiresAuth: true }
    }, 
    { 
      path: '/dashboard', 
      name: 'dashboard', 
      component: DashboardView,
      meta: { 
        requiresAuth: true, 
        
        role: ['Administrador', 'PRODUCCION TOBACCO', 'MODULO A', 'MODULO B', 'MODULO C', 'MODULO D'] 
      } 
    },
    { 
      path: '/usuarios', 
      name: 'Usuarios', 
      component: Usuarios,
      meta: { requiresAuth: true, role: ['Administrador'] } 
    },
    {
      path: '/produccion-cortes',
      name: 'ProduccionCortes',
      component: () => import('../views/ProduccionCortes.vue'),
      meta: { 
        requiresAuth: true, 
        role: ['Administrador', 'Produccion_Cortes_PL'] 
      }
    },

     {
      path: '/clasificacion-cuarto-secado',
      name: 'ClasificacionCuartoSecado',
      component: () => import('../views/ClasificacionCuartoSecado.vue'),
      meta: { 
        requiresAuth: true, 
        role: ['Administrador', 'Produccion_Cuarto_Secado_PL'] 
      }
    },

{
  path: '/produccion-cortes-bo',
  name: 'ProduccionCortesBo',
  component: () => import('../views/ProduccionCortesBn.vue'),
  meta: { 
    requiresAuth: true, 
    role: ['Administrador', 'Produccion_Cortes_BO'] 
  }
},
{
  path: '/produccion-cortes-bach',
  name: 'ProducciónCortesBach',
  component: () => import('../views/ProducciónCortesBach.vue'),
  meta: { 
    requiresAuth: true, 
    role: ['Administrador', 'PRODUCCION_CORTES_BACH'] 
  }
},


{
      path: '/produccion-cortes-ep',
      name: 'ProduccionCortesEp',
      component: () => import('../views/ProduccionCortesEP.vue'),
      meta: { 
        requiresAuth: true, 
        // Permitimos Admin, el rol específico y los generales
        role: ['Administrador', 'Produccion_Cortes_EP', 'PRODUCCION TOBACCO'] 
      }
    },


    {
  path: '/produccion-sobres-esp',
  name: 'ProduccionSobresEsp',
  component: () => import('../views/ProduccionSobresView.vue'),
  meta: { 
    requiresAuth: true, 
    // Permitimos Admin y el nuevo rol que definas para empaque
    role: ['Administrador', 'PRODUCCION TOBACCO', 'PRODUCCION_SOBRES_EP'] 
  }
}

  ]
})

// --- GUARDIA DE SEGURIDAD MEJORADA ---
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  const userRol = localStorage.getItem('rol') || ''; 
  const isAuthenticated = !!token;

  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: 'login' });
  }

  if (to.meta.role) {
    // Si es Administrador, pasa siempre
    if (userRol === 'Administrador') {
      return next();
    }

    // Verifica si el rol del usuario está contenido en la lista de permitidos
    const tieneAcceso = to.meta.role.some(r => userRol.includes(r));

    if (!tieneAcceso) {
      console.warn(`🚫 Acceso denegado para: ${userRol}`);
      return next({ name: 'menu' });
    }
  }

  next();
});

export default router