import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(), // garante que o Vite resolva paths do tsconfig
  ],
  server: {
    port: 3000,       // porta de desenvolvimento
    strictPort: true, // força erro se 3000 estiver ocupada
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
})
