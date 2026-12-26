import { defineConfig } from 'vite';
import path from 'node:path';
import os from 'node:os';

export default defineConfig({
  base: '/lista-casamento/',
  cacheDir: path.join(os.tmpdir(), 'vite-lista-casamento'),
});


// import { defineConfig } from 'vite';

// export default defineConfig({
//   base: '/lista-casamento/',
// });
