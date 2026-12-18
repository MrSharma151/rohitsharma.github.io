/** Renders a polished, twisting infinity ribbon with light running along it. Its pieces can be knocked out, and repair themselves. */

type Vec3 = [number, number, number];

const PIECES = 24;
const RINGS = 24;
const ALONG = PIECES * RINGS;
const AROUND = 56;
const CAMERA = 9;
const FOCAL = 3.6;
const HALF_WIDTH = 3.45;
const HALF_HEIGHT = 1.72;

const FLY_TIME = 0.45;
const REPAIR_TIME = 0.6;
const REPAIR_DELAY = 3.6;
const DOWN_TIME = 1.4;
const REBUILD_STEP = 0.07;

const VERTEX = `
precision highp float;
attribute vec3 position, normal;
attribute float along;
uniform mat3 turn, tumble;
uniform vec3 pivot, fling;
uniform float loose;
uniform vec2 zoom;
varying vec3 vNormal, vView, vLocal;
varying float vAlong;
void main() {
  vec3 p = turn * (pivot + tumble * (position - pivot) * (1. - .15 * loose) + fling * loose);
  p.z -= ${CAMERA.toFixed(1)};
  vNormal = turn * tumble * normal; vView = -p; vLocal = position; vAlong = along;
  gl_Position = vec4(p.xy * zoom, (-p.z - ${CAMERA.toFixed(1)}) * .2 * -p.z, -p.z);
}`;

const FRAGMENT = `
precision highp float;
uniform float time, loose;
varying vec3 vNormal, vView, vLocal;
varying float vAlong;
const vec3 BLUE = vec3(.05, .08, 1.), VIOLET = vec3(.36, .07, .9), CORAL = vec3(1., .13, .035);

// A dark studio: one large light overhead, a low strip, and a coloured light on each side
vec3 studio(vec3 r) {
  vec3 c = mix(vec3(.004, .005, .014), vec3(.05, .06, .14), smoothstep(-.6, 1., r.y));
  c += vec3(1., .98, .96) * 2.6 * smoothstep(.5, .78, r.y) * smoothstep(.95, .35, abs(r.x - .1));
  c += vec3(.8, .86, 1.) * .9 * smoothstep(.1, .0, abs(r.y + .38)) * smoothstep(.9, .2, abs(r.x));
  c += vec3(.25, .4, 1.) * 1.6 * smoothstep(-.6, -.95, r.x);
  c += vec3(1., .45, .25) * 1.6 * smoothstep(.6, .95, r.x);
  return c;
}

void main() {
  vec3 n = normalize(vNormal), v = normalize(vView);
  if (dot(n, v) < 0.) n = -n;
  float facing = max(dot(n, v), 0.);
  float fresnel = .06 + .94 * pow(1. - facing, 4.);

  float side = smoothstep(-2., 2., vLocal.x);
  vec3 base = mix(mix(BLUE, VIOLET, smoothstep(0., .5, side)), CORAL, smoothstep(.42, .85, side));
  float light = .05 + .6 * pow(max(dot(n, normalize(vec3(-.25, .85, .55))), 0.), 1.4) + .16 * max(dot(n, vec3(.3, -.6, .74)), 0.);
  vec3 c = base * light;

  c += studio(reflect(-v, n)) * mix(.09, 1., fresnel);

  // Light running along the ribbon
  float behind = fract(time * .11 - vAlong);
  c += mix(base, vec3(1.), .3) * exp(-behind * 11.) * smoothstep(0., .07, behind) * 1.5 * (.3 + .7 * facing);

  // The strand underneath falls into shadow at the crossing
  float crossing = exp(-dot(vLocal.xy, vLocal.xy) * 1.9);
  c *= 1. - .8 * (1. - loose) * crossing * smoothstep(.05, -.25, vLocal.z);

  c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14);
  gl_FragColor = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), 1.);
}`;

const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec3): Vec3 => {
  const length = Math.hypot(...a);
  return [a[0] / length, a[1] / length, a[2] / length];
};

const centerline = (u: number): Vec3 => {
  const [s, c] = [Math.sin(u), Math.cos(u)];
  const d = 1 + s * s;
  return [(2.65 * c) / d, (3.1 * s * c) / d, 0.42 * s];
};

/**
 * A rounded, flat ribbon swept along the centreline, making one full twist per lap.
 * It is cut into closed pieces, each with its own range of indices.
 */
const buildMesh = () => {
  const vertices: number[] = [];
  const indices: number[] = [];
  const [wide, thin] = [0.4, 0.15];

  const ring = (i: number, cap = 0) => {
    const first = vertices.length / 7;
    const u = (i / ALONG) * Math.PI * 2;
    const at = centerline(u);
    const [p, q] = [centerline(u - 0.001), centerline(u + 0.001)];
    const tangent = unit([q[0] - p[0], q[1] - p[1], q[2] - p[2]]);
    const outward = unit(cross(tangent, [0, 0, 1]));
    const up = cross(outward, tangent);
    const twist = u + 0.6;
    const [ct, st] = [Math.cos(twist), Math.sin(twist)];
    const across = outward.map((value, k) => value * ct + up[k] * st);
    const through = outward.map((value, k) => -value * st + up[k] * ct);
    for (let j = 0; j <= AROUND; j++) {
      const v = (j / AROUND) * Math.PI * 2;
      const [cv, sv] = [Math.cos(v), Math.sin(v)];
      const normal = cap
        ? tangent.map((value) => value * cap)
        : unit(across.map((value, k) => (value * cv) / wide + (through[k] * sv) / thin) as Vec3);
      vertices.push(...at.map((value, k) => value + across[k] * cv * wide + through[k] * sv * thin), ...normal, i / ALONG);
    }
    return first;
  };

  const pieces = Array.from({ length: PIECES }, (_, piece) => {
    const start = indices.length;
    let previous = ring(piece * RINGS);
    for (let i = 1; i <= RINGS; i++) {
      const next = ring(piece * RINGS + i);
      for (let j = 0; j < AROUND; j++) {
        indices.push(previous + j, next + j, previous + j + 1, previous + j + 1, next + j, next + j + 1);
      }
      previous = next;
    }
    for (const [at, side] of [[piece * RINGS, -1], [(piece + 1) * RINGS, 1]]) {
      const cap = ring(at, side);
      for (let j = 1; j < AROUND - 1; j++) indices.push(cap, cap + j, cap + j + 1);
    }
    return { start, count: indices.length - start };
  });
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices), pieces };
};

const createProgram = (gl: WebGLRenderingContext) => {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  console.error('Infinity shader failed:', gl.getProgramInfoLog(program));
  return null;
};

/** Column-major rotation by `angle` around a unit axis. */
const rotation = ([x, y, z]: Vec3, angle: number) => {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const t = 1 - c;
  return [
    t * x * x + c, t * x * y + s * z, t * x * z - s * y,
    t * x * y - s * z, t * y * y + c, t * y * z + s * x,
    t * x * z + s * y, t * y * z - s * x, t * z * z + c,
  ];
};

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

interface Piece {
  pivot: Vec3;
  fling: Vec3;
  axis: Vec3;
  spin: number;
  /** When it was knocked out, or undefined while it is in place. */
  brokenAt?: number;
  repairAt: number;
}

export interface GameState {
  running: number;
  total: number;
  /** `down` is when every piece is out at once, and `back` is after the loop has rebuilt from that. */
  phase: 'playing' | 'down' | 'back';
}

interface Options {
  /** How many times larger the canvas is than the space the ribbon should fill. */
  bleed?: number;
  /** Makes the ribbon breakable, and reports how it is doing. */
  onChange?: (state: GameState) => void;
}

/** Starts rendering the ribbon. */
export const createInfinity = (canvas: HTMLCanvasElement, { bleed = 1, onChange }: Options = {}) => {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
  const program = gl && createProgram(gl);
  if (!gl || !program) return { breakSome: () => {}, destroy: () => {} };

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { vertices, indices, pieces: ranges } = buildMesh();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  for (const [name, size, offset] of [['position', 3, 0], ['normal', 3, 12], ['along', 1, 24]] as const) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 28, offset);
  }
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);

  const uniforms = {
    turn: gl.getUniformLocation(program, 'turn'),
    zoom: gl.getUniformLocation(program, 'zoom'),
    time: gl.getUniformLocation(program, 'time'),
    tumble: gl.getUniformLocation(program, 'tumble'),
    pivot: gl.getUniformLocation(program, 'pivot'),
    fling: gl.getUniformLocation(program, 'fling'),
    loose: gl.getUniformLocation(program, 'loose'),
  };
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let time = still ? 4.2 : 0;
  let last = 0;
  let frame = 0;
  let turn = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  let zoom = [1, 1];
  let phase: GameState['phase'] = 'playing';

  const pieces: Piece[] = ranges.map((_, index) => ({
    pivot: centerline(((index + 0.5) / PIECES) * Math.PI * 2),
    fling: [0, 0, 0],
    axis: [0, 1, 0],
    spin: 0,
    repairAt: 0,
  }));

  const report = () =>
    onChange?.({ running: pieces.filter((piece) => piece.brokenAt === undefined).length, total: PIECES, phase });

  /** Where a point of the ribbon appears, in clip space, and how far in front of the camera it is. */
  const project = ([x, y, z]: Vec3) => {
    const depth = CAMERA - (turn[2] * x + turn[5] * y + turn[8] * z);
    return {
      x: ((turn[0] * x + turn[3] * y + turn[6] * z) * zoom[0]) / depth,
      y: ((turn[1] * x + turn[4] * y + turn[7] * z) * zoom[1]) / depth,
      depth,
    };
  };

  /** The piece in place under a point in clip space, preferring the nearest strand. */
  const pieceAt = (x: number, y: number) => {
    let found = -1;
    let nearest = Infinity;
    for (let i = 0; i < PIECES * 4; i++) {
      const index = Math.floor(i / 4);
      if (pieces[index].brokenAt !== undefined) continue;
      const at = project(centerline(((i + 0.5) / (PIECES * 4)) * Math.PI * 2));
      const distance = Math.hypot((at.x - x) / zoom[0], (at.y - y) / zoom[1]) * at.depth;
      const score = distance + at.depth * 0.3;
      if (distance < 0.42 && score < nearest) {
        nearest = score;
        found = index;
      }
    }
    return found;
  };

  const knockOut = (center: number) => {
    if (phase === 'down') return;
    phase = 'playing';
    for (const index of [center - 1, center, center + 1]) {
      const piece = pieces[(index + PIECES) % PIECES];
      if (piece.brokenAt !== undefined) continue;
      const [x, y] = piece.pivot;
      const away = Math.atan2(y, x - Math.sign(x) * 1.6) + (Math.random() - 0.5) * 1.6;
      const force = 0.7 + Math.random() * 0.6;
      piece.fling = [
        clamp(x + Math.cos(away) * force, -3, 3) - x,
        clamp(y + Math.sin(away) * force, -2.1, 2.1) - y,
        Math.random() * 1.8 - 0.4,
      ];
      piece.axis = unit([Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5]);
      piece.spin = 2 + Math.random() * 2.5;
      piece.brokenAt = time;
      piece.repairAt = time + REPAIR_DELAY + Math.random() * 0.6;
    }
    if (pieces.every((piece) => piece.brokenAt !== undefined)) {
      phase = 'down';
      pieces.forEach((piece, index) => {
        piece.repairAt = time + DOWN_TIME + index * REBUILD_STEP;
      });
    }
    report();
  };

  const repair = () => {
    let changed = false;
    for (const piece of pieces) {
      if (piece.brokenAt === undefined || time < piece.repairAt + REPAIR_TIME) continue;
      piece.brokenAt = undefined;
      changed = true;
    }
    if (!changed) return;
    if (phase === 'down' && pieces.every((piece) => piece.brokenAt === undefined)) phase = 'back';
    report();
  };

  /** How far out of place a piece is, from 0 to 1. */
  const looseness = ({ brokenAt, repairAt }: Piece) => {
    if (brokenAt === undefined) return 0;
    const out = 1 - (1 - clamp((time - brokenAt) / FLY_TIME, 0, 1)) ** 3;
    const home = clamp((time - repairAt) / REPAIR_TIME, 0, 1);
    return out * (1 - home * home * (3 - 2 * home));
  };

  const draw = () => {
    if (!canvas.width || !canvas.height) return;
    // Swings in from the side on load, then sways
    const arrival = still ? 0 : Math.exp(-time * 2.2);
    const yaw = Math.sin(time * 0.45) * 0.2 + pointer.x * 0.22 + arrival * 2.4;
    const pitch = -0.22 + Math.sin(time * 0.33) * 0.08 + pointer.y * 0.16;
    const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    const aspect = canvas.width / canvas.height;
    const fit = Math.min(CAMERA / FOCAL / HALF_HEIGHT, (CAMERA / FOCAL / HALF_WIDTH) * aspect) * FOCAL / bleed;

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    turn = [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy];
    zoom = [fit / aspect, fit];
    gl.uniformMatrix3fv(uniforms.turn, false, turn);
    gl.uniform2fv(uniforms.zoom, zoom);
    gl.uniform1f(uniforms.time, time);
    pieces.forEach((piece, index) => {
      const loose = looseness(piece);
      const drift = piece.brokenAt === undefined ? 0 : (time - piece.brokenAt) * 0.35;
      gl.uniform1f(uniforms.loose, loose);
      gl.uniform3fv(uniforms.pivot, piece.pivot);
      gl.uniform3fv(uniforms.fling, piece.fling);
      gl.uniformMatrix3fv(uniforms.tumble, false, rotation(piece.axis, loose * (piece.spin + drift)));
      gl.drawElements(gl.TRIANGLES, ranges[index].count, gl.UNSIGNED_SHORT, ranges[index].start * 2);
    });
  };

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    const step = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    time += step;
    repair();
    const ease = 1 - Math.exp(-step * 4);
    pointer.x += (pointer.targetX - pointer.x) * ease;
    pointer.y += (pointer.targetY - pointer.y) * ease;
    draw();
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.targetY = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const under = (event: MouseEvent) => {
    const { left, top, width, height } = canvas.getBoundingClientRect();
    return pieceAt(((event.clientX - left) / width) * 2 - 1, 1 - ((event.clientY - top) / height) * 2);
  };
  const onHover = (event: PointerEvent) => {
    canvas.style.cursor = phase !== 'down' && under(event) >= 0 ? 'pointer' : '';
  };
  const onClick = (event: MouseEvent) => {
    const index = under(event);
    if (index >= 0) knockOut(index);
  };

  const resize = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * ratio;
    canvas.height = canvas.clientHeight * ratio;
    draw();
  });
  resize.observe(canvas);

  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    last = 0;
    if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
  });
  visibility.observe(canvas);
  if (!still) window.addEventListener('pointermove', onMove, { passive: true });
  if (onChange && !still) {
    canvas.addEventListener('pointermove', onHover);
    canvas.addEventListener('click', onClick);
  }

  return {
    /** Knocks out a few pieces that are still in place. */
    breakSome: () => {
      const inPlace = pieces.flatMap((piece, index) => (piece.brokenAt === undefined ? [index] : []));
      if (inPlace.length) knockOut(inPlace[Math.floor(Math.random() * inPlace.length)]);
    },
    destroy: () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointermove', onHover);
      canvas.removeEventListener('click', onClick);
    },
  };
};
