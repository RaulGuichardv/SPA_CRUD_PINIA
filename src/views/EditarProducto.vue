<script setup>
import { reactive, onMounted } from 'vue'
import { useProductoStore } from '../stores/useProductoStore'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const productosStore = useProductoStore()

const form = reactive({
  nombre: '',
  precio: 0,
  stock: 0,
  descripcion: ''
})

onMounted(() => {
  const p = productosStore.obtenerProductoPorId(robtenerProductoPorIdoute.params.id)
  if (!p) return router.push('/productos')
  Object.assign(form, { nombre: p.nombre, precio: p.precio, stock: p.stock, descripcion: p.descripcion })
})

const actualizar = () => {
  if (!form.nombre || form.precio <= 0 || form.stock < 0) return
  productosStore.actualizarProducto(route.params.id, { ...form })
  router.push('/productos')
}
</script>

<template>
  <section>
    <h2>Editar producto</h2>
    <div class="form">
      <label>Nombre <input v-model="form.nombre" /></label>
      <label>Precio <input type="number" v-model.number="form.precio" min="1" /></label>
      <label>Stock <input type="number" v-model.number="form.stock" min="0" /></label>
      <label>Descripción <textarea v-model="form.descripcion" rows="3" /></label>
      <div class="form-actions">
        <button class="primary" @click="actualizar">Actualizar</button>
        <router-link to="/productos">Cancelar</router-link>
      </div>
    </div>
  </section>
</template>
