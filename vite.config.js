import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function walkFiles(dir, baseDir = dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, baseDir));
    } else {
      const rel = path.relative(baseDir, full).replace(/\\/g, '/');
      if (rel !== 'sw.js') {
        results.push(`./${rel}`);
      }
    }
  }
  return results;
}

function degree2devPrecachePlugin() {
  return {
    name: 'degree2dev-precache-plugin',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve('dist');
      const swPath = path.join(distDir, 'sw.js');
      if (!fs.existsSync(swPath)) return;

      const files = Array.from(new Set(['./', ...walkFiles(distDir)])).sort();
      const cacheName = `degree2dev-offline-${Date.now()}`;

      let sw = fs.readFileSync(swPath, 'utf8');
      sw = sw.replace('__DEGREE2DEV_CACHE_NAME__', cacheName);
      sw = sw.replace(
        /\/\* __PRECACHE_START__ \*\/[\s\S]*?\/\* __PRECACHE_END__ \*\//,
        JSON.stringify(files, null, 2)
      );
      fs.writeFileSync(swPath, sw, 'utf8');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), degree2devPrecachePlugin()],
});
