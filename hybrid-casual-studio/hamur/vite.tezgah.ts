import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
/** pictures of the other versions that never come up here (the street, the bakery to furnish, the breads, the painted cookies): the page is one file on a phone, so they stay out */
const OTHER = /\/art\/((oda|os|pi|who|glad|br|choc|tabela\d?)[_.]|[a-z]?(done|full)_|[ybg](raw|plain)_|raw_)/;
const light = { name: 'light', enforce: 'pre' as const, load: (id: string) => (OTHER.test(id) && id.includes('.webp') ? 'export default ""' : null) };
// the trial with the stall, where the cookies are sold to guests: npm run hamur:tezgah makes one page of it
export default defineConfig({ root: import.meta.dirname, base: './', define: { __HAND__: 'true', __STALL__: 'true' }, plugins: [light, viteSingleFile()], build: { target: 'es2022', outDir: 'dist-tezgah', emptyOutDir: true, chunkSizeWarningLimit: 6000 } });
