import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: process.env.VITE_BASE || '/',
    plugins: [react(), tailwindcss()],
    optimizeDeps: {
      include: ['react', 'react-dom', 'lucide-react'],
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      target: 'es2020',
      cssCodeSplit: true,
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('lucide-react')) {
                return 'vendor-icons';
              }
              if (id.includes('motion')) {
                return 'vendor-motion';
              }
              if (id.includes('canvas-confetti')) {
                return 'vendor-effects';
              }
              return 'vendor-core';
            }
            if (id.includes('indianCities') || id.includes('expandedCitiesData') || id.includes('villageSearchService')) {
              return 'data-cities';
            }
            if (id.includes('kalnirnayEngine')) {
              return 'engine-panchang';
            }
            if (id.includes('vedicCalculations') || id.includes('vedicAstrologyEngine')) {
              return 'engine-vedic';
            }
            if (id.includes('brandConfig')) {
              return 'brand-config';
            }
            if (id.includes('astrologyData')) {
              return 'data-astrology';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio preview iframe.
      hmr: false,
      watch: null,
    },
  };
});
