import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// the trial with the stall, where the cookies are sold to guests: npm run hamur:tezgah makes one page of it
export default defineConfig({ root: import.meta.dirname, base: './', define: { __HAND__: 'true', __STALL__: 'true' }, plugins: [viteSingleFile()], build: { target: 'es2022', outDir: 'dist-tezgah', emptyOutDir: true, chunkSizeWarningLimit: 6000 } });
