import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// the trial with cutting by hand, on a page of its own: vite build --config hamur/vite.deneme.ts
export default defineConfig({ root: import.meta.dirname, base: './', plugins: [viteSingleFile()], build: { target: 'es2022', outDir: 'dist-deneme', emptyOutDir: true, chunkSizeWarningLimit: 4000, rollupOptions: { input: `${import.meta.dirname}/deneme.html` } } });
