import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base: the build works from a GitHub Pages subfolder or file://.
  base: './',
  plugins: [vue(), tailwindcss()],
});
