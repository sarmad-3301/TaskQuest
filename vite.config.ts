import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

function classicScriptPlugin() {
  return {
    name: 'classic-script',
    transformIndexHtml(html: string) {
      return html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>');
    },
  };
}


export default defineConfig({
  base: './',
  build: {
    target: 'es2019',
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
    cssCodeSplit: false,
  },
  plugins: [react(), tailwindcss(), classicScriptPlugin()],
})
