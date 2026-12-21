// Core game: rendering, chapter loading, entities, interaction, objectives, checkpoints, deaths.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Level, T } from './level.js';
import { mergeStaticEntities } from './dresser.js';
import { Player } from './player.js';
import { Enemy } from './enemy.js';
import { Input } from './input.js';
import { TouchControls, isTouchDevice } from './touch.js';
import { UI } from './ui.js';
import { AudioEngine } from './audio.js';
import { makeProp, makeDecal } from './props.js';
import { setAnisotropy, skyTexture, setTextureQuality } from './textures.js';
import { buildMascot } from '../mascots/models.js';
import { tickProps } from './props.js';
import { TapeDeck } from './tapedeck.js';
import { Cutscene } from './cutscene.js';
import { Jumpscare } from './jumpscare.js';
import { CUTSCENES } from '../chapters/cutscenes.js';
import { clamp, damp } from './util.js';
import { ExploreMap } from './map.js';
import { Hands, handAnimFor, handPoint, SHADOW_LAYER } from './hands.js';
import { buildToy, toyCount, toyCountAll, TOY_TOTAL, TOYS } from './collectibles.js';

// Per-quality budgets. Ultra: 4K textures, supersampled render (up to 3840px wide), ambient occlusion,
// SMAA, shadow-casting ceiling lights and more dynamic lights.
const QUALITY = {
  low: { pool: 3, flShadow: 0, ratio: 1, bloom: false, ao: false, aa: false, lampShadows: 0, volumetric: false },
  medium: { pool: 4, flShadow: 512, ratio: 1.2, bloom: false, ao: false, aa: false, lampShadows: 0, volumetric: false },
  high: { pool: 6, flShadow: 1024, ratio: 1.5, bloom: true, ao: false, aa: true, lampShadows: 0, volumetric: true },
  ultra: { pool: 8, flShadow: 2048, ratio: 2, bloom: true, ao: true, aa: true, lampShadows: 2, volumetric: true },
};
export function qualityOf(q) { return QUALITY[q] || QUALITY.high; }
// Storage can be blocked (sandboxed previews, strict privacy modes): never let it crash the game.
const memStore = {};
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return memStore[k] ?? null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { memStore[k] = v; } },
};
const SAVE_KEY = 'merrymoon-save-v1';
const SET_KEY = 'merrymoon-settings-v1';

const FXShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, fear: { value: 0 }, grain: { value: 0.028 }, hurt: { value: 0 }, cine: { value: 0 }, flash: { value: 0 }, dof: { value: 0 }, focus: { value: new THREE.Vector2(0.5, 0.5) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float time, fear, grain, hurt, cine, flash, dof; uniform vec2 focus; varying vec2 vUv;
    float rand(vec2 co){ return fract(sin(dot(co, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv; vec2 c = uv - 0.5;
      uv.x += sin(uv.y * 38.0 + time * 9.0) * 0.0018 * fear;
      float ab = 0.0012 + fear * 0.006 + hurt * 0.02;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + c * ab).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - c * ab).b;
      if (dof > 0.001) {
        // cheap rack-focus: blur grows away from the focus point (cinematics only)
        float r = dof * smoothstep(0.08, 0.55, distance(vUv, focus)) * 0.011;
        vec3 acc = col;
        for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398; acc += texture2D(tDiffuse, uv + vec2(cos(a), sin(a) * 1.6) * r).rgb; }
        col = acc / 9.0;
      }
      float v = smoothstep(0.9, 0.22, length(c) * (1.0 + fear * 0.5));
      col *= mix(0.28, 1.0, v);
      col = mix(col, col * vec3(1.25, 0.7, 0.7), clamp(fear * 0.5 + hurt, 0.0, 1.0));
      if (cine > 0.001) {
        // cinematic grade: cool lifted shadows, warm highlights, gentle S-curve, heavier vignette
        float l = dot(col, vec3(0.299, 0.587, 0.114));
        vec3 g = col + mix(vec3(-0.012, 0.006, 0.03), vec3(0.03, 0.008, -0.025), smoothstep(0.05, 0.6, l));
        g = mix(g, g * g * (3.0 - 2.0 * g), 0.35);
        g *= mix(0.55, 1.0, smoothstep(0.95, 0.3, length(c * vec2(1.0, 1.25))));
        col = mix(col, max(g, 0.0), cine);
      }
      col = mix(col, vec3(1.0, 0.97, 0.92), clamp(flash, 0.0, 1.0));
      col += (rand(uv * (time + 1.0)) - 0.5) * grain * (1.0 + fear + cine * 0.35);
      float scan = sin(vUv.y * 900.0) * 0.012 * (fear + hurt);
      gl_FragColor = vec4(max(col + scan, 0.0), 1.0);
    }`,
};

export class Game {
  constructor(chapters) {
    this.chapters = chapters;
    this.settings = Object.assign({ sens: 1, vol: 0.8, music: 0.7, bright: 1.15, res: 1, quality: isTouchDevice() ? 'medium' : 'high', difficulty: 'normal', voice: true, invert: false, vibrate: true }, safeParse(store.get(SET_KEY)));
    this.save = Object.assign({ unlocked: 1, current: 0, tapes: {}, journal: [], deaths: 0, playTime: 0, endings: {}, toys: {} }, safeParse(store.get(SAVE_KEY)));
    const r = (this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }));
    r.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    r.setSize(innerWidth, innerHeight);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    document.body.prepend(r.domElement);
    setAnisotropy(Math.min(16, r.capabilities.getMaxAnisotropy()));
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.05, 120);
    this.pmrem = new THREE.PMREMGenerator(r);
    this.envTex = this.pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.audio = new AudioEngine();
    this.input = new Input(r.domElement);
    if (isTouchDevice()) this.touchUI = new TouchControls(this);
    this.ui = new UI(this);
    this.tapedeck = new TapeDeck(this);
    this.player = new Player(this);
    this.map = new ExploreMap(this);
    this.hands = new Hands(this); // v1.6: first-person hands + shadow body
    this.makeProp = makeProp; // handy for debugging/tests
    this.lightPool = [];
    this.hemi = new THREE.HemisphereLight('#8090b0', '#201810', 0.12);
    this.moon = new THREE.DirectionalLight('#8fa6ff', 0);
    this.setupComposer();
    this.applySettings();
    this.state = 'menu';
    this.time = 0;
    this.clock = new THREE.Clock();
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 2.7;
    this.inventory = new Map();
    this.flags = {};
    // developer-menu toggles (session only, never saved): god, infinite, freeze, fps
    this.dev = { god: false, infinite: false, freeze: false, fps: false };
    this.enemies = [];
    this.entities = [];
    this.dynamicBoxes = [];
    this.timers = [];
    this.chasers = new Set();
    this.fear = 0; this.shake = 0; this.hurt = 0;
    this.input.onLockChange = (locked) => {
      if (!locked && this.state === 'playing' && !this.ui.modal) this.openPause();
      document.getElementById('clicktoplay').classList.add('hidden');
    };
    addEventListener('resize', () => this.resize());
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  // ---------------------------------------------------------------- settings / saves
  persist() { store.set(SAVE_KEY, JSON.stringify(this.save)); }
  persistSettings() { store.set(SET_KEY, JSON.stringify(this.settings)); }
  applySettings() {
    const s = this.settings;
    this.input.sensitivity = s.sens;
    this.input.invert = s.invert;
    this.audio.setVolume(s.vol); this.audio.setMusicVolume(s.music); this.audio.voiceOn = s.voice;
    this.renderer.toneMappingExposure = s.bright;
    const q = s.quality, Q = qualityOf(q);
    this.Q = Q;
    const fl = this.player.flashlight;
    fl.castShadow = Q.flShadow > 0;
    if (Q.flShadow) fl.shadow.mapSize.set(Q.flShadow, Q.flShadow);
    if (fl.shadow.map) { fl.shadow.map.dispose(); fl.shadow.map = null; }
    const baseRatio = q === 'ultra' ? Math.max(Math.min(devicePixelRatio, 2), Math.min(2, 3840 / innerWidth)) : Math.min(devicePixelRatio, Q.ratio);
    // v1.6.4: resolution scale (0.5x-2.0x) on top of the quality preset; below 1 renders fewer
    // pixels and upscales, for weaker phones. Capped so the canvas never exceeds ~5K wide.
    const res = Math.min(2, Math.max(0.5, +s.res || 1));
    this.ratio = Math.max(0.25, Math.min(baseRatio * res, 5120 / Math.max(1, innerWidth), 4));
    if (this.ratio !== this.renderer.getPixelRatio()) {
      this.renderer.setPixelRatio(this.ratio);
      if (this.composer) this.resize();
    }
    this.bloom.enabled = Q.bloom;
    this.gtao.enabled = Q.ao;
    this.smaa.enabled = Q.aa;
    this.setLightPool(Q.pool);
    // texture resolution is applied when a chapter is (re)built
    if (setTextureQuality(q) && this.state !== 'menu' && this.level) this.ui.toast('Texture detail changes on the next chapter load (Pause › Restart chapter).');
    if (this.level) this.level.setVolumetric(Q.volumetric);
    if (this.dust) this.dust.visible = Q.volumetric;
    this.resize();
  }

  setLightPool(n) {
    while (this.lightPool.length < n) {
      const l = new THREE.PointLight('#ffd9a0', 0, 16, 1.6);
      l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.002; l.shadow.camera.near = 0.2; l.shadow.camera.layers.enable(SHADOW_LAYER);
      this.lightPool.push(l); if (this.level) this.scene.add(l);
    }
    while (this.lightPool.length > n) { const l = this.lightPool.pop(); this.scene.remove(l); l.dispose(); }
    this.lampTimer = 0;
  }

  setupComposer() {
    const r = this.renderer;
    this.composer = new EffectComposer(r);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);
    this.gtao = new GTAOPass(this.scene, this.camera, innerWidth, innerHeight);
    this.gtao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.5, thickness: 1.2, scale: 1.2, samples: 16 });
    this.gtao.blendIntensity = 1;
    this.composer.addPass(this.gtao);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.55, 0.5, 0.82);
    this.composer.addPass(this.bloom);
    this.fx = new ShaderPass(FXShader);
    this.composer.addPass(this.fx);
    this.composer.addPass(new OutputPass());
    this.smaa = new SMAAPass(innerWidth * r.getPixelRatio(), innerHeight * r.getPixelRatio());
    this.composer.addPass(this.smaa);
  }

  resize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(innerWidth, innerHeight);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(innerWidth, innerHeight);
  }

  // ---------------------------------------------------------------- chapter loading
  clearWorld() {
    this.audio.stopAll();
    this.tapedeck && this.tapedeck.stop();
    this.stopPA();
    this.tapedeck && this.tapedeck.voice.stopAll();
    for (const e of this.enemies) e.dispose();
    this.enemies = []; this.entities = []; this.dynamicBoxes = []; this.timers = []; this.exiting = false;
    this.chasers.clear();
    if (this.level) {
      this.level.group.traverse((o) => { if (o.isMesh && o.geometry && o.geometry.userData.levelOwned) o.geometry.dispose(); }); // shared prop caches stay alive
    }
    while (this.scene.children.length) this.scene.remove(this.scene.children[0]);
    this.level = null;
  }

  async startChapter(idx, opts = {}) {
    this.state = 'loading';
    this.input.unlock();
    await this.ui.fade(1, 0.6);
    for (const id of ['menu', 'chapters', 'pause', 'death', 'ending', 'settings', 'controls', 'journal', 'mapscreen', 'extras', 'devlock', 'dev']) this.ui.show(id, false);
    this.ui.show('loading', true);
    await new Promise((r) => setTimeout(r, 30));
    this.clearWorld();
    const ch = this.chapters[idx];
    this.chIndex = idx;
    this.chapter = ch;
    this.save.current = idx;
    this.save.unlocked = Math.max(this.save.unlocked, idx + 1);
    this.persist();
    if (!opts.keepInventory) { this.inventory = new Map(); this.flags = {}; }
    this.chapterStart = performance.now();
    this.buildScene(ch);
    this.ui.show('loading', false);
    this.ui.show('hud', true);
    this.ui.clearSubs();
    this.updateTapeCount();
    this.state = 'playing';
    this.ui.titleCard(ch.id, ch.title, ch.subtitle);
    this.audio.startAmbience(ch.theme.music || {});
    // warm-up render to compile shaders before fading in
    this.renderer.compile(this.scene, this.camera);
    this.ui.fade(0, 2.2);
    this.input.lock();
    if (!this.input.locked) setTimeout(() => { if (!this.input.locked && this.state === 'playing') document.getElementById('clicktoplay').classList.remove('hidden'); }, 600);
    if (ch.intro) this.later(2.5, () => ch.intro(this));
  }

  buildScene(ch) {
    const th = ch.theme;
    const s = this.scene;
    s.background = th.ceiling === null ? skyTexture() : new THREE.Color(th.fog ? th.fog.color : '#000');
    s.fog = th.fog ? new THREE.FogExp2(th.fog.color, th.fog.density) : null;
    s.environment = this.envTex;
    s.environmentIntensity = th.envIntensity ?? 0.05;
    this.hemi.color.set(th.hemi?.[0] || '#8090b0'); this.hemi.groundColor.set(th.hemi?.[1] || '#201810'); this.hemi.intensity = th.hemi?.[2] ?? 0.12;
    s.add(this.hemi);
    this.moon.intensity = th.moon || 0;
    if (th.moon) { this.moon.position.set(-40, 60, -30); s.add(this.moon); s.add(this.moon.target); }
    for (const l of this.lightPool) { l.intensity = 0; s.add(l); }
    // floating dust motes around the player (High/Ultra)
    if (!this.dust) {
      const N = 700, pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 18; pos[i * 3 + 1] = Math.random() * 4; pos[i * 3 + 2] = (Math.random() - 0.5) * 18; }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const dc = document.createElement('canvas'); dc.width = dc.height = 32;
      const dx = dc.getContext('2d'), rg = dx.createRadialGradient(16, 16, 0, 16, 16, 16);
      rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); dx.fillStyle = rg; dx.fillRect(0, 0, 32, 32);
      this.dust = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.022, map: new THREE.CanvasTexture(dc), transparent: true, opacity: 0.22, depthWrite: false, color: '#fff3dc', blending: THREE.AdditiveBlending }));
      this.dust.frustumCulled = false;
    }
    this.dust.visible = !!(this.Q && this.Q.volumetric) && th.ceiling !== null;
    s.add(this.dust);
    this.player.attach(s);
    s.add(this.camera); // the hands ride on the camera
    const level = (this.level = new Level(this, ch).build());
    s.add(level.group);
    level.setVolumetric(!!(this.Q && this.Q.volumetric));
    // entities
    for (const e of level.entities) this.spawnEntity(e);
    if (th.moon) {
      const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(6, 32, 16), new THREE.MeshBasicMaterial({ color: '#f4f0dc', fog: false }));
      moonMesh.position.set(level.w * T / 2 - 120, 90, level.h * T / 2 - 100); s.add(moonMesh);
    }
    const sp = level.spawn || { x: 1, z: 1 };
    const c = level.center(sp.x, sp.z);
    this.player.place(c.x, c.z, ch.spawnYaw || 0);
    this.player.battery = Math.max(this.player.battery, ch.startBattery ?? 1);
    this.player.flashOn = true;
    this.checkpoint = { x: c.x, z: c.z, yaw: ch.spawnYaw || 0 };
    this.map.reset(level);
    this.hands.reset();
    this.objIdx = 0;
    if (ch.setup) ch.setup(this);
    mergeStaticEntities(this); // v1.4: fewer draw calls for static scenery
    this.refreshObjective();
    this.ui.setInventory(this.inventory, ch.itemNames || {});
    this.lampTimer = 0;
    this.ambientTimer = 10;
    this.paTimer = 40 + Math.random() * 20; this.paIdx = 0;
    this.heartTimer = 0;
  }

  // Places one map entity.
  spawnEntity(e) {
    const { def } = e;
    const lvl = this.level;
    const ent = { def, x: e.x, z: e.z, char: e.char, type: def.type, alive: true, id: def.id || `${def.type}_${e.x}_${e.z}` };
    const center = lvl.center(e.x, e.z);
    if (def.offset) { center.x += def.offset[0]; center.z += def.offset[1]; }
    ent.pos = center;
    const wallMount = (obj, depth, prefer) => {
      const wd = lvl.wallDir(e.x, e.z, prefer);
      if (wd < 0) return false;
      const [dx, dz] = lvl.dirVec(wd);
      obj.position.set(center.x + dx * (T / 2 - depth / 2 - 0.03), 0, center.z + dz * (T / 2 - depth / 2 - 0.03));
      obj.rotation.y = Math.atan2(-dx, -dz);
      ent.facing = [-dx, -dz];
      return true;
    };
    const faceIdx = def.face != null ? 'NESW'.indexOf(def.face) : undefined;
    let obj = null, solid = null;
    switch (def.type) {
      case 'enemy': {
        const en = new Enemy(this, def, { x: e.x, z: e.z });
        this.enemies.push(en);
        ent.enemy = en;
        this.entities.push(ent);
        return ent;
      }
      case 'trigger':
        ent.radius = def.radius || T * 0.75;
        this.entities.push(ent);
        return ent;
      case 'exit': {
        // A visible doorway with a sign; walk into it or press E on it.
        ent.radius = def.radius || T * 1.1;
        const { obj: door } = makeProp('exitDoorway', { sign: def.sign || 'EXIT', lift: !!def.lift });
        if (!wallMount(door, 0.25, faceIdx)) door.position.copy(center);
        lvl.group.add(door);
        ent.obj = door; ent.interact = true; this.markInteract(ent, door);
        this.entities.push(ent);
        return ent;
      }
      case 'decal': {
        const d = makeDecal(def.decal, def.a, def.b);
        const wd = lvl.wallDir(e.x, e.z, faceIdx);
        const [dx, dz] = lvl.dirVec(wd < 0 ? 0 : wd);
        d.position.set(center.x + dx * (T / 2 - 0.02), def.y || 1.8, center.z + dz * (T / 2 - 0.02));
        d.rotation.y = Math.atan2(-dx, -dz);
        lvl.group.add(d);
        ent.obj = d;
        if (def.read) { ent.interact = true; this.markInteract(ent, d); }
        this.entities.push(ent);
        return ent;
      }
      case 'locker': ({ obj, solid } = makeProp(def.prop || 'locker')); break;
      case 'battery': ({ obj } = makeProp('battery')); break;
      case 'item': ({ obj } = makeProp(def.prop || 'fuse', def.propOpts || {})); break;
      case 'note': ({ obj } = makeProp(def.prop || 'note')); break;
      case 'tape': ({ obj } = makeProp('tape')); break;
      case 'toy':
        if (this.save.toys[def.toyId]) return null; // already found (any playthrough)
        obj = buildToy(def.kind, def.color); break;
      case 'prop': case 'use': case 'keypad': {
        ({ obj, solid } = makeProp(def.type === 'keypad' ? 'keypad' : def.prop, def.opts || {}, lvl.rnd));
        break;
      }
      default: console.warn('unknown entity', def); return null;
    }
    ent.obj = obj;
    obj.position.copy(center);
    const mounted = def.wall !== false && (def.type === 'locker' || def.type === 'keypad' || def.wall || (solid && def.type !== 'item'))
      ? wallMount(obj, solid ? solid[1] : 0.1, faceIdx) : false;
    if (!mounted && def.yaw != null) obj.rotation.y = def.yaw;
    if (!mounted && def.yaw == null && ent.type === 'use' && faceIdx != null) obj.rotation.y = [Math.PI, -Math.PI / 2, 0, Math.PI / 2][faceIdx];
    const pickup = ['battery', 'item', 'note', 'tape', 'toy'].includes(def.type);
    if (def.table || (pickup && def.table !== false && def.type !== 'note' && lvl.rnd() < 0.55)) {
      const t = makeProp('crate', { size: 0.75 }).obj;
      t.position.set(center.x, 0, center.z); t.rotation.y = lvl.rnd() * 6;
      lvl.group.add(t);
      lvl.addBox(e.x, e.z, { minX: center.x - 0.4, maxX: center.x + 0.4, minZ: center.z - 0.4, maxZ: center.z + 0.4 });
      obj.position.y = 0.76;
    }
    if (def.y != null) obj.position.y = def.y;
    if (solid && def.solid !== false) {
      const rotated = Math.abs(Math.sin(obj.rotation.y)) > 0.5;
      const hw = (rotated ? solid[1] : solid[0]) / 2, hd = (rotated ? solid[0] : solid[1]) / 2;
      ent.box = { minX: obj.position.x - hw, maxX: obj.position.x + hw, minZ: obj.position.z - hd, maxZ: obj.position.z + hd };
      lvl.addBox(e.x, e.z, ent.box);
    }
    if (def.type === 'locker') {
      const f = ent.facing || [0, 1];
      ent.hidePos = obj.position.clone();
      ent.front = new THREE.Vector3(obj.position.x + f[0] * 1.1, 0, obj.position.z + f[1] * 1.1);
      ent.yaw = Math.atan2(-f[0], -f[1]);
    }
    if (pickup) {
      ent.pickup = true;
      ent.baseY = obj.position.y;
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkleTex(), color: def.type === 'tape' ? '#ff6060' : def.type === 'note' ? '#fff4d0' : def.type === 'toy' ? '#ff9ad8' : '#ffe080', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6 }));
      spr.scale.setScalar(0.45); spr.position.y = 0.25; obj.add(spr); ent.sparkle = spr;
    }
    if (def.type !== 'prop' || def.interact) { ent.interact = true; this.markInteract(ent, obj); }
    lvl.group.add(obj);
    if (obj.userData.mascot) ent.mascot = obj.userData.mascot;
    if (obj.userData.spin) (lvl.spinners || (lvl.spinners = [])).push(obj.userData.spin);
    this.entities.push(ent);
    if (def.init) def.init(this, ent);
    return ent;
  }

  markInteract(ent, obj) { obj.traverse((o) => { o.userData.ent = ent; }); }

  getEnt(id) { return this.entities.find((e) => e.id === id); }
  getEnemy(id) { return this.enemies.find((e) => e.id === id); }
  door(id) { return this.level.doors.find((d) => d.id === id); }

  // ---------------------------------------------------------------- inventory / flags / objectives
  give(item, n = 1) { this.inventory.set(item, (this.inventory.get(item) || 0) + n); this.ui.setInventory(this.inventory, this.chapter.itemNames || {}); }
  take(item, n = 1) { this.inventory.set(item, Math.max(0, (this.inventory.get(item) || 0) - n)); this.ui.setInventory(this.inventory, this.chapter.itemNames || {}); }
  has(item, n = 1) { return (this.inventory.get(item) || 0) >= n; }
  count(item) { return this.inventory.get(item) || 0; }
  flag(k, v = true) { this.flags[k] = v; }

  refreshObjective() {
    const o = this.chapter.objectives[this.objIdx];
    if (!o) { this.ui.setObjective(''); return; }
    this.ui.setObjective(typeof o.text === 'function' ? o.text(this) : o.text);
    this.objText = typeof o.text === 'function' ? o.text(this) : o.text;
  }

  checkObjectives() {
    const objs = this.chapter.objectives;
    let o = objs[this.objIdx];
    let guard = 0;
    while (o && o.done(this) && guard++ < 10) {
      if (o.onDone) o.onDone(this);
      this.objIdx++;
      this.setCheckpoint();
      const next = objs[this.objIdx];
      if (next) { this.audio.objective(); if (next.onStart) next.onStart(this); }
      this.refreshObjective();
      o = next;
    }
    if (o && typeof o.text === 'function') {
      const t = o.text(this);
      if (t !== this.objText) { this.objText = t; document.getElementById('objective').innerHTML = `<span class="obj-label">OBJECTIVE</span>${t}`; }
    }
  }

  setCheckpoint(pos) {
    const p = pos || this.player.pos;
    this.checkpoint = { x: p.x, z: p.z, yaw: this.player.yaw };
  }

  // cut the PA off (tape started, caught, chapter change, respawn)
  stopPA() {
    this.paToken = (this.paToken || 0) + 1;
    if (this.paHandle) { this.paHandle.stop(); this.paHandle = null; if (this.ui.subCur && this.ui.subCur.speaker === 'PA') this.ui.clearSubs(); }
  }

  later(sec, fn) { this.timers.push({ t: sec, fn }); }

  say(text, speaker, voice) { this.ui.say(text, speaker, null, voice ? (typeof voice === 'object' ? voice : { pitch: 1.6, rate: 0.9 }) : null); }

  // ---------------------------------------------------------------- world interaction
  openDoor(d, fromPos, slam = false) {
    if (d.open) return;
    d.open = true; d.slam = slam;
    // swing away from the opener
    const c = d.center;
    d.swing = d.alongX ? (fromPos.z < c.z ? -1 : 1) : (fromPos.x < c.x ? 1 : -1);
    if (d.style === 'shutter') { this.audio.metalClank(c, 0.4); this.audio.burst(c, 400, 2.0, 0.3, 'lowpass'); }
    else this.audio.door(c, slam);
    if (slam) { this.emitNoise(c, 8, 'door'); if (fromPos && Math.hypot(fromPos.x - c.x, fromPos.z - c.z) < 14) this.vibrate(70); }
  }
  closeDoor(d) { if (!d.open) return; d.open = false; this.audio.door(d.center, false); }
  unlockDoor(id, open = false) {
    const d = typeof id === 'string' ? this.door(id) : id;
    if (!d) return;
    d.unlocked = true; d.lock = null;
    if (open) this.openDoor(d, this.player.pos);
  }

  emitNoise(pos, radius, kind) {
    const n = { pos: pos.clone ? pos.clone() : new THREE.Vector3(pos.x, 0, pos.z), radius, kind };
    for (const e of this.enemies) e.hear(n);
  }

  collideDynamic(pos, r) {
    for (const b of this.dynamicBoxes) {
      const cx = clamp(pos.x, b.minX, b.maxX), cz = clamp(pos.z, b.minZ, b.maxZ);
      const dx = pos.x - cx, dz = pos.z - cz, d2 = dx * dx + dz * dz;
      if (d2 < r * r && d2 > 1e-8) { const d = Math.sqrt(d2); pos.x += dx / d * (r - d); pos.z += dz / d * (r - d); }
    }
  }

  onChaseStart(en) {
    en.chasing = true;
    if (!this.chasers.size) { this.audio.stinger(0.5); this.audio.setChase(true); this.shake = 0.4; this.vibrate([60, 90, 60]); }
    this.chasers.add(en);
  }
  onChaseEnd(en) {
    en.chasing = false;
    this.chasers.delete(en);
    if (!this.chasers.size) this.audio.setChase(false);
  }

  // what the crosshair points at
  scanInteract() {
    const rc = this.raycaster;
    rc.setFromCamera(new THREE.Vector2(0, 0), this.camera);
    const targets = [];
    for (const e of this.entities) if (e.interact && e.alive && e.obj && e.obj.visible) targets.push(e.obj);
    for (const d of this.level.doors) targets.push(d.panel);
    const walls = this.level.group.children.filter((c) => c.isMesh && c.geometry.type === 'BufferGeometry' && !c.userData.decor);
    const hits = rc.intersectObjects([...targets, ...walls], true);
    for (const h of hits) {
      let o = h.object;
      if (o.userData.door) return { door: o.userData.door, dist: h.distance };
      if (o.userData.ent) return { ent: o.userData.ent, dist: h.distance };
      if (walls.includes(o)) return null;
    }
    // generous fallback: nearby pickups slightly off-centre
    const fwd = new THREE.Vector3(); this.camera.getWorldDirection(fwd);
    let best = null, bestScore = 0.93;
    for (const e of this.entities) {
      if (!e.pickup || !e.alive || !e.obj) continue;
      const wp = e.obj.getWorldPosition(new THREE.Vector3());
      const v = wp.sub(this.camera.position); const d = v.length();
      if (d > 2.4) continue;
      const s = v.normalize().dot(fwd);
      if (s > bestScore) { bestScore = s; best = e; }
    }
    return best ? { ent: best } : null;
  }

  describe(target) {
    const p = this.player;
    if (target.door) {
      const d = target.door;
      if (d.lock && !d.unlocked) {
        if (d.lock.startsWith && this.has(d.lock)) return { text: `<kbd>E</kbd>Unlock with ${this.itemName(d.lock)}` };
        return { text: d.def.lockedPrompt || (d.style === 'shutter' ? 'Sealed' : 'Locked'), disabled: true };
      }
      return { text: `<kbd>E</kbd>${d.open ? 'Close' : 'Open'} ${d.style === 'shutter' ? 'shutter' : 'door'}` };
    }
    const e = target.ent, def = e.def;
    switch (e.type) {
      case 'locker': return { text: '<kbd>E</kbd>Hide' };
      case 'exit': {
        if (!e.alive) return null;
        const ok = def.when ? def.when(this) : true;
        return ok ? { text: `<kbd>E</kbd>${def.prompt || 'Go through'}` } : { text: def.blocked || 'Not yet — finish your objective first', disabled: true };
      }
      case 'battery': return { text: '<kbd>E</kbd>Take battery' };
      case 'item': return { text: `<kbd>E</kbd>Take ${def.name || this.itemName(def.item)}` };
      case 'note': return { text: `<kbd>E</kbd>Read “${def.title}”` };
      case 'tape': return { text: `<kbd>E</kbd>Play tape “${def.title}”` };
      case 'toy': return { text: `<kbd>E</kbd>Pick up lost toy “${def.name}”` };
      case 'decal': return { text: `<kbd>E</kbd>Read` };
      case 'keypad': return { text: def.done ? 'Unlocked' : '<kbd>E</kbd>Use keypad', disabled: !!def.done };
      case 'use': case 'prop': {
        if (e.used && !def.repeat) return def.usedText ? { text: def.usedText, disabled: true } : null;
        const why = def.canUse ? def.canUse(this, e) : true;
        if (why !== true) return { text: why || '…', disabled: true };
        const pr = typeof def.prompt === 'function' ? def.prompt(this, e) : def.prompt;
        return { text: `<kbd>E</kbd>${pr || 'Use'}`, hold: def.hold || 0 };
      }
    }
    return null;
  }

  itemName(id) { return (this.chapter.itemNames || {})[id] || id; }

  // Leaving a chapter: final. Mascots stop, nothing can catch you, and the next chapter always loads.
  fireExit(e) {
    if (!e.alive || this.exiting) return;
    e.alive = false;
    this.exiting = true;
    for (const en of this.enemies) en.deactivate();
    this.audio.setChase(false);
    if (e.def.fn) e.def.fn(this, e); else this.completeChapter();
    this.later(6, () => { if (this.exiting && this.state === 'playing') this.completeChapter(); });
  }

  activate(target) {
    const p = this.player, a = this.audio;
    if (target.ent && target.ent.type === 'exit') {
      const ok = target.ent.def.when ? target.ent.def.when(this) : true;
      if (ok) { this.hands.play('push', { point: handPoint(target.ent.obj) }); this.fireExit(target.ent); }
      return;
    }
    if (target.door) {
      const d = target.door;
      if (d.lock && !d.unlocked) {
        this.hands.play(this.has(d.lock) ? 'push' : 'rattle', { point: d.center });
        if (this.has(d.lock)) { const key = d.lock; this.unlockDoor(d); a.metalClank(d.center, 0.2); this.ui.toast(`Unlocked with ${this.itemName(key)}`); if (d.def.consume) this.take(key); if (d.def.onUnlock) d.def.onUnlock(this, d); this.openDoor(d, p.pos); }
        else { a.locked(); this.ui.toast(d.def.lockedHint || 'It won\'t budge.'); if (d.def.onLocked) d.def.onLocked(this, d); }
        return;
      }
      this.hands.play('push', { point: d.center });
      if (d.open) this.closeDoor(d); else { this.openDoor(d, p.pos); if (d.def.onOpen) d.def.onOpen(this, d); }
      this.emitNoise(d.center, 4, 'door');
      return;
    }
    const e = target.ent, def = e.def;
    switch (e.type) {
      case 'locker': this.hands.play('hide', { point: handPoint(e.obj) }); this.hide(e); break;
      case 'battery':
        p.battery = Math.min(1, p.battery + 0.55); a.pickup(); this.ui.toast('Battery +55%'); this.grabEnt(e); break;
      case 'item':
        this.give(def.item); a.pickup(); this.ui.toast(`Picked up ${def.name || this.itemName(def.item)}`); this.grabEnt(e);
        if (def.onPickup) def.onPickup(this, e);
        break;
      case 'note': case 'decal':
        a.paper(); this.readNote(def, e);
        if (def.consume !== false && e.type === 'note') { e.obj.visible = !def.hideOnRead; }
        if (def.onRead) def.onRead(this, e);
        break;
      case 'tape':
        a.pickup(); this.playTape(def, e); this.grabEnt(e, 'tape'); break;
      case 'toy': {
        this.save.toys[def.toyId] = true; this.persist();
        a.pickup(); a.squeak(null, 0.1); this.later(0.16, () => this.audio.squeak(null, 0.08));
        this.vibrate([20, 40, 20]);
        const n = toyCount(this.save, this.chapter.id), tot = (TOYS[this.chapter.id] || []).length;
        this.ui.toast(`Lost Toy ${n}/${tot}: ${def.name}`, 5, def.tag);
        this.grabEnt(e);
        break;
      }
      case 'keypad':
        this.hands.play('press', { point: handPoint(e.obj) });
        this.afterHands(0.3, () => this.ui.openKeypad((v) => {
          if (v === String(def.code)) { def.done = true; if (def.door) this.unlockDoor(def.door, true); if (def.onSuccess) def.onSuccess(this, e); return true; }
          this.emitNoise(e.obj.position, 5, 'beep');
          return false;
        }, String(def.code).length, def.hint || ''));
        break;
      case 'use': case 'prop': {
        const kind = handAnimFor(def, typeof def.prompt === 'function' ? def.prompt(this, e) : def.prompt);
        if (!def.hold && e.obj) this.hands.play(kind, { point: handPoint(e.obj) });
        if (def.noise) this.emitNoise(e.obj.position, def.noise, 'use');
        e.used = true;
        if (def.onUse) def.onUse(this, e);
        break;
      }
    }
  }

  // v1.6: pickups fly into the left hand instead of vanishing.
  grabEnt(e, kind = 'grab') {
    const obj = e.obj, point = obj ? obj.getWorldPosition(new THREE.Vector3()) : null;
    if (obj) obj.updateMatrixWorld(true);
    this.removeEnt(e);
    if (obj && point) this.hands.play(kind, { point, obj });
  }

  // Runs fn once the hand animation has had `sec` to play (immediately for test bots).
  afterHands(sec, fn) {
    if (this.instantUI) { fn(); return; }
    this.player.busy = sec + 0.1;
    this.later(sec, () => { if (this.state === 'playing' && !this.exiting) fn(); });
  }

  removeEnt(e) {
    e.alive = false;
    if (e.obj) e.obj.parent && e.obj.parent.remove(e.obj);
    if (e.box) { const arr = this.level.staticBoxes.get(this.level.key(e.x, e.z)); if (arr) { const i = arr.indexOf(e.box); if (i >= 0) arr.splice(i, 1); } }
  }

  readNote(def, e) {
    this.addJournal({ kind: 'note', title: def.title, text: def.text });
    const open = () => this.ui.openNote(def.title, typeof def.text === 'function' ? def.text(this) : def.text, 'note');
    if (e && e.type === 'note' && e.obj) { this.hands.play('read', { point: e.obj.getWorldPosition(new THREE.Vector3()) }); this.afterHands(0.55, open); }
    else open();
  }

  playTape(def, e) {
    const id = `${this.chapter.id}:${def.title}`;
    this.save.tapes[id] = true; this.persist(); this.updateTapeCount();
    this.addJournal({ kind: 'tape', title: def.title, text: def.text });
    if (def.onPlay) def.onPlay(this, e);
    this.afterHands(1.15, () => this.openTape(this.chapter.id, def.title, def.text, def.voice));
  }

  // Real recorded audio through the cassette deck when available; otherwise the transcript (+ browser speech).
  openTape(chId, title, text, voice, fromJournal = false) {
    const id = `tape:${chId}:${title}`;
    if (this.settings.voice !== false && this.tapedeck.available(id)) {
      this.tapedeck.play(id, title, text, { fromJournal }).then((ok) => { if (!ok) this.tapeFallback(title, text, voice, fromJournal); });
    } else this.tapeFallback(title, text, voice, fromJournal);
  }

  tapeFallback(title, text, voice, fromJournal) {
    if (fromJournal) { this.ui.openNote(title, text, 'tape'); this.journalNote = true; return; }
    this.ui.openNote(title, text, 'tape');
    this.audio.burst(null, 3000, 0.4, 0.05, 'highpass');
    if (this.settings.voice) this.audio.speak(text.replace(/\[.*?\]/g, '').replace(/^[A-Z .]+:/gm, ''), voice || { pitch: 0.85, rate: 0.95 });
  }

  addJournal(entry) {
    if (!this.save.journal.find((j) => j.title === entry.title)) { this.save.journal.push({ ...entry, text: typeof entry.text === 'function' ? entry.text(this) : entry.text, ch: this.chapter.id }); this.persist(); }
  }

  updateTapeCount() {
    const total = this.chapters.reduce((n, c) => n + Object.values(c.legend || {}).filter((d) => d.type === 'tape').length + (c.lore || []).filter((d) => d.type === 'tape').length, 0);
    const got = Object.keys(this.save.tapes).length;
    document.getElementById('tapes').textContent = `TAPES ${got}/${total}`;
    this.totalTapes = total;
  }

  hide(locker) {
    const p = this.player;
    if (p.hidden) return;
    p.hidden = locker;
    p.preHide = p.pos.clone();
    p.pos.set(locker.hidePos.x, 0, locker.hidePos.z);
    p.yaw = locker.yaw; p.pitch = 0;
    p.eye = 1.55;
    this.audio.creak(locker.hidePos, 0.25);
    this.audio.metalClank(locker.hidePos, 0.1);
    this.ui.show('hideoverlay', true);
    if (locker.obj.userData.door) locker.obj.userData.door.visible = false;
  }
  unhide() {
    const p = this.player, l = p.hidden;
    if (!l) return;
    p.hidden = null;
    p.pos.copy(l.front);
    this.level.collide(p.pos, p.radius);
    this.audio.creak(l.hidePos, 0.25);
    this.ui.show('hideoverlay', false);
    if (l.obj.userData.door) l.obj.userData.door.visible = true;
  }

  // ---------------------------------------------------------------- death & respawn
  caught(enemy, pulledOut = false) {
    if (this.state !== 'playing' || ((this.flags.godMode || this.dev.god) && !this.dev.forceCatch) || this.exiting) return;
    this.state = 'jumpscare';
    this.save.deaths++; this.persist();
    this.vibrate([250, 60, 400]);
    const p = this.player;
    if (p.hidden) { p.hidden = null; this.ui.show('hideoverlay', false); }
    this.ui.prompt(null);
    this.audio.setChase(false);
    this.stopPA();
    if (this.tapedeck.cur) this.tapedeck.stop();
    this.ui.clearSubs();
    document.getElementById('hud').classList.add('cinematic');
    this.jump = { enemy, t: 0, seq: new Jumpscare(this, enemy) };
    this.jump.text = pulledOut ? `${enemy.cfg.name} saw where you hid.` : (this.chapter.deathLines || DEATH_LINES)[Math.floor(Math.random() * (this.chapter.deathLines || DEATH_LINES).length)];
  }

  updateJumpscare(dt) {
    const j = this.jump;
    j.t += dt;
    if (j.seq.update(dt) && !j.faded) {
      j.faded = true;
      // hard cut to black: no fade-out, just gone
      this.ui.fade(1, 0.01);
      this.audio.thud(null, 0.9);
      setTimeout(() => {
        if (this.jump !== j) return;
        j.seq.restore();
        document.getElementById('hud').classList.remove('cinematic');
        j.enemy.syncRoot();
        if (this.dev.afterScare) { const f = this.dev.afterScare; this.dev.afterScare = null; f(); return; }
        this.state = 'dead';
        this.input.unlock();
        document.getElementById('deathtext').textContent = j.text;
        this.ui.show('death', true);
        this.ui.show('hud', false);
        this.ui.fade(0, 0.6);
      }, 650);
    }
  }

  async respawn() {
    this.ui.show('death', false);
    await this.ui.fade(1, 0.2);
    const p = this.player, c = this.checkpoint;
    p.place(c.x, c.z, c.yaw);
    p.stamina = 1;
    p.battery = Math.max(p.battery, 0.3);
    this.shake = 0; this.hurt = 0; this.fear = 0;
    this.chasers.clear(); this.audio.setChase(false);
    // nothing said before the death carries over into the retry
    this.stopPA(); this.ui.clearSubs(); this.paTimer = Math.max(this.paTimer, 30);
    for (const e of this.enemies) { e.chasing = false; e.reset(e.respawnTile); }
    if (this.chapter.onRespawn) this.chapter.onRespawn(this);
    // push enemies that start too close away from the player
    for (const e of this.enemies) if (e.active && e.pos.distanceTo(p.pos) < 12 && e.cfg.behavior !== 'statue') e.relocateFar = true;
    for (const e of this.enemies) if (e.relocateFar) { e.relocateFar = false; e.reset(); }
    this.ui.show('hud', true);
    this.state = 'playing';
    this.input.lock();
    this.ui.fade(0, 1);
  }

  // ---------------------------------------------------------------- cutscenes
  // Plays the cutscene that leads into chapter `idx` (if any), then starts the chapter.
  async startChapterWithCutscene(idx) {
    const cs = CUTSCENES.find((c) => c.before === idx);
    if (cs && this.settings.cutscenes !== false) {
      try { await this.playCutscene(cs); } catch (e) { console.error('cutscene failed', e); }
    }
    return this.startChapter(idx);
  }

  async playCutscene(def) {
    this.state = 'loading';
    this.input.unlock();
    await this.ui.fade(1, 0.6);
    for (const id of ['menu', 'chapters', 'pause', 'death', 'ending', 'settings', 'controls', 'journal', 'mapscreen', 'extras', 'devlock', 'dev']) this.ui.show(id, false);
    this.clearWorld();
    const base = this.chapters[def.theme - 1];
    const ch = {
      id: 100 + def.theme, title: def.title || '', map: def.map, legend: def.legend || {}, objectives: [], cutscene: true,
      theme: { ...base.theme, decorDensity: 0, furnishDensity: 0.07, dress: null, decalDensity: 0.05, lampColor: def.lampColor || base.theme.lampColor, ...(def.themeOverride || {}) },
    };
    const prevChapter = this.chapter;
    this.chapter = ch;
    this.buildScene(ch);
    const cs = (this.cutscene = new Cutscene(this, def));
    await Promise.race([cs.voiceReady, new Promise((r) => setTimeout(r, 4000))]);
    this.renderer.compile(this.scene, this.camera);
    this.ui.show('hud', true);
    document.getElementById('hud').classList.add('cinematic');
    document.getElementById('letterbox').classList.add('on');
    // chapter card over black, then the picture fades up (Cutscene handles the fade at t = 0)
    cs.card(def.title || '', def.kicker || '', cs.lead + 0.6);
    const title = document.getElementById('cstitle'); title.textContent = def.stamp || '';
    document.getElementById('csskip').classList.remove('hidden');
    this.audio.startAmbience(ch.theme.music || {});
    this.state = 'cutscene';
    await cs.done;
    this.state = 'loading';
    cs.dispose();
    this.cutscene = null;
    document.getElementById('hud').classList.remove('cinematic');
    document.getElementById('letterbox').classList.remove('on');
    document.getElementById('csskip').classList.add('hidden');
    title.classList.remove('on');
    this.chapter = prevChapter;
  }

  // ---------------------------------------------------------------- chapter end
  async completeChapter() {
    if (this.state !== 'playing') return;
    this.state = 'loading';
    this.save.playTime += (performance.now() - this.chapterStart) / 1000;
    this.audio.setChase(false);
    await this.ui.fade(1, 1.5);
    const next = this.chIndex + 1;
    if (next < this.chapters.length) {
      this.save.unlocked = Math.max(this.save.unlocked, next + 1);
      this.persist();
      this.startChapterWithCutscene(next);
    }
  }

  ending(kind, title, text) {
    this.state = 'ending';
    this.save.playTime += (performance.now() - this.chapterStart) / 1000;
    this.save.endings[kind] = true;
    this.persist();
    this.audio.stopAll();
    this.audio.stopAmbience();
    this.input.unlock();
    this.ui.show('hud', false);
    const mins = Math.round(this.save.playTime / 60);
    const tapes = Object.keys(this.save.tapes).length;
    document.getElementById('endtitle').textContent = title;
    document.getElementById('credits').textContent = `${text}\n\n— — —\n\nTotal play time: ${mins} min\nTapes recovered: ${tapes} / ${this.totalTapes}\nLost Toys found: ${toyCountAll(this.save)} / ${TOY_TOTAL}\nTimes caught: ${this.save.deaths}\nEndings seen: ${Object.keys(this.save.endings).length} / 2\n\nMERRYMOON AFTER HOURS\nAn original mascot horror story.\nAll characters, models, textures, music and sounds\nwere generated procedurally in code.\nCharacter voices generated with ElevenLabs (eleven_v4).\nPA and radio voices synthesized with Piper TTS (LibriTTS-R voice, CC BY 4.0).\n\nThank you for playing.`;
    this.ui.fade(0, 2);
    this.ui.show('ending', true);
  }

  // ---------------------------------------------------------------- pause
  setPaused(on, modal = false) {
    if (on) { this.prevState = this.state === 'paused' ? this.prevState : this.state; this.state = 'paused'; this.input.unlock(); }
    else { this.state = this.prevState === 'paused' ? 'playing' : (this.prevState || 'playing'); if (modal) this.input.lock(); }
  }
  openPause() {
    if (this.state !== 'playing') return;
    this.setPaused(true);
    document.getElementById('pausechapter').textContent = `Chapter ${this.chapter.id}: ${this.chapter.title}`;
    document.getElementById('pausestats').textContent = this.statLine();
    this.ui.show('pause', true);
    this.audio.ctx && this.audio.ctx.suspend();
  }
  resume() {
    this.ui.show('pause', false);
    this.audio.ctx && this.audio.ctx.resume();
    this.state = 'playing';
    this.input.lock();
  }

  // ---------------------------------------------------------------- main loop
  loop() {
    requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, this.clock.getDelta());
    this.time += dt;
    if (this.state === 'menu' && this.menuScene) this.updateMenuScene(dt);
    else if (this.state === 'playing') this.update(dt);
    else if (this.state === 'jumpscare') { this.updateJumpscare(dt); this.updateEnemiesVisual(dt); }
    else if (this.state === 'cutscene' && this.cutscene) this.cutscene.update(dt);
    else if (this.state === 'paused' && this.ui.modal) this.modalInput();
    if (this.hands) this.hands.update(dt);
    if (this.touchUI) this.touchUI.update();
    this.tapedeck.update();
    this.shake = Math.max(0, this.shake - dt * 1.5);
    this.hurt = Math.max(0, this.hurt - dt * 0.8);
    this.fx.uniforms.time.value = this.time;
    this.fx.uniforms.fear.value = this.fear;
    this.fx.uniforms.hurt.value = this.hurt;
    this.render();
    if (this.dev.fps) {
      const now = performance.now(), rd = (now - (this.fpsT || now)) / 1000; this.fpsT = now;
      const f = (this.fpsS = (this.fpsS || 60) * 0.95 + (1 / Math.max(rd, 1e-3)) * 0.05), el = document.getElementById('devfps');
      if (el && (this.fpsN = (this.fpsN || 0) + 1) % 10 === 0) el.textContent = `${f.toFixed(0)} FPS · ${this.renderer.info.render.calls} draws · ${(this.renderer.info.render.triangles / 1000).toFixed(0)}k tris`;
    }
    this.input.endFrame();
  }

  render() {
    const info = this.renderer.info; info.autoReset = !this.dev.fps; if (this.dev.fps) info.reset(); // FPS overlay counts the whole frame
    if (this.settings.quality === 'low') this.renderer.render(this.scene, this.camera);
    else this.composer.render();
  }

  modalInput() {
    const i = this.input;
    if (this.ui.modal === 'note' && (i.hit('KeyE') || i.hit('Escape') || i.hit('Mouse0'))) this.ui.closeNote();
  }

  updateEnemiesVisual(dt) { /* frozen during jumpscare */ }

  update(dt) {
    const i = this.input, p = this.player;
    // timers
    for (let k = this.timers.length - 1; k >= 0; k--) { const t = this.timers[k]; t.t -= dt; if (t.t <= 0) { this.timers.splice(k, 1); t.fn(this); } }
    if (this.state !== 'playing') return;
    if (i.hit('KeyJ')) { this.openJournal(true); return; }
    if (i.hit('KeyM')) { this.openMap(true); return; }
    if (this.dev.infinite) { p.stamina = 1; p.battery = 1; }
    p.update(dt, i);
    this.level.updateDoors(dt);
    if (!this.dev.freeze) for (const e of this.enemies) e.update(dt);
    if (this.state !== 'playing') return;
    // entities: pickups bob, triggers
    for (const e of this.entities) {
      if (!e.alive) continue;
      if (e.pickup && e.obj) {
        e.obj.position.y = e.baseY + 0.04 + Math.sin(this.time * 2 + e.x) * 0.03;
        e.obj.rotation.y += dt * 0.6;
        if (e.sparkle) e.sparkle.material.opacity = 0.35 + Math.sin(this.time * 3 + e.z) * 0.25;
      }
      if ((e.type === 'trigger' || e.type === 'exit') && !p.hidden) {
        const d = Math.hypot(p.pos.x - e.pos.x, p.pos.z - e.pos.z);
        if (d < e.radius) {
          if (e.type === 'exit') {
            const ok = e.def.when ? e.def.when(this) : true;
            if (ok) this.fireExit(e);
            else if (!e.warned || this.time - e.warned > 5) { e.warned = this.time; if (e.def.blocked) this.ui.toast(e.def.blocked); }
          } else if (!e.def.when || e.def.when(this)) {
            if (e.def.once !== false) e.alive = false;
            e.def.fn(this, e);
          }
        }
      }
      if (e.type === 'exit' && e.obj) {
        const ok = !e.def.when || e.def.when(this);
        if (ok !== e.lit) {
          e.lit = ok;
          const m = e.obj.userData.signMat; m.emissiveIntensity = ok ? 1.6 : 0.15; m.color.set(ok ? '#ffffff' : '#553333');
          e.obj.userData.glow.opacity = ok ? 0.28 : 0;
          e.obj.userData.light.intensity = ok ? 14 : 0;
        }
        if (ok) e.obj.userData.glow.opacity = 0.18 + Math.sin(this.time * 3) * 0.1;
      }
      if (e.def.update) e.def.update(this, e, dt);
    }
    if (this.chapter.update) this.chapter.update(this, dt);
    // spinners (mobiles, carousel)
    if (this.level.spinners) for (const s of this.level.spinners) s.rotation.y += dt * (s.userData.speed ?? 0.3);
    // interaction
    let target = null;
    if (p.hidden) {
      this.ui.prompt('<kbd>E</kbd>Leave hiding spot');
      if (i.hit('KeyE') || i.hit('Mouse0')) this.unhide();
    } else {
      target = this.scanInteract();
      const desc = target ? this.describe(target) : null;
      const key = target ? (target.door || target.ent) : null;
      if (key !== this.holdKey) { this.holdKey = key; this.holdT = 0; }
      if (desc) {
        if (desc.hold && !desc.disabled) {
          const holding = i.down('KeyE') || i.mouseDown;
          if (holding) {
            this.holdT += dt / desc.hold;
            if (target.ent && target.ent.obj) this.hands.setHold(handAnimFor(target.ent.def, desc.text), handPoint(target.ent.obj), this.holdT);
            if (!this.holdSound || this.time - this.holdSound > 0.4) { this.holdSound = this.time; const def = target.ent.def; if (def.holdSound) def.holdSound(this, target.ent); }
            if (this.holdT >= 1) { this.holdT = 0; this.activate(target); }
          } else this.holdT = Math.max(0, this.holdT - dt * 2);
          this.ui.prompt(desc.text.replace('<kbd>E</kbd>', '<kbd>Hold E</kbd>'), this.holdT);
        } else {
          this.ui.prompt(desc.text);
          if (!desc.disabled && (i.hit('KeyE') || i.hit('Mouse0'))) this.activate(target);
        }
      } else this.ui.prompt(null);
    }
    this.checkObjectives();
    this.map.update(dt);
    this.updateLights(dt);
    if (this.dust && this.dust.visible) {
      const P = this.dust.geometry.attributes.position, arr = P.array, px = this.player.pos.x, pz = this.player.pos.z, t = this.time;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i] += Math.sin(t * 0.3 + i) * 0.002; arr[i + 1] += 0.0015 * Math.sin(t * 0.2 + i * 0.7); arr[i + 2] += Math.cos(t * 0.25 + i) * 0.002;
        const wx = (((arr[i] - px + 9) % 18) + 18) % 18, wz = (((arr[i + 2] - pz + 9) % 18) + 18) % 18;
        arr[i] = px + wx - 9; arr[i + 2] = pz + wz - 9;
        if (arr[i + 1] > 4) arr[i + 1] = 0.1; else if (arr[i + 1] < 0.05) arr[i + 1] = 3.9;
      }
      P.needsUpdate = true;
    }
    this.updateAtmosphere(dt);
    this.audio.updateListener(this.camera);
    this.ui.update(dt);
  }

  updateLights(dt) {
    const lamps = this.level.lamps, p = this.player.pos;
    this.lampTimer -= dt;
    if (this.lampTimer <= 0) {
      this.lampTimer = 0.2;
      const lit = lamps.filter((l) => l.on && l.pos.distanceToSquared(p) < 32 * 32);
      lit.sort((a, b) => a.pos.distanceToSquared(p) - b.pos.distanceToSquared(p));
      const n = this.lightPool.length, shadows = this.Q ? this.Q.lampShadows : 0;
      this.assigned = lit.slice(0, n);
      this.lightPool.forEach((L, k) => {
        const l = this.assigned[k];
        L.castShadow = !!l && k < shadows;
        if (!l) { L.intensity = 0; return; }
        L.position.copy(l.pos); L.color.copy(l.color); L.distance = this.level.theme.lampRange || 14;
      });
    }
    (this.assigned || []).forEach((l, k) => {
      let f = 1;
      if (l.flicker) {
        l.fl = (l.fl || 0) - dt;
        if (l.fl <= 0) { l.fl = Math.random() * 0.25; l.fv = Math.random() < 0.18 ? Math.random() * 0.2 : 0.8 + Math.random() * 0.2; }
        f = l.fv ?? 1;
        l.bulbMat.emissiveIntensity = 3 * f;
        if (l.beam) l.beam.material.opacity = l.beamOpacity * f;
      }
      this.lightPool[k].intensity = l.intensity * f * (l.level ?? 1);
    });
  }

  updateAtmosphere(dt) {
    const p = this.player;
    // fear from nearby hunting mascots
    let f = 0;
    for (const e of this.enemies) {
      if (!e.active) continue;
      const d = e.pos.distanceTo(p.pos);
      const base = e.state === 'chase' ? 1 : e.state === 'investigate' || e.state === 'search' ? 0.5 : 0.25;
      f = Math.max(f, base * clamp(1 - d / 16, 0, 1));
    }
    this.fear = damp(this.fear, f, 3, dt);
    this.heartTimer -= dt;
    if (this.fear > 0.25 && this.heartTimer <= 0) { this.heartTimer = 1.1 - this.fear * 0.65; this.audio.heartbeat(0.25 + this.fear * 0.4); }
    this.ambientTimer -= dt;
    if (this.ambientTimer <= 0) { this.ambientTimer = 14 + Math.random() * 20; this.audio.randomAmbient(p.pos, this.chapter.theme.ambientKind); }
    // the building's PA system: chime, then a (distorted) announcement between scares
    const pa = this.chapter.pa;
    if (pa && pa.length && !this.exiting) {
      this.paTimer -= dt;
      if (this.paTimer <= 0) {
        if (this.chasers.size || this.tapedeck.cur || this.ui.subQueue.length || this.ui.subTimer > 0) this.paTimer = 8;
        else {
          this.paTimer = 80 + Math.random() * 70;
          const i = this.paIdx++ % pa.length, line = pa[i], vid = `pa:${this.chapter.id}:${i}`;
          this.audio.tone(784, 0.6, 0.07, 'sine'); this.audio.tone(622, 0.9, 0.07, 'sine', null, null, 0.45);
          const recorded = this.settings.voice !== false && this.tapedeck.voice.has(vid);
          if (recorded) this.tapedeck.voice.buffer(vid);
          const token = (this.paToken = (this.paToken || 0) + 1);
          this.later(1.3, () => {
            // conditions may have changed since the chime: a tape, a chase, dialogue, a death...
            if (token !== this.paToken || this.state !== 'playing' || this.exiting || this.tapedeck.cur || this.chasers.size || this.ui.subTimer > 0 || this.ui.subQueue.length) return;
            if (recorded) {
              const info = this.tapedeck.voice.info(vid);
              this.ui.sayNow(line, 'PA', info ? info.dur + 0.4 : null);
              this.tapedeck.voice.play(vid, { vol: 0.9 }).then((h) => {
                if (!h) return;
                if (token !== this.paToken || this.state !== 'playing') { h.stop(); return; }
                this.paHandle = h;
              });
            } else this.say(line, 'PA', this.settings.voice && !line.startsWith('[') ? { pitch: 0.7, rate: 0.85 } : null);
          });
        }
      }
    }
    tickProps(dt);
  }

  // ---------------------------------------------------------------- v1.5: haptics, map, stats
  // Short buzzes on phones (Android app / mobile browsers). Off on desktop and when disabled.
  vibrate(pattern) {
    if (!this.settings.vibrate || !this.touchUI) return;
    try {
      const app = window.MerrymoonApp; // native bridge in the Android app
      if (app && app.vibrate) app.vibrate(String([].concat(pattern)));
      else if (navigator.vibrate) navigator.vibrate(pattern);
    } catch (e) { /* not allowed here */ }
  }

  statLine() {
    const id = this.chapter && this.chapter.id, tot = (TOYS[id] || []).length;
    const pct = Math.round(this.map.explored() * 100);
    return `Explored ${pct}%` + (tot ? `  ·  Lost Toys ${toyCount(this.save, id)}/${tot} here, ${toyCountAll(this.save)}/${TOY_TOTAL} total` : '');
  }

  openMap(fromGame) {
    if (fromGame) { if (this.state !== 'playing') return; this.setPaused(true); this.mapFromGame = true; this.audio.ctx && this.audio.ctx.suspend(); }
    this.ui.show('pause', false);
    this.ui.show('mapscreen', true);
    document.getElementById('mapinfo').textContent = `Chapter ${this.chapter.id}: ${this.chapter.title}  ·  ${this.statLine()}`;
    requestAnimationFrame(() => this.map.draw(document.getElementById('mapcanvas')));
  }

  // ---------------------------------------------------------------- menus
  openJournal(fromGame) {
    if (fromGame) { this.setPaused(true); this.journalFromGame = true; }
    const grid = document.getElementById('journalgrid');
    grid.innerHTML = '';
    if (!this.save.journal.length) grid.innerHTML = '<p class="small">Nothing yet. Notes and tapes you find are kept here.</p>';
    for (const j of this.save.journal) {
      const b = document.createElement('button');
      b.innerHTML = `${j.kind === 'tape' ? '📼' : '📄'} ${j.title}<small>Chapter ${j.ch}</small>`;
      b.onclick = () => { if (j.kind === 'tape') { this.openTape(j.ch, j.title, j.text, null, true); return; } this.ui.openNote(j.title, j.text, j.kind); this.journalNote = true; };
      grid.appendChild(b);
    }
    this.ui.show('pause', false);
    this.ui.show('journal', true);
  }

  buildMenuScene() {
    this.clearWorld();
    const s = this.scene;
    s.background = new THREE.Color('#050304');
    s.fog = new THREE.FogExp2('#050304', 0.09);
    s.environment = this.envTex; s.environmentIntensity = 0.06;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: '#2a2018', roughness: 0.9 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
    const sunny = buildMascot('sunny');
    sunny.root.position.set(0.6, 0, -4); sunny.root.rotation.y = -0.25; s.add(sunny.root);
    sunny.animate(0.016, 0, 0, 'idle');
    const doll = buildMascot('dot'); doll.root.position.set(-2.2, 0, -5.5); doll.root.rotation.y = 0.5; s.add(doll.root);
    const chomp = buildMascot('chompsy'); chomp.root.position.set(3.4, 0, -6.5); chomp.root.rotation.y = -0.6; s.add(chomp.root);
    const spot = new THREE.SpotLight('#ffd9a0', 60, 20, 0.5, 0.6, 1.5);
    spot.position.set(0.5, 6, -2); spot.target = sunny.root; spot.castShadow = true; s.add(spot); s.add(spot.target);
    const rim = new THREE.PointLight('#ff3020', 8, 10, 2); rim.position.set(-3, 1.5, -7); s.add(rim);
    s.add(new THREE.HemisphereLight('#304060', '#100808', 0.15));
    this.camera.position.set(0, 1.7, 1.5); this.camera.rotation.set(0, 0, 0);
    this.camera.lookAt(0.4, 1.9, -4);
    this.menuScene = { sunny, spot, rim, doll, roots: [sunny.root, doll.root, chomp.root], galCache: new Map(), gal: null };
    sunny.eyes.forEach((e) => { e.irisMat.emissiveIntensity = 0.0; });
  }
  // v1.5 Extras gallery: one mascot on a slow turntable where the menu trio usually stands.
  showGallery(kind) {
    const m = this.menuScene;
    if (!m) return;
    if (m.gal) m.gal.root.visible = false;
    for (const r of m.roots) r.visible = !kind;
    if (!kind) { m.gal = null; this.camera.position.set(0, 1.7, 1.5); this.camera.lookAt(0.4, 1.9, -4); return; }
    let g = m.galCache.get(kind);
    if (!g) {
      g = buildMascot(kind);
      g.root.position.set(0.6, 0, -4);
      this.scene.add(g.root);
      g.root.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(g.root);
      g.h = Math.max(0.8, box.max.y);
      m.galCache.set(kind, g);
    }
    g.root.visible = true;
    g.root.rotation.y = -0.4;
    m.gal = g;
  }

  updateMenuScene(dt) {
    const m = this.menuScene;
    const t = this.time;
    if (m.gal) {
      const g = m.gal;
      g.root.rotation.y += dt * 0.45;
      try { g.animate && g.animate(dt, t, 0, 'idle'); } catch (e) { /* static pose is fine */ }
      m.spot.intensity = 70;
      const h = g.h, dist = (h * 0.62) / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) + 0.9;
      // put the mascot about two-thirds across the screen, clear of the info card on the left
      const aspect = this.camera.aspect, tanH = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * aspect;
      const shift = aspect > 1.2 ? dist * tanH * 0.36 : 0;
      this.camera.position.set(0.6, h * 0.55, -4 + dist);
      this.camera.lookAt(0.6 - shift, h * 0.5, -4);
      return;
    }
    m.spot.intensity = Math.random() < 0.03 ? 5 : 60;
    m.sunny.rig.head.rotation.y = Math.sin(t * 0.2) * 0.15;
    m.sunny.rig.head.rotation.z = Math.sin(t * 0.33) * 0.12;
    const glowOn = Math.sin(t * 0.7) > 0.92;
    m.sunny.eyes.forEach((e) => { e.irisMat.emissiveIntensity = glowOn ? 3 : 0; });
    this.camera.position.x = Math.sin(t * 0.1) * 0.3;
    this.camera.lookAt(0.4, 1.9, -4);
  }
}

const DEATH_LINES = [
  'Merrymoon never lets its friends leave.',
  'Playtime is forever.',
  'Smile! You\'re part of the family now.',
  'Sunny wants to play again.',
  'Lights out, little friend.',
];

function safeParse(s) { try { return JSON.parse(s) || {}; } catch (e) { return {}; } }

let _sparkle;
function sparkleTex() {
  if (_sparkle) return _sparkle;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(31, 4, 2, 56); ctx.fillRect(4, 31, 56, 2);
  _sparkle = new THREE.CanvasTexture(c);
  return _sparkle;
}
