import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// the whole game with rolling, cutting and icing by hand, on one page: npm run hamur:elle
export default defineConfig({ root: import.meta.dirname, base: './', mode: 'elle', define: { __HAND__: 'true' }, plugins: [viteSingleFile()], build: { target: 'es2022', outDir: 'dist-elle', emptyOutDir: true, chunkSizeWarningLimit: 6000 } });
