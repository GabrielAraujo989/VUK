import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, inject, signal, viewChild } from '@angular/core';
import { buildWolfMesh } from '../../brand/wolf-mesh';
import { WOLF_PATH, WOLF_VIEWBOX } from '../../brand/wolf-path';

const VERTEX = `
attribute vec3 position;
attribute vec3 normal;
uniform mat4 uModel;
uniform mat4 uProjection;
varying vec3 vNormal;
varying vec3 vLocalNormal;
varying vec3 vLocal;
varying vec3 vWorld;
void main() {
  vec4 world = uModel * vec4(position, 1.0);
  vNormal = mat3(uModel[0].xyz, uModel[1].xyz, uModel[2].xyz) * normal;
  vLocalNormal = normal;
  vLocal = position;
  vWorld = world.xyz;
  gl_Position = uProjection * world;
}`;

const FRAGMENT = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vLocalNormal;
varying vec3 vLocal;
varying vec3 vWorld;
uniform float uTurn;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(-vWorld);
  vec3 key = normalize(vec3(-0.5, 0.7, 0.8));
  vec3 fill = normalize(vec3(0.9, -0.3, 0.4));
  vec3 violet = vec3(0.55, 0.32, 0.96);
  vec3 hot = vec3(1.0, 0.18, 0.47);
  vec3 white = vec3(0.97, 0.95, 1.0);

  float face = step(0.95, abs(vLocalNormal.z));
  float height = clamp(vLocal.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 front = mix(hot, violet, smoothstep(0.0, 0.4, height));
  front = mix(front, white, smoothstep(0.35, 0.85, height));
  vec3 base = mix(vec3(0.22, 0.09, 0.45), front, face);

  float diffuse = max(dot(n, key), 0.0);
  float spec = pow(max(dot(reflect(-key, n), v), 0.0), 18.0);
  float glint = max(dot(n, fill), 0.0);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 2.0);
  float band = exp(-pow((vLocal.x * 0.8 + vLocal.y * 0.5 - uTurn * 2.2) * 3.0, 2.0));

  vec3 color = base * (0.5 + 0.6 * diffuse);
  color += hot * glint * 0.6 * (1.0 - face) + hot * rim * 0.35;
  color += vec3(spec * 0.6 * (1.0 - face * 0.5)) + white * band * face * 0.25;
  gl_FragColor = vec4(color, 1.0);
}`;

/** Lobo da VUK em 3D (WebGL), que acompanha o ponteiro. */
@Component({
  selector: 'app-wolf-3d',
  standalone: true,
  template: `
    @if (failed()) {
      <img src="brand/vuk-lobo-branco.svg" alt="Logo da VUK: cabeça de lobo" />
    } @else {
      <canvas #canvas role="img" aria-label="Logo da VUK em 3D: cabeça de lobo"></canvas>
    }
  `,
  styles: `
    :host { display: block; }
    canvas, img { display: block; width: 100%; height: 100%; object-fit: contain; }
    canvas { touch-action: pan-y; }
  `,
})
export class Wolf3dComponent implements AfterViewInit, OnDestroy {
  private canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private zone = inject(NgZone);
  private cleanup: () => void = () => {};

  readonly failed = signal(false);

  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => {
      try {
        this.start(this.canvasRef()!.nativeElement);
      } catch (error) {
        console.warn('Lobo 3D indisponível, mostrando a versão 2D.', error);
        queueMicrotask(() => this.zone.run(() => this.failed.set(true)));
      }
    });
  }

  ngOnDestroy() {
    this.cleanup();
  }

  private start(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl', { antialias: true });
    if (!gl) throw new Error('WebGL não disponível');

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) ?? 'shader inválido');
    }
    gl.useProgram(program);

    const mesh = buildWolfMesh(WOLF_PATH, WOLF_VIEWBOX);
    for (const [name, data] of [['position', mesh.positions], ['normal', mesh.normals]] as const) {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 0, 0);
    }
    gl.enable(gl.DEPTH_TEST);

    const uModel = gl.getUniformLocation(program, 'uModel');
    const uProjection = gl.getUniformLocation(program, 'uProjection');
    const uTurn = gl.getUniformLocation(program, 'uTurn');

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 0.05, y: -0.32 };
    const current = { x: 0.05, y: reduced ? target.y : -1.5 };
    let frame = 0;

    const draw = () => {
      const aspect = canvas.width / canvas.height || 1;
      const fov = Math.PI / 6;
      const f = 1 / Math.tan(fov / 2);
      const distance = (Math.max(2.25, 1.8 / aspect) * f) / 2;
      const near = 0.1, far = 30;
      const ca = Math.cos(current.x), sa = Math.sin(current.x);
      const cb = Math.cos(current.y), sb = Math.sin(current.y);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uModel, false, [cb, sa * sb, -ca * sb, 0, 0, ca, sa, 0, sb, -sa * cb, ca * cb, 0, 0, 0, -distance, 1]);
      gl.uniformMatrix4fv(uProjection, false, [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
      gl.uniform1f(uTurn, current.y + 0.32);
      gl.drawArrays(gl.TRIANGLES, 0, mesh.positions.length / 3);
    };

    // Só redesenha enquanto há movimento, para poupar bateria.
    const tick = () => {
      frame = 0;
      current.x += (target.x - current.x) * 0.07;
      current.y += (target.y - current.y) * 0.07;
      draw();
      if (Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.002) request();
    };
    const request = () => {
      frame ||= requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      draw();
    });
    resize.observe(canvas);

    const follow = (event: PointerEvent) => {
      target.y = (event.clientX / innerWidth - 0.65) * 1.1;
      target.x = (event.clientY / innerHeight - 0.4) * 0.45;
      request();
    };
    if (!reduced) {
      addEventListener('pointermove', follow, { passive: true });
      request();
    }

    const lost = () => this.zone.run(() => this.failed.set(true));
    canvas.addEventListener('webglcontextlost', lost);

    this.cleanup = () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener('pointermove', follow);
      canvas.removeEventListener('webglcontextlost', lost);
    };
  }
}
