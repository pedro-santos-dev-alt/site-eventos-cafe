import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Na versão "demo" tudo segue num único index.html, que abre com duplo clique.
const temaEmbutido = (): Plugin => ({
  name: 'tema-embutido',
  enforce: 'post',
  transformIndexHtml: (html) =>
    html
      .replace(/<script src="[^"]*theme-init\.js"><\/script>/, () => `<script>${readFileSync('public/theme-init.js', 'utf8')}</script>`)
      .replace(/<link rel="(icon|apple-touch-icon)"[^>]*>\s*/g, '')
      .replace(/<meta property="og:image[^>]*>\s*/g, ''),
});

export default defineConfig(({ mode }) => {
  const demo = mode === 'demo';
  return {
    base: './',
    plugins: [react(), tailwindcss(), ...(demo ? [temaEmbutido(), viteSingleFile()] : [])],
    build: { sourcemap: false, outDir: demo ? 'dist-demo' : 'dist', copyPublicDir: !demo },
    esbuild: { drop: ['console', 'debugger'] },
  };
});
