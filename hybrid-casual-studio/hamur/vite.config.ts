import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
export default defineConfig(({ mode }) => ({ root: import.meta.dirname, base: './', plugins: mode === 'single' ? [viteSingleFile()] : [], build: { target: 'es2022', outDir: mode === 'single' ? 'dist-single' : 'dist', emptyOutDir: true, chunkSizeWarningLimit: 3000 } }));
