import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// the whole game with rolling, cutting and icing by hand: npm run hamur:elle makes one page of it, npm run hamur:apk-elle puts it into the Android app
export default defineConfig(({ mode }) => ({ root: import.meta.dirname, base: './', define: { __HAND__: 'true' }, plugins: mode === 'apk' ? [] : [viteSingleFile()], build: { target: 'es2022', outDir: mode === 'apk' ? 'dist' : 'dist-elle', emptyOutDir: true, chunkSizeWarningLimit: 6000 } }));
