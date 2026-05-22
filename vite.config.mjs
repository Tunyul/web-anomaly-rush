import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [tailwindcss(), vue()],
  publicDir: false,
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/locales': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: path.resolve(projectRoot, 'public'),
    emptyOutDir: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: {
        'portal-ui': path.resolve(projectRoot, 'frontend/main.js'),
        'admin-shell': path.resolve(projectRoot, 'frontend/admin-shell.js'),
      },
      output: {
        entryFileNames: 'ui/[name].js',
        chunkFileNames: 'ui/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const names = assetInfo.names || [];
          const isCssAsset =
            names.some((name) => name.endsWith('.css')) || assetInfo.name?.endsWith('.css');

          if (isCssAsset) {
            return 'ui/portal-ui.css';
          }

          return 'ui/[name]-[hash][extname]';
        },
      },
    },
  },
});
