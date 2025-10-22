<script setup>
import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore } from '../stores/useCarritoStore'
import { useRouter } from 'vue-router'

const productosStore = useProductoStore()
const carrito = useCarritoStore()
const router = useRouter()

const editar = (id) => router.push(`/productos/${id}`)
const eliminar = (id) => productosStore.eliminarProducto(id)
const agregar = (p) => carrito.agregarAlCarrito(p)
</script>

<template>
  <section>
    <h2>Productos</h2>
    <p v-if="productosStore.productos.length === 0">No hay productos.</p>
    <table v-else class="table">
      <thead>
        <tr>
          <th>ID</th><th>Nombre</th><th>Precio</th><th>Stock</th><th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in productosStore.productos" :key="p.id">
          <td>{{ p.id }}</td>
          <td>{{ p.nombre }}</td>
          <td>${{ p.precio }}</td>
          <td>{{ p.stock }}</td>
          <td class="actions">
            <button @click="editar(p.id)">Editar</button>
            <button class="danger" @click="eliminar(p.id)">Eliminar</button>
            <button class="primary" @click="agregar(p)">Agregar al carrito</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
