import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@components': resolve(__dirname, './src/components'),
      '@styles': resolve(__dirname, './src/styles'),
      '@assets': resolve(__dirname, './src/assets'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Global SCSS imports to be available in all component SCSS files
        additionalData: `
          @import "@styles/_variables.scss";
          @import "@styles/_mixins.scss";
        `,
      },
    },
    // Enable source maps for easier debugging
    devSourcemap: true,
  },
  // Enable more detailed error overlay
  build: {
    sourcemap: true,
  },
  // Better TypeScript checking options
  server: {
    open: true, // Auto-open browser on start
  },
})
