const VERTEX = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAGMENT = `#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uRes;
uniform float uTime;
uniform float uDpr;
uniform vec3 uPointer;
uniform vec4 uRipple;
uniform vec4 uFade;
uniform float uEvening;
uniform float uWipe;
uniform float uStretch;
uniform sampler2D uTex;
uniform vec2 uTexSize;
uniform vec2 uFocal;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.55;
  for (int i = 0; i < 3; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
  return v;
}

vec2 coverUv(vec2 uv) {
  float screen = uRes.x / uRes.y;
  float tex = uTexSize.x / uTexSize.y;
  vec2 scale = screen > tex ? vec2(1.0, tex / screen) : vec2(screen / tex, 1.0);
  return (uv - 0.5) * scale + 0.5 + (uFocal - 0.5) * (1.0 - scale);
}

void main() {
  vec2 px = gl_FragCoord.xy / uDpr;
  vec2 res = uRes;
  vec2 uv = gl_FragCoord.xy / (res * uDpr);
  vec2 p = px / 340.0;
  p.y *= mix(1.0, 0.55, uStretch);
  p += vec2(uTime * 0.012, -uTime * 0.008);

  float field = fbm(p * 1.15) + 0.35 * fbm(p * 2.4 + 3.0);

  vec2 pointer = vec2(uPointer.x, res.y - uPointer.y);
  float d = length(px - pointer);
  field += 0.22 * uPointer.z * exp(-d * d / 26000.0);

  vec2 rc = vec2(uRipple.x, res.y - uRipple.y);
  float rd = length(px - rc);
  float age = uRipple.z;
  if (age >= 0.0 && age < 3.0) {
    field += 0.09 * sin(rd * 0.045 - age * 7.0) * exp(-age * 1.3) * exp(-rd / 420.0) * smoothstep(age * 520.0 + 40.0, age * 520.0 - 80.0, rd);
  }

  float v = field * 11.0;
  float g = abs(fract(v - 0.5) - 0.5) / max(fwidth(v), 0.0001);
  float line = 1.0 - min(g, 1.0);
  float vMajor = field * 2.75;
  float gm = abs(fract(vMajor - 0.5) - 0.5) / max(fwidth(vMajor), 0.0001);
  float lineMajor = 1.0 - min(gm, 1.0);

  vec2 fp = vec2(px.x, res.y - px.y);
  float fx = smoothstep(uFade.x - 120.0, uFade.x + 40.0, fp.x) * (1.0 - smoothstep(uFade.z - 40.0, uFade.z + 160.0, fp.x));
  float fy = smoothstep(uFade.y - 80.0, uFade.y + 40.0, fp.y) * (1.0 - smoothstep(uFade.w - 40.0, uFade.w + 100.0, fp.y));
  float fade = 1.0 - 0.72 * fx * fy;

  vec3 chalk = vec3(0.953, 0.933, 0.894);
  vec3 teal = mix(vec3(0.31, 0.76, 0.72), vec3(0.38, 0.82, 0.76), uEvening);
  float aMinor = line * mix(0.13, 0.11, uEvening) * fade;
  float aMajor = lineMajor * mix(0.26, 0.3, uEvening) * fade;
  vec3 col = chalk * aMinor + teal * aMajor;
  float alpha = max(aMinor, aMajor);

  if (uWipe >= 0.0) {
    float n = 0.62 * uv.x + 0.38 * (1.0 - uv.y) * 0.4 + 0.3 * fbm(p * 0.9 + 7.0);
    float threshold = uWipe * 1.25 - 0.1;
    float keep = smoothstep(threshold - 0.015, threshold + 0.015, n);
    vec3 photo = texture(uTex, coverUv(vec2(uv.x, 1.0 - uv.y))).rgb;
    float edge = exp(-abs(n - threshold) * 90.0);
    float frontLines = line * smoothstep(0.18, 0.0, abs(n - threshold)) * 0.9;
    vec3 wipeCol = photo * keep;
    float wipeA = keep;
    vec3 lineCol = mix(chalk, teal, 0.5);
    col = wipeCol * (1.0 - frontLines) + lineCol * frontLines + col * (1.0 - wipeA) + lineCol * edge * 0.55;
    alpha = clamp(max(wipeA, max(frontLines, max(alpha, edge * 0.55))), 0.0, 1.0);
  }

  outColor = vec4(col, alpha);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log ?? "shader failed");
  }
  return shader;
}

type Uniforms = Record<
  | "uRes"
  | "uTime"
  | "uDpr"
  | "uPointer"
  | "uRipple"
  | "uFade"
  | "uEvening"
  | "uWipe"
  | "uStretch"
  | "uTex"
  | "uTexSize"
  | "uFocal",
  WebGLUniformLocation | null
>;

export class ContourField {
  private gl: WebGL2RenderingContext;
  private uniforms: Uniforms;
  private texture: WebGLTexture | null = null;
  private dpr = 1;
  private width = 1;
  private height = 1;
  private pointer = { x: -9999, y: -9999, strength: 0, target: 0 };
  private ripple = { x: 0, y: 0, start: -100 };
  private fadeRect = [0, 0, 0, 0];
  private wipe = -1;
  private texSize = [1536, 1024];
  private focal = [0.5, 0.5];
  evening = 0;
  stretch = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private dprCap: number,
  ) {
    const gl = canvas.getContext("webgl2", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) throw new Error("WebGL2 unavailable");
    this.gl = gl;
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(program) ?? "link failed");
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const names = [
      "uRes",
      "uTime",
      "uDpr",
      "uPointer",
      "uRipple",
      "uFade",
      "uEvening",
      "uWipe",
      "uStretch",
      "uTex",
      "uTexSize",
      "uFocal",
    ] as const;
    this.uniforms = Object.fromEntries(
      names.map((n) => [n, gl.getUniformLocation(program, n)]),
    ) as Uniforms;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([0, 0, 0, 0]),
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(this.uniforms.uTex, 0);
    this.resize();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, this.dprCap);
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  setFade(rect: DOMRect | null, origin: DOMRect) {
    this.fadeRect = rect
      ? [
          rect.left - origin.left,
          rect.top - origin.top,
          rect.right - origin.left,
          rect.bottom - origin.top,
        ]
      : [0, 0, 0, 0];
  }

  setPointer(x: number, y: number, active: boolean) {
    this.pointer.x = x;
    this.pointer.y = y;
    this.pointer.target = active ? 1 : 0;
  }

  rippleAt(x: number, y: number, time: number) {
    this.ripple = { x, y, start: time };
  }

  setImage(image: HTMLImageElement, focal: [number, number]) {
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    this.texSize = [image.naturalWidth || 1536, image.naturalHeight || 1024];
    this.focal = focal;
  }

  setWipe(progress: number) {
    this.wipe = progress;
  }

  render(time: number) {
    const gl = this.gl;
    const u = this.uniforms;
    this.pointer.strength += (this.pointer.target - this.pointer.strength) * 0.06;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.uRes, this.width, this.height);
    gl.uniform1f(u.uTime, time);
    gl.uniform1f(u.uDpr, this.dpr);
    gl.uniform3f(u.uPointer, this.pointer.x, this.pointer.y, this.pointer.strength);
    gl.uniform4f(u.uRipple, this.ripple.x, this.ripple.y, time - this.ripple.start, 0);
    gl.uniform4f(
      u.uFade,
      this.fadeRect[0]!,
      this.fadeRect[1]!,
      this.fadeRect[2]!,
      this.fadeRect[3]!,
    );
    gl.uniform1f(u.uEvening, this.evening);
    gl.uniform1f(u.uWipe, this.wipe);
    gl.uniform1f(u.uStretch, this.stretch);
    gl.uniform2f(u.uTexSize, this.texSize[0]!, this.texSize[1]!);
    gl.uniform2f(u.uFocal, this.focal[0]!, this.focal[1]!);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  dispose() {
    const ext = this.gl.getExtension("WEBGL_lose_context");
    ext?.loseContext();
  }
}
