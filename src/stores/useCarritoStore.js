import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', {
  state: () => ({
    carrito: [] // [{ id, nombre, precio, cantidad }]
  }),
  actions: {
    agregarAlCarrito(producto) {
      const item = this.carrito.find(i => i.id === producto.id)
      if (item) item.cantidad++
      else this.carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 })
    },
    eliminarDelCarrito(id) {
      const i = this.carrito.findIndex(p => p.id === Number(id))
      if (i !== -1) this.carrito.splice(i, 1)
    },
    vaciarCarrito() {
      this.carrito = []
    }
  },
  getters: {
    totalArticulos: (state) => state.carrito.reduce((acc, i) => acc + i.cantidad, 0),
    totalPrecio: (state) => state.carrito.reduce((acc, i) => acc + i.cantidad * i.precio, 0)
  }
})
