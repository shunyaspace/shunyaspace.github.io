import { readRelief } from "@/data/relief";

export interface Relief {
  /** Cells around the equator of the map of heights. */
  width: number;
  /** Heights in km, from 180 degrees west, north on top. */
  high: Float32Array;
  /** 1024 x 512, two numbers a cell: gently smoothed height, and how rough the ground is. */
  wide: Float32Array;
}

/** Three quick box averages in a row come close to a round blur. Towards the poles the cells get narrow, so they reach further. */
function soften(v: Float32Array, W: number, H: number, degrees: number) {
  const r = (degrees / 180) * H, tmp = new Float32Array(Math.max(W, H) * 3);
  for (let y = 0; y < H; y++) {
    const n = Math.min(W / 4, Math.round(r / Math.max(0.02, Math.sin(((y + 0.5) / H) * Math.PI)))), row = v.subarray(y * W, (y + 1) * W);
    for (let k = 0; k < 3; k++) {
      let sum = 0;
      for (let x = -n; x <= n; x++) sum += row[(x + W) % W];
      for (let x = 0; x < W; x++) {
        tmp[x] = sum / (2 * n + 1);
        sum += row[(x + n + 1) % W] - row[(x - n + W) % W];
      }
      row.set(tmp.subarray(0, W));
    }
  }
  const n = Math.round(r);
  for (let x = 0; x < W; x++)
    for (let k = 0; k < 3; k++) {
      // over the pole the map goes on at the other side
      const at = (y: number) => (y < 0 ? v[(-1 - y) * W + ((x + W / 2) % W)] : y >= H ? v[(2 * H - 1 - y) * W + ((x + W / 2) % W)] : v[y * W + x]);
      let sum = 0;
      for (let y = -n; y <= n; y++) sum += at(y);
      for (let y = 0; y < H; y++) {
        tmp[y] = sum / (2 * n + 1);
        sum += at(y + n + 1) - at(y - n);
      }
      for (let y = 0; y < H; y++) v[y * W + x] = tmp[y];
    }
  return v;
}

/**
 * A sum of waves leaves faint ripples on flat ground, no higher than `faint` km. Where the ground rises and falls by no more
 * than that, it is made smooth; where there is real relief, nothing changes.
 */
function calmFlats(v: Float32Array, W: number, H: number, faint: number) {
  const r = Math.max(2, Math.round(W / 900)), size = 2 * r + 1, sums = Array.from({ length: size }, () => [new Float64Array(W), new Float64Array(W)]), one = new Float64Array(W), two = new Float64Array(W);
  const add = (y: number) => {
    const n = Math.min(W / 8, Math.round(r / Math.max(0.02, Math.sin(((y + 0.5) / H) * Math.PI)))), at = y * W, [a, b] = sums[y % size];
    let p = 0, q = 0;
    for (let x = -n; x <= n; x++) { const h = v[at + ((x + W) % W)]; p += h; q += h * h; }
    for (let x = 0; x < W; x++) {
      one[x] += a[x] = p / (2 * n + 1);
      two[x] += b[x] = q / (2 * n + 1);
      const i = v[at + ((x + n + 1) % W)], o = v[at + ((x - n + W) % W)];
      p += i - o; q += i * i - o * o;
    }
  };
  const drop = (y: number) => { const [a, b] = sums[y % size]; for (let x = 0; x < W; x++) { one[x] -= a[x]; two[x] -= b[x]; } };
  for (let y = 0; y < r; y++) add(y);
  for (let y = 0; y < H; y++) {
    if (y - r - 1 >= 0) drop(y - r - 1);
    if (y + r < H) add(y + r);
    const rows = Math.min(H - 1, y + r) - Math.max(0, y - r) + 1;
    for (let x = 0; x < W; x++) {
      const mean = one[x] / rows, spread = two[x] / rows - mean * mean, i = y * W + x;
      v[i] = mean + (v[i] - mean) * Math.max(0, 1 - (faint * faint) / Math.max(spread, 1e-9));
    }
  }
}

onmessage = async ({ data: { file, width: W, faint } }: MessageEvent<{ file: ArrayBuffer; width: number; faint: number }>) => {
  const high = await readRelief(file, W);
  calmFlats(high, W, W / 2, faint);
  const w = 1024, h = 512, k = W / w, small = new Float32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) sum += high[(k * y + j) * W + k * x + i];
      small[y * w + x] = sum / (k * k);
    }
  const base = soften(small.slice(), w, h, 0.9), rough = new Float32Array(w * h);
  for (let i = 0; i < rough.length; i++) rough[i] = (small[i] - base[i]) ** 2;
  soften(rough, w, h, 0.45);
  soften(small, w, h, 0.25);
  const wide = new Float32Array(w * h * 2);
  for (let i = 0; i < rough.length; i++) {
    wide[i * 2] = small[i];
    wide[i * 2 + 1] = Math.sqrt(Math.max(0, rough[i]));
  }
  postMessage({ width: W, high, wide } satisfies Relief, { transfer: [high.buffer, wide.buffer] });
};
