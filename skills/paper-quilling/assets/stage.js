// stage.js: the table, the light of a window, the camera, the clock and the capture hook.
import * as T from './three.js';
import { world } from './quill.js';
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };
export const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;
/** 0, going up and down for ever. every: seconds of each swing */
export const sway = (t, every = 2, late = 0) => Math.sin((t / every + late) * Math.PI * 2);

/** act(t, studio) moves the paper for one pose. studio.shot = {x, y, zoom, lean: [a, b]}: what the camera looks at, how near, and how much it leans to see the sides of the paper. table: the colour of the card behind */
export async function run({ act, dur = 8, poses = 12, sounds = [], table = '#e8ecf5' }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || (Q.has('capture') ? '1080x1920' : '540x960')).split('x').map(Number), big = w > 700, A = 1.5;
  const r = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(w, h); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; document.body.appendChild(r.domElement);
  world.background = new T.Color(table); const card = new T.Mesh(new T.PlaneGeometry(60, 60), new T.MeshStandardMaterial({ color: table, roughness: 1 })); card.receiveShadow = true; world.add(card);
  const sky = new T.HemisphereLight('#ffffff', '#e2e7f6', 1.72), key = new T.DirectionalLight('#fff4e2', 2.05); sky.position.set(0, 0, 1); key.position.set(-5, 7, 15); key.castShadow = true; key.shadow.mapSize.set(big ? 4096 : 2048, big ? 4096 : 2048); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 9, bottom: -9, near: 1, far: 40 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.012; key.shadow.radius = 5; world.add(sky, key, key.target);
  const cam = new T.PerspectiveCamera(36, w / h, 0.5, 80), RT = new T.WebGLRenderTarget(w * (big ? 1 : A), h * (big ? 1 : A), { samples: 4, colorSpace: T.SRGBColorSpace }), screen = new T.Scene(), eye = new T.Camera(); screen.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, uniforms: { c: { value: RT.texture } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D c;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){vec3 v=texture2D(c,u).rgb;vec2 o=u-.5;v*=1.-.16*dot(o,o)*2.;v=pow(clamp(v,0.,1.),vec3(1./2.2));v+=(h(floor(u*900.))-.5)*.014;gl_FragColor=vec4(v,1.);}' }))); RT.texture.colorSpace = T.NoColorSpace; RT.texture.type = T.HalfFloatType;
  const studio = { shot: { x: 0, y: 0, zoom: 1, lean: [0.1, -0.16] } }; let t = 0, pose = -1, drawn = -2; const step = () => { const n = Math.floor(t * poses + 1e-4); if (n === pose) return 0; pose = n; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; act(pose / poses, studio); const { x, y, zoom, lean } = studio.shot, d = 6.4 / Math.tan(18 * Math.PI / 180) / zoom; const dx = d * Math.sin(lean[0]), dy = d * Math.sin(lean[1]), e = cam.projectionMatrix.elements; cam.updateProjectionMatrix(); cam.position.set(x + dx, y + dy, d); e[8] = -e[0] * dx / d; e[9] = -e[5] * dy / d; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); r.setRenderTarget(RT); r.render(world, cam); r.setRenderTarget(null); r.render(screen, eye); };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw(); window.__stage = { dur, poses, sounds, restart, advance: (x) => { t += x; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
