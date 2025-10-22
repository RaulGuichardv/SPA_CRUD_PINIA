<script setup>
import { useCarritoStore } from '../stores/useCarritoStore'
import { useRouter } from 'vue-router'
const carrito = useCarritoStore()
const router = useRouter()
</script>

<template>
  <section>
    <h2>Carrito</h2>
    <p v-if="carrito.carrito.length === 0">Tu carrito está vacío.</p>

    <table v-else class="table">
      <thead>
        <tr>
          <th>Producto</th><th>Cantidad</th><th>Precio</th><th>Subtotal</th><th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in carrito.carrito" :key="item.id">
          <td>{{ item.nombre }}</td>
          <td>{{ item.cantidad }}</td>
          <td>${{ item.precio }}</td>
          <td>${{ item.precio * item.cantidad }}</td>
          <td><button class="danger" @click="carrito.eliminarDelCarrito(item.id)">Eliminar</button></td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="5" class="right">
            <strong>Total artículos:</strong> {{ carrito.totalArticulos }} —
            <strong>Total:</strong> ${{ carrito.totalPrecio }}
          </td>
        </tr>
      </tfoot>
    </table>

    <div class="form-actions" v-if="carrito.carrito.length">
      <button @click="carrito.vaciarCarrito()">Vaciar carrito</button>
      <button class="primary" @click="router.push('/resumen')">Ir a resumen</button>
    </div>
  </section>
</template>
