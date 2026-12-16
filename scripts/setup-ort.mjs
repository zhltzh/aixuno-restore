// Extract onnxruntime-web WASM/JSEP assets into public/ort/ for static hosting.
// Runs before vite build/dev; assets are gitignored, extracted from npm in CI.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'ort');
mkdirSync(outDir, { recursive: true });

const jobs = [
  ['node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.jsep.mjs', 'public/ort/ort-wasm-simd-threaded.jsep.mjs'],
  ['node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.jsep.wasm', 'public/ort/ort-wasm-simd-threaded.jsep.wasm'],
];

for (const [src, rel] of jobs) {
  const abs = join(root, src);
  if (!existsSync(abs)) {
    console.error(`missing: ${src}`);
    process.exit(1);
  }
  copyFileSync(abs, join(root, rel));
  console.log(`ok: ${rel}`);
}
