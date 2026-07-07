import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Dopušta pregled dev servera kroz Vercel preview/sandbox okoliš
    // (host tipa *.vercel.run) — javni demo bez backenda, nema osjetljivih podataka.
    allowedHosts: true,
  },
})
