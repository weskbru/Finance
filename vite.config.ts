import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        cleanupOutdatedCaches: true
      },
      includeAssets: ['icon-192.png', 'icon-512.png'],
      manifest: {
<<<<<<< HEAD
        name: 'Controle Financeiro',
        short_name: 'Finance',
        theme_color: '#0284c7'
=======
        name: 'TôLiso - Controle Financeiro',
        short_name: 'TôLiso',
        theme_color: '#FFF3B0'
>>>>>>> develop
      }
    })
  ]
});
