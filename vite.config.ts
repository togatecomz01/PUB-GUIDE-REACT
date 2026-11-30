import { basename } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  css: {
    modules: {
      generateScopedName(name, filename) {
        const moduleName = basename(filename).replace(/\.module\.[^.]+$/, '');
        return `${moduleName}__${name}`;
      },
    },
  },
  server: {
    host: '127.0.0.1',
  },
  preview: {
    host: '127.0.0.1',
  },
});
