// Transforma o traçado 2D do lobo em uma malha 3D (extrusão com chanfro).
// Usado pelo site (componente wolf-3d) e para exportar o arquivo .glb.
import earcut from 'earcut';

type Point = [number, number];

export interface Mesh {
  positions: Float32Array;
  normals: Float32Array;
}

/** Converte o traçado (comandos M, C, L e Z) em anéis de pontos. */
function flatten(d: string, tolerance: number): Point[][] {
  const tokens = d.match(/[MCLZ]|-?\d+(\.\d+)?/g) ?? [];
  const rings: Point[][] = [];
  let ring: Point[] = [];
  let cmd = '';
  let i = 0;
  const next = () => Number(tokens[i++]);
  const push = (p: Point) => {
    const last = ring[ring.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > 0.5) ring.push(p);
  };

  while (i < tokens.length) {
    if (/[MCLZ]/.test(tokens[i])) {
      cmd = tokens[i++];
      if (cmd === 'Z') continue;
    }
    if (cmd === 'C') {
      const [x0, y0] = ring[ring.length - 1];
      const x1 = next(), y1 = next(), x2 = next(), y2 = next(), x3 = next(), y3 = next();
      const length = Math.hypot(x1 - x0, y1 - y0) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(x3 - x2, y3 - y2);
      const steps = Math.max(1, Math.ceil(Math.sqrt(length / tolerance)));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps, u = 1 - t;
        const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, e = t * t * t;
        push([a * x0 + b * x1 + c * x2 + e * x3, a * y0 + b * y1 + c * y2 + e * y3]);
      }
    } else {
      const p: Point = [next(), next()];
      if (cmd === 'M') {
        ring = [p];
        rings.push(ring);
      } else {
        push(p);
      }
    }
  }

  return rings.map((r) => {
    const first = r[0], last = r[r.length - 1];
    return Math.hypot(first[0] - last[0], first[1] - last[1]) <= 0.5 ? r.slice(0, -1) : r;
  }).filter((r) => r.length > 2);
}

function area(ring: Point[]): number {
  let sum = 0;
  ring.forEach(([x, y], i) => {
    const [nx, ny] = ring[(i + 1) % ring.length];
    sum += x * ny - nx * y;
  });
  return sum / 2;
}

function contains(ring: Point[], [x, y]: Point): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Normal para fora do sólido de cada aresta (anéis externos anti-horários, furos horários). */
function edgeNormals(ring: Point[]): Point[] {
  return ring.map(([x, y], i) => {
    const [nx, ny] = ring[(i + 1) % ring.length];
    const length = Math.hypot(nx - x, ny - y) || 1;
    return [(ny - y) / length, -(nx - x) / length];
  });
}

export function buildWolfMesh(path: string, viewBox: string, depth = 0.22, bevel = 0.012): Mesh {
  const [vx, vy, vw, vh] = viewBox.split(' ').map(Number);
  const scale = 2 / vh;
  const rings = flatten(path, 1.2).map((ring) =>
    ring.map(([x, y]): Point => [(x - vx - vw / 2) * scale, (vy + vh / 2 - y) * scale]),
  );

  // Anel dentro de um número par de anéis é sólido; ímpar é furo.
  const level = rings.map((ring, i) => rings.filter((other, j) => i !== j && contains(other, ring[0])).length);
  rings.forEach((ring, i) => {
    const isHole = level[i] % 2 === 1;
    if (area(ring) > 0 === isHole) ring.reverse();
  });

  const positions: number[] = [];
  const normals: number[] = [];
  const vertex = (x: number, y: number, z: number, nx: number, ny: number, nz: number) => {
    positions.push(x, y, z);
    const length = Math.hypot(nx, ny, nz) || 1;
    normals.push(nx / length, ny / length, nz / length);
  };
  const front = depth / 2;

  rings.forEach((outer, i) => {
    if (level[i] % 2 !== 0) return;
    const holes = rings.filter((ring, j) => level[j] === level[i] + 1 && contains(outer, ring[0]));
    const flat: number[] = [];
    const holeStarts: number[] = [];
    [outer, ...holes].forEach((ring, k) => {
      if (k > 0) holeStarts.push(flat.length / 2);
      ring.forEach(([x, y]) => flat.push(x, y));
    });
    const triangles = earcut(flat, holeStarts);
    for (let t = 0; t < triangles.length; t += 3) {
      let [a, b, c] = [triangles[t], triangles[t + 1], triangles[t + 2]];
      const cross =
        (flat[b * 2] - flat[a * 2]) * (flat[c * 2 + 1] - flat[a * 2 + 1]) -
        (flat[b * 2 + 1] - flat[a * 2 + 1]) * (flat[c * 2] - flat[a * 2]);
      if (cross < 0) [b, c] = [c, b];
      for (const k of [a, b, c]) vertex(flat[k * 2], flat[k * 2 + 1], front, 0, 0, 1);
      for (const k of [a, c, b]) vertex(flat[k * 2], flat[k * 2 + 1], -front, 0, 0, -1);
    }
  });

  for (const ring of rings) {
    const edges = edgeNormals(ring);
    const count = ring.length;
    // Deslocamento para fora de cada vértice, limitado nas pontas agudas.
    const offset = ring.map(([x, y], i): Point => {
      const a = edges[(i + count - 1) % count], b = edges[i];
      let mx = a[0] + b[0], my = a[1] + b[1];
      const length = Math.hypot(mx, my);
      if (length < 1e-6) return [x, y];
      mx /= length;
      my /= length;
      const size = Math.min(bevel / Math.max(mx * b[0] + my * b[1], 1e-3), bevel * 2);
      return [x + mx * size, y + my * size];
    });
    // Normal suave nas curvas e seca nos cantos.
    const smooth = (own: number, neighbour: number): Point => {
      const a = edges[own], b = edges[neighbour];
      return a[0] * b[0] + a[1] * b[1] > 0.85 ? [a[0] + b[0], a[1] + b[1]] : a;
    };

    for (let i = 0; i < count; i++) {
      const j = (i + 1) % count;
      const ni = smooth(i, (i + count - 1) % count);
      const nj = smooth(i, j);
      const quad = (p: Point, q: Point, zp: number, r: Point, s: Point, zr: number, nzp: number, nzr: number) => {
        // p-q é a aresta de trás da faixa (mais ao fundo) e r-s a da frente.
        vertex(p[0], p[1], zp, ni[0], ni[1], nzp);
        vertex(q[0], q[1], zp, nj[0], nj[1], nzp);
        vertex(s[0], s[1], zr, nj[0], nj[1], nzr);
        vertex(p[0], p[1], zp, ni[0], ni[1], nzp);
        vertex(s[0], s[1], zr, nj[0], nj[1], nzr);
        vertex(r[0], r[1], zr, ni[0], ni[1], nzr);
      };
      const edge = front - bevel;
      quad(offset[i], offset[j], edge, ring[i], ring[j], front, 1, 1); // chanfro da frente
      quad(offset[i], offset[j], -edge, offset[i], offset[j], edge, 0, 0); // lateral
      quad(ring[i], ring[j], -front, offset[i], offset[j], -edge, -1, -1); // chanfro de trás
    }
  }

  return { positions: new Float32Array(positions), normals: new Float32Array(normals) };
}
