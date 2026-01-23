import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
plugins: [
 vue(),
 tailwind(),
],
base: 'Wael1333/wael-portfolio/', // 👈 MUST match your repo name exactly
})