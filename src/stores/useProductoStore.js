import { defineStore } from 'pinia'

export const useProductoStore = defineStore('productos', {
  state: () => ({
    productos: [
      { id: 1, nombre: 'Tenis Runner', precio: 899, stock: 20, descripcion: 'Tenis ligeros para correr.' },
      { id: 2, nombre: 'Sudadera Classic', precio: 649, stock: 15, descripcion: 'Sudadera algodón unisex.' },
      { id: 3, nombre: 'Gorra Urbana', precio: 249, stock: 40, descripcion: 'Gorra ajustable estilo urbano.' },
      { id: 4, nombre: 'Mochila Pro', precio: 1099, stock: 10, descripcion: 'Mochila resistente para laptop.' },
      { id: 5, nombre: 'Playera DryFit', precio: 299, stock: 30, descripcion: 'Tela transpirable para deporte.' }
    ],
    nextId: 6
  }),
  actions: {
    crearProducto(producto) {
      const nuevo = { id: this.nextId++, ...producto }
      this.productos.push(nuevo)
      return nuevo
    },
    actualizarProducto(id, producto) {
      const idx = this.productos.findIndex(p => p.id === Number(id))
      if (idx === -1) return false
      this.productos[idx] = { id: Number(id), ...producto }
      return true
    },
    eliminarProducto(id) {
      const i = this.productos.findIndex(p => p.id === Number(id))
      if (i !== -1) this.productos.splice(i, 1)
    }
  },
  getters: {
    obtenerProductoPorId: (state) => (id) => state.productos.find(p => p.id === Number(id))
  }
})
