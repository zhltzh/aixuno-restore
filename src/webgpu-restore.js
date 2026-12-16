// In-browser AI deep restoration via onnxruntime-web (WebGPU EP, wasm fallback).
// Model: RealESRGAN x4plus (fp16 onnx, static file public/models/realesrgan-x4plus.onnx)
// Pipeline: decode -> optional pre-scale guard -> 4x tile inference (overlap blend) -> canvas
import * as ort from 'onnxruntime-web';

const MODEL_PARTS = [1, 2, 3, 4].map((i) => `models/realesrgan-x4plus.onnx.part${i}`);
const TILE = 384; // input tile size; keeps VRAM low, output tile = 1536
const OVERLAP = 16; // input pixels overlapped between tiles to hide seams
const MAX_INPUT_PIXELS = 2_000_000; // guard: above this, pre-downscale to protect memory

let modelBuffer = null;

async function loadModelBuffer() {
  if (modelBuffer) return modelBuffer;
  const chunks = [];
  let total = 0;
  for (const url of MODEL_PARTS) {
    const res = await fetch(new URL(url, document.baseURI).href);
    if (!res.ok) throw new Error(`model part failed: ${res.status}`);
    const buf = await res.arrayBuffer();
    chunks.push(buf);
    total += buf.byteLength;
  }
  const out = new Uint8Array(total);
  let off = 0;
  for (const b of chunks) {
    out.set(new Uint8Array(b), off);
    off += b.byteLength;
  }
  modelBuffer = out.buffer;
  return modelBuffer;
}

let session = null;
let loading = null;

ort.env.wasm.numThreads = Math.min(4, (navigator.hardwareConcurrency || 4));
ort.env.wasm.wasmPaths = new URL('ort/', document.baseURI).href;

export function webgpuAvailable() {
  return typeof navigator !== 'undefined' && !!navigator.gpu;
}

async function getSession() {
  if (session) return session;
  if (loading) return loading;
  loading = (async () => {
    const providers = webgpuAvailable() ? ['webgpu', 'wasm'] : ['wasm'];
    const buf = await loadModelBuffer();
    const s = await ort.InferenceSession.create(buf, {
      executionProviders: providers,
      graphOptimizationLevel: 'all',
    });
    session = s;
    return s;
  })();
  return loading;
}

function canvasToTensor(canvas, sx, sy, w, h) {
  const ctx = canvas.getContext('2d');
  const data = ctx.getImageData(sx, sy, w, h).data;
  const arr = new Float32Array(w * h * 3);
  for (let i = 0, p = 0; i < data.length; i += 4) {
    arr[p++] = data[i] / 255;
    arr[p++] = data[i + 1] / 255;
    arr[p++] = data[i + 2] / 255;
  }
  return new ort.Tensor('float32', arr, [1, 3, h, w]);
}

function tensorToImageData(t, w, h) {
  const d = t.data;
  const out = new ImageData(w, h);
  const area = w * h;
  for (let i = 0; i < area; i++) {
    let r = d[i];
    let g = d[area + i];
    let b = d[2 * area + i];
    out.data[i * 4] = Math.max(0, Math.min(255, Math.round(r * 255)));
    out.data[i * 4 + 1] = Math.max(0, Math.min(255, Math.round(g * 255)));
    out.data[i * 4 + 2] = Math.max(0, Math.min(255, Math.round(b * 255)));
    out.data[i * 4 + 3] = 255;
  }
  return out;
}

function* tiles(w, h, size, overlap) {
  const step = size - overlap;
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      yield { x, y, w: Math.min(size, w - x), h: Math.min(size, h - y) };
      if (x + size >= w) break;
    }
    if (y + size >= h) break;
  }
}

/**
 * Run 4x restoration fully in the browser.
 * src: HTMLCanvasElement (decoded image). onProgress(0..1).
 * Returns a new canvas at 4x resolution.
 */
export async function restoreLocal(src, { onProgress } = {}) {
  const s = await getSession();
  const inW = src.width;
  const inH = src.height;

  // memory guard: enormous inputs get pre-scaled so the model sees ~2MP
  let work = src;
  let scaleNote = 1;
  const px = inW * inH;
  if (px > MAX_INPUT_PIXELS) {
    scaleNote = Math.sqrt(MAX_INPUT_PIXELS / px);
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(inW * scaleNote));
    c.height = Math.max(1, Math.round(inH * scaleNote));
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    work = c;
  }

  const w = work.width;
  const h = work.height;
  const out = document.createElement('canvas');
  out.width = w * 4;
  out.height = h * 4;
  const outCtx = out.getContext('2d');

  const list = [...tiles(w, h, TILE, OVERLAP)];
  const inName = s.inputNames[0];
  const outName = s.outputNames[0];

  for (let i = 0; i < list.length; i++) {
    const t = list[i];
    const results = await s.run({ [inName]: canvasToTensor(work, t.x, t.y, t.w, t.h) });
    const img = tensorToImageData(results[outName], t.w * 4, t.h * 4);
    // paste output tile; overlap regions are overwritten by later tiles —
    // seams are hidden because each tile infers OVERLAP extra pixels of context
    outCtx.putImageData(img, t.x * 4, t.y * 4);
    if (onProgress) onProgress((i + 1) / list.length);
  }
  return out;
}

export function isLocalModelReady() {
  return !!session;
}
