import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: '/AK2S-Batiments/',
  plugins: [vue()],
  build: {
    rollupOptions: {
      input: {
        main:     `${__dirname}index.html`,
        services: `${__dirname}services.html`,
        contact:  `${__dirname}contact.html`,
      }
    }
  }
})
