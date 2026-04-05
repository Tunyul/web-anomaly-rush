import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const isWatchBuild = process.argv.includes('--watch');

export default defineConfig({
  plugins: [tailwindcss(), vue()],
  publicDir: false,
  build: {
    outDir: path.resolve(projectRoot, 'public'),
    emptyOutDir: false,
    cssCodeSplit: false,
    watch: isWatchBuild
      ? {
          include: ['frontend/**', 'public/*.html', 'public/js/**'],
          exclude: ['public/ui/**'],
        }
      : undefined,
    rollupOptions: {
      onwarn(warning, defaultHandler) {
        if (
          isWatchBuild &&
          warning.code === 'FILE_NAME_CONFLICT' &&
          warning.fileName === 'ui/portal-ui.css'
        ) {
          return;
        }

        defaultHandler(warning);
      },
      input: {
        'portal-ui': path.resolve(projectRoot, 'frontend/main.js'),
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
