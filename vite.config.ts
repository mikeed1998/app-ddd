import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    target: 'node20',
    outDir: 'dist',
    emptyOutDir: true,
    minify: process.env.NODE_ENV === 'production',
    sourcemap: process.env.NODE_ENV !== 'production',
    rollupOptions: {
      input: resolve(__dirname, 'src/index.ts'),
      output: {
        format: 'esm',
        entryFileNames: 'index.js',
        preserveModules: false,
      },
      external: ['@prisma/client', 'bcryptjs'],
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@shared': resolve(__dirname, './src/shared'),
      '@context': resolve(__dirname, './src/context'),
    },
  },
  server: {
    port: 3000,
    hmr: false,
  },
  optimizeDeps: {
    exclude: ['@prisma/client', 'bcryptjs'],
  },
});