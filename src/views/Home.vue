<template>
  <section>
    <h2>Bienvenido a la SPA de Productos</h2>
    <p>CRUD con Vue 3 + Pinia + Router y carrito de compras.</p>

    <div class="card">
      <h3>Equipo</h3>
      <ul>
        <li>Raul Guichard Vazquez</li>
        <li>Emmanuel Alexander santana lopez</li>
        <li>Joshua isaias López Álvarez</li>
      </ul>
    </div>

    <div class="card">
      <h3>Rutas</h3>
      <ul>
        <li><code>/productos</code> — Lista y acciones (READ/DELETE)</li>
        <li><code>/productos/crear</code> — Crear nuevo (CREATE)</li>
        <li><code>/productos/:id</code> — Editar existente (UPDATE)</li>
        <li><code>/carrito</code> — Ver carrito</li>
        <li><code>/resumen</code> — Resumen del pedido</li>
      </ul>
    </div>
  </section>
</template>
