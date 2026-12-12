import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        camisetas: fileURLToPath(new URL('./catalogo/camisetas-firmadas.html', import.meta.url)),
        discos: fileURLToPath(new URL('./catalogo/discos-autografiados.html', import.meta.url)),
        autenticacion: fileURLToPath(new URL('./blog/como-autenticar-firmas.html', import.meta.url)),
        contacto: fileURLToPath(new URL('./contacto.html', import.meta.url)),
        avisoLegal: fileURLToPath(new URL('./legal/aviso-legal.html', import.meta.url)),
        privacidad: fileURLToPath(new URL('./legal/politica-privacidad.html', import.meta.url)),
        cookies: fileURLToPath(new URL('./legal/politica-cookies.html', import.meta.url)),
      },
    },
  },
})