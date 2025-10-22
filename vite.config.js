import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// ⚠️ Cambia 'nombre-del-repo' por el nombre de tu repositorio en GitHub
export default defineConfig({
  base: '/SPA_CRUD_PINIA/',
  plugins: [vue()],
})
