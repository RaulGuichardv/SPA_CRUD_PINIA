import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Productos from '../views/Productos.vue'
import CrearProducto from '../views/CrearProducto.vue'
import EditarProducto from '../views/EditarProducto.vue'
import Carrito from '../views/Carrito.vue'
import Resumen from '../views/Resumen.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/productos', name: 'productos', component: Productos },
  { path: '/productos/crear', name: 'crear', component: CrearProducto },
  { path: '/productos/:id', name: 'editar', component: EditarProducto, props: true },
  { path: '/carrito', name: 'carrito', component: Carrito },
  { path: '/resumen', name: 'resumen', component: Resumen }
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
