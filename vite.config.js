import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        schedule: resolve(__dirname, 'schedule.html'),
        memberships: resolve(__dirname, 'memberships.html'),
        training: resolve(__dirname, 'training.html'),
      },
    },
  },
});
