import { rng } from './math';

/**
 * PAINTED LIGHT
 * The set is drawn with clean edges and then painted over: a small shader looks
 * for the calmest quarter around every point and lays that colour down as one
 * dab, which turns shapes into strokes without softening their edges. Then the
 * weave of the canvas, cool shadows and warm lights. Without WebGL the clean
 * drawing is simply shown as it is.
 */
const VERT = 'attribute vec2 p; varying vec2 uv; void main(){ uv = p*.5+.5; gl_Position = vec4(p,0.,1.); }';
const FRAG = `precision highp float;
uniform sampler2D src; uniform sampler2D weave; uniform vec2 px; uniform vec2 drift; uniform float grit; varying vec2 uv;
void main(){
  vec3 m0=vec3(0.),m1=m0,m2=m0,m3=m0,s0=m0,s1=m0,s2=m0,s3=m0; vec3 c;
  for(int j=0;j<4;j++) for(int i=0;i<4;i++){
    vec2 o=vec2(float(i),float(j))*px;
    c=texture2D(src,uv+o).rgb; m0+=c; s0+=c*c;
    c=texture2D(src,uv+vec2(-o.x,o.y)).rgb; m1+=c; s1+=c*c;
    c=texture2D(src,uv-o).rgb; m2+=c; s2+=c*c;
    c=texture2D(src,uv+vec2(o.x,-o.y)).rgb; m3+=c; s3+=c*c;
  }
  m0/=16.; m1/=16.; m2/=16.; m3/=16.;
  vec4 v=vec4(dot(abs(s0/16.-m0*m0),vec3(1.)),dot(abs(s1/16.-m1*m1),vec3(1.)),dot(abs(s2/16.-m2*m2),vec3(1.)),dot(abs(s3/16.-m3*m3),vec3(1.)));
  vec4 w=1./(1.+pow(v*900.,vec4(3.)));
  vec3 q=(m0*w.x+m1*w.y+m2*w.z+m3*w.w)/(w.x+w.y+w.z+w.w);
  float l=dot(q,vec3(.3,.59,.11));
  float b=texture2D(weave,uv*vec2(2.6,1.46)+drift).r-.5;
  q+=q*b*grit+vec3(.03,.024,.03)*b*grit;
  float dark=1.-smoothstep(0.,.42,l);
  q=mix(q,q*vec3(.94,.96,1.1)+vec3(.012,.009,.022),dark);
  q*=mix(vec3(1.),vec3(1.05,1.01,.94),smoothstep(.45,.95,l));
  gl_FragColor=vec4(q,1.);
}`;

/** Long bristle marks, grey, for the relief of the paint. */
function weave() {
  const n = 512; const e = document.createElement('canvas'); e.width = e.height = n;
  const c = e.getContext('2d')!; const r = rng(31);
  c.fillStyle = '#808080'; c.fillRect(0, 0, n, n); c.lineCap = 'round';
  for (let i = 0; i < 2600; i++) {
    const x = r() * n; const y = r() * n; const a = 0.35 + Math.sin(x * 0.012) * 0.5 + Math.cos(y * 0.0123) * 0.5 + (r() - 0.5) * 0.5; const l = 18 + r() * 60; const v = r() > 0.5 ? 255 : 0;
    c.strokeStyle = `rgba(${v},${v},${v},${0.03 + r() * 0.12})`; c.lineWidth = 1 + r() * 6;
    for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { if (x + ox < -80 || x + ox > n + 80 || y + oy < -80 || y + oy > n + 80) continue; c.beginPath(); c.moveTo(x + ox, y + oy); c.lineTo(x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); c.stroke(); }
  }
  return e;
}

export class PaintedLight {
  private gl: WebGLRenderingContext | null;
  private at: Record<string, WebGLUniformLocation | null> = {};
  constructor(readonly canvas: HTMLCanvasElement) {
    const gl = (this.gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true }));
    if (!gl) return;
    const make = (type: number, code: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { this.gl = null; return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    for (const u of ['src', 'weave', 'px', 'drift', 'grit']) this.at[u] = gl.getUniformLocation(prog, u);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const tex = (unit: number, wrap: number) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, wrap); };
    tex(1, gl.REPEAT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, weave());
    tex(0, gl.CLAMP_TO_EDGE);
    gl.uniform1i(this.at.src, 0); gl.uniform1i(this.at.weave, 1);
    canvas.addEventListener('webglcontextlost', () => { this.gl = null; });
  }
  /** Paints `src` onto the canvas. False when it could not, and the drawing itself has to be shown. */
  paint(src: HTMLCanvasElement, cam: { x: number; y: number; zoom: number }, dab = 1.25, grit = 0.3) {
    const gl = this.gl;
    if (!gl) return false;
    if (this.canvas.width !== src.width || this.canvas.height !== src.height) { this.canvas.width = src.width; this.canvas.height = src.height; gl.viewport(0, 0, src.width, src.height); }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    const k = (dab * src.width) / 1600;
    gl.uniform2f(this.at.px, k / src.width, k / src.height);
    // The paint is on the set, not on the lens.
    gl.uniform2f(this.at.drift, (cam.x - 800) * 0.0013, -(cam.y - 450) * 0.0013);
    gl.uniform1f(this.at.grit, grit);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  }
  dispose() { this.gl?.getExtension('WEBGL_lose_context')?.loseContext(); this.gl = null; }
}
