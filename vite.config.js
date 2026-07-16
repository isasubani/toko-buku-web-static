import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    allowedHosts: [
      'toko-buku.isasubani.my.id',
      '.isasubani.my.id',
    ],
  },
})
