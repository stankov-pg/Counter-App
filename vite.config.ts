import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // optional: automatically import variables/mixins in every SCSS file
        additionalData: `
          @import "@/styles/generic/variables";
          @import "@/styles/generic/mixins";
        `,
      },
    },
  },
});