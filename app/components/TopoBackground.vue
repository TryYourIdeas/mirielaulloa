<script setup lang="ts">
/* ————————————————————————————————————————————————
   Fondo cartográfico realista: curvas de nivel de un
   relieve orgánico (como un mapa topográfico).

   Se genera un campo de elevaciones con ruido fractal +
   domos gaussianos, y se extraen las isolíneas con un
   algoritmo de marching squares encadenado en polígonos.
   Las líneas resultantes son irregulares y naturales:
   crestas, valles, sillas y cimas — nunca concéntricas.

   La geometría se calcula UNA sola vez (determinista)
   y se reutiliza en todas las secciones.
———————————————————————————————————————————————— */

const CELL = 15;
const COLS = 96;
const ROWS = 60;
const P = COLS + 1; // grid points per row
const LEVELS = 14; // líneas de nivel
const Z_LO = 0.12;
const Z_HI = 0.9;

/* ---------- ruido determinista ---------- */

function hash2(x: number, y: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function smooth(t: number): number {
  return t * t * (3 - 2 * t);
}

function vnoise(x: number, y: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const v00 = hash2(x0, y0);
  const v10 = hash2(x0 + 1, y0);
  const v01 = hash2(x0, y0 + 1);
  const v11 = hash2(x0 + 1, y0 + 1);
  const u = smooth(fx);
  const v = smooth(fy);
  return (
    v00 +
    (v10 - v00) * u +
    (v01 - v00) * v +
    (v00 - v10 - v01 + v11) * u * v
  );
}

/** Ruido fractal centrado en ~0, rango aproximado [-1, 1] */
function fbmC(x: number, y: number, octaves: number): number {
  let sum = 0;
  let amp = 1;
  let freq = 1;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    sum += (vnoise(x * freq, y * freq) * 2 - 1) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.1;
  }
  return sum / norm;
}

function gauss(
  x: number,
  y: number,
  cx: number,
  cy: number,
  s: number,
): number {
  const dx = x - cx;
  const dy = y - cy;
  return Math.exp(-(dx * dx + dy * dy) / (2 * s * s));
}

function clamp01(t: number): number {
  return t < 0 ? 0 : t > 1 ? 1 : t;
}

/* ---------- campo de elevaciones ---------- */

function sampleTerrain(x: number, y: number): number {
  // deformación del dominio: crea crestas y valles curvos
  const wx = 0.16 * fbmC(x * 2.6 + 4.7, y * 2.6 - 1.3, 2);
  const wy = 0.16 * fbmC(x * 2.6 - 7.9, y * 2.6 + 3.1, 2);
  const xw = x + wx;
  const yw = y + wy;

  let h =
    0.85 * fbmC(xw * 1.9, yw * 1.9, 4) +
    1.2 * gauss(xw, yw, 0.4, 0.37, 0.235) +
    0.9 * gauss(xw, yw, 0.68, 0.67, 0.175) +
    0.6 * gauss(xw, yw, 0.63, 0.2, 0.14) +
    0.5 * gauss(xw, yw, 0.21, 0.73, 0.135) +
    0.45 * gauss(xw, yw, 0.88, 0.45, 0.115) +
    0.18 * fbmC(xw * 5.1 + 2.2, yw * 5.1 - 4.4, 3);

  // fundido suave hacia los bordes (deja aire alrededor del relieve)
  const d = Math.min(Math.min(x, 1 - x), Math.min(y, 1 - y));
  const fade = smooth(clamp01((d - 0.05) / 0.13));
  return h * fade;
}

function buildHeightField(): Float64Array {
  const H = new Float64Array(P * (ROWS + 1));
  for (let j = 0; j <= ROWS; j++) {
    for (let i = 0; i <= COLS; i++) {
      H[j * P + i] = sampleTerrain(i / COLS, j / ROWS);
    }
  }
  return H;
}

function normalize(H: Float64Array): Float64Array {
  let min = Infinity;
  let max = -Infinity;
  for (let k = 0; k < H.length; k++) {
    if (H[k] < min) min = H[k];
    if (H[k] > max) max = H[k];
  }
  const span = max - min || 1;
  const N = new Float64Array(H.length);
  for (let k = 0; k < H.length; k++) {
    const v = (H[k] - min) / span;
    N[k] = v < 0 ? 0 : v > 1 ? 1 : v;
  }
  return N;
}

/* ---------- marching squares ---------- */

type Pt = [number, number];

function levelSegments(z: number, V: Float64Array): [Pt, Pt][] {
  const segs: [Pt, Pt][] = [];
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const a = V[j * P + i]; // BL
      const b = V[j * P + i + 1]; // BR
      const c = V[(j + 1) * P + i + 1]; // TR
      const d = V[(j + 1) * P + i]; // TL
      const m =
        (a >= z ? 1 : 0) | (b >= z ? 2 : 0) | (c >= z ? 4 : 0) | (d >= z ? 8 : 0);
      if (m === 0 || m === 15) continue;

      const edge = (e: number): Pt => {
        let t: number;
        switch (e) {
          case 0:
            t = (z - a) / (b - a);
            return [(i + t) * CELL, j * CELL];
          case 1:
            t = (z - b) / (c - b);
            return [(i + 1) * CELL, (j + t) * CELL];
          case 2:
            t = (z - d) / (c - d);
            return [(i + t) * CELL, (j + 1) * CELL];
          default:
            t = (z - a) / (d - a);
            return [i * CELL, (j + t) * CELL];
        }
      };
      const push = (e1: number, e2: number) => {
        segs.push([edge(e1), edge(e2)]);
      };

      switch (m) {
        case 1:
        case 14:
          push(0, 3);
          break; // vértice BL
        case 2:
        case 13:
          push(0, 1);
          break; // vértice BR
        case 4:
        case 11:
          push(1, 2);
          break; // vértice TR
        case 8:
        case 7:
          push(2, 3);
          break; // vértice TL
        case 3:
          push(3, 1);
          break; // BL+BR
        case 12:
          push(0, 2);
          break; // BR+TR
        case 6:
          push(1, 3);
          break; // TR+TL
        case 9:
          push(0, 2);
          break; // BL+TL
        case 5: {
          // BL+TR (ambigüedad resuelta con el valor central)
          const center = (a + b + c + d) / 4 >= z;
          if (center) {
            push(0, 3);
            push(1, 2);
          } else {
            push(0, 1);
            push(2, 3);
          }
          break;
        }
        default: {
          // 10: BR+TL
          const center = (a + b + c + d) / 4 >= z;
          if (center) {
            push(0, 1);
            push(2, 3);
          } else {
            push(0, 3);
            push(1, 2);
          }
        }
      }
    }
  }
  return segs;
}

/* ---------- encadenado de segmentos en polilíneas ---------- */

interface Chain {
  pts: Pt[];
  closed: boolean;
}

function chainSegments(segs: [Pt, Pt][]): Chain[] {
  const n = segs.length;
  const used = new Array<boolean>(n).fill(false);
  const byEnd = new Map<string, number[]>();
  const keyOf = (p: Pt) => `${Math.round(p[0] * 100)},${Math.round(p[1] * 100)}`;

  segs.forEach((s, i) => {
    for (const p of s) {
      const k = keyOf(p);
      const arr = byEnd.get(k);
      if (arr) arr.push(i);
      else byEnd.set(k, [i]);
    }
  });

  const chains: Chain[] = [];
  for (let start = 0; start < n; start++) {
    if (used[start]) continue;
    used[start] = true;
    const pts: Pt[] = [
      [segs[start][0][0], segs[start][0][1]],
      [segs[start][1][0], segs[start][1][1]],
    ];
    let closed = false;

    // extender hacia el final
    let guard = 0;
    while (guard++ < n) {
      const tail = pts[pts.length - 1];
      const k = keyOf(tail);
      const cand = (byEnd.get(k) || []).find((ix) => !used[ix]);
      if (cand === undefined) break;
      used[cand] = true;
      const s = segs[cand];
      const other = keyOf(s[0]) === k ? s[1] : s[0];
      if (keyOf(other) === keyOf(pts[0])) {
        closed = true;
        break;
      }
      pts.push(other);
    }

    // extender hacia el inicio
    if (!closed) {
      guard = 0;
      while (guard++ < n) {
        const head = pts[0];
        const k = keyOf(head);
        const cand = (byEnd.get(k) || []).find((ix) => !used[ix]);
        if (cand === undefined) break;
        used[cand] = true;
        const s = segs[cand];
        const other = keyOf(s[0]) === k ? s[1] : s[0];
        pts.unshift(other);
      }
    }

    // descartar micro-anillos (ruido diminuto) para un trazo limpio
    if (pts.length >= 6) chains.push({ pts, closed });
  }
  return chains;
}

/* ---------- construcción única de las rutas SVG ---------- */

interface ContourPaths {
  normal: string;
  index: string;
}

let cache: ContourPaths | null = null;

function buildContours(): ContourPaths {
  const V = normalize(buildHeightField());
  const normalParts: string[] = [];
  const indexParts: string[] = [];
  const step = (Z_HI - Z_LO) / (LEVELS - 1);

  for (let k = 0; k < LEVELS; k++) {
    const z = Z_LO + k * step;
    const chains = chainSegments(levelSegments(z, V));
    const parts: string[] = [];
    for (const ch of chains) {
      let s = `M${ch.pts[0][0].toFixed(1)} ${ch.pts[0][1].toFixed(1)}`;
      for (let p = 1; p < ch.pts.length; p++) {
        s += `L${ch.pts[p][0].toFixed(1)} ${ch.pts[p][1].toFixed(1)}`;
      }
      if (ch.closed) s += "Z";
      parts.push(s);
    }
    const joined = parts.join("");
    // cada 4ª línea es una "curva índice" (más marcada, como en mapas reales)
    if (k % 4 === 0) indexParts.push(joined);
    else normalParts.push(joined);
  }

  cache = { normal: normalParts.join(""), index: indexParts.join("") };
  return cache;
}

function getContours(): ContourPaths {
  if (!cache) cache = buildContours();
  return cache;
}

/* ---------- componente ---------- */

const COLORS = {
  sand: { stroke: "#c9b187", normal: 0.2, index: 0.42 },
  white: { stroke: "#efe7d8", normal: 0.15, index: 0.3 },
} as const;

type Tone = keyof typeof COLORS;

const props = withDefaults(
  defineProps<{ tone?: Tone; className?: string }>(),
  { tone: "sand" },
);

const { normal, index } = getContours();
const c = COLORS[props.tone];
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 overflow-hidden"
    :class="className"
  >
    <svg
      class="h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      focusable="false"
    >
      <path :d="normal" :stroke="c.stroke" stroke-width="0.8" :opacity="c.normal" />
      <path :d="index" :stroke="c.stroke" stroke-width="1.4" :opacity="c.index" />
    </svg>
  </div>
</template>
