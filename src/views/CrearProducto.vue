<script setup>
import { reactive } from 'vue'
import { useProductoStore } from '../stores/useProductoStore'
import { useRouter } from 'vue-router'

const router = useRouter()
const productosStore = useProductoStore()

const form = reactive({
  nombre: '',
  precio: 0,
  stock: 0,
  descripcion: ''
})

const crear = () => {
  if (!form.nombre || form.precio <= 0 || form.stock < 0) return
  productosStore.crearProducto({ ...form })
  router.push('/productos')
}
</script>

<template>
  <section>
    <h2>Crear producto</h2>
    <div class="form">
      <label>Nombre <input v-model="form.nombre" placeholder="Nombre" /></label>
      <label>Precio <input type="number" v-model.number="form.precio" min="1" /></label>
      <label>Stock <input type="number" v-model.number="form.stock" min="0" /></label>
      <label>Descripción <textarea v-model="form.descripcion" rows="3" /></label>

      <div class="form-actions">
        <button class="primary" @click="crear">Guardar</button>
        <router-link to="/productos">Cancelar</router-link>
      </div>
    </div>
  </section>
</template>
