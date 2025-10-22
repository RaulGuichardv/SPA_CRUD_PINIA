<script setup>
import { useCarritoStore } from '../stores/useCarritoStore'
const carrito = useCarritoStore()
</script>

<template>
  <section>
    <h2>Resumen del pedido</h2>
    <div v-if="carrito.carrito.length === 0" class="card">
      Aún no hay artículos. Agrega productos al carrito.
    </div>

    <div v-else class="card">
      <ul>
        <li v-for="i in carrito.carrito" :key="i.id">
          {{ i.nombre }} — x{{ i.cantidad }} — ${{ i.precio * i.cantidad }}
        </li>
      </ul>
      <p class="right"><strong>Total a pagar: ${{ carrito.totalPrecio }}</strong></p>
    </div>
  </section>
</template>
