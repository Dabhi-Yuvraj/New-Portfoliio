import * as THREE from "three";

const W = 2.7, H = 1.35, SEG = 26, STEP = .02, FLAT = .8;   // a ticket is W by H; the strip lies flat for FLAT either side of the middle
const INK = "#3a0d35", ORANGE = "#ff5a24", PAPER = "#fff8ef", TEAL = "#00796f", PINK = "#ff9db8";

// What is printed on each ticket, in page order.
const TICKETS = [
  {title: ["YUVRAJ", "DABHI"], stub: "ADMIT ONE", bg: ORANGE, art: "star"},
  {title: ["YDTIX"], stub: "BOOKING", bg: TEAL, fg: PAPER, art: "seats"},
  {title: ["NEXUS", "AI"], stub: "CHATBOT", bg: PAPER, art: "chat"},
  {title: ["CAR", "RENTAL"], stub: "PHP", bg: ORANGE, art: "car"},
  {title: ["POINTS", "COUNTER"], stub: "GAMING", bg: INK, fg: PINK, art: "podium"},
  {title: ["EXPENSE", "TRACKER"], stub: "LARAVEL", bg: PAPER, art: "coins"},
  {title: ["ON", "STAGE"], stub: "INTERN", bg: PINK, art: "spot"},
  {title: ["FULL", "STACK"], stub: "SKILLS", bg: TEAL, fg: PAPER, art: "layers"},
  {title: ["HIRE", "YUVRAJ"], stub: "ADMIT ONE", bg: ORANGE, art: "star"}
];

const ART = {
  star(c) { c.beginPath(); for (let i = 0; i < 24; i++) { const r = i % 2 ? 82 : 120, a = i * Math.PI / 12; c.lineTo(r * Math.cos(a), r * Math.sin(a)); } c.fill(); },
  seats(c) { for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) { c.globalAlpha = (x + y * 2) % 5 ? 1 : .35; c.beginPath(); c.roundRect(-122 + x * 63, -98 + y * 70, 52, 54, [22, 22, 6, 6]); c.fill(); } c.globalAlpha = 1; },
  chat(c, bg) { c.beginPath(); c.roundRect(-120, -100, 190, 110, 30); c.fill(); c.beginPath(); c.moveTo(-90, 0); c.lineTo(-90, 46); c.lineTo(-40, 6); c.fill(); c.fillStyle = ORANGE; c.beginPath(); c.roundRect(-40, 24, 160, 84, 28); c.fill(); c.fillStyle = bg; for (const x of [-72, -26, 20]) { c.beginPath(); c.arc(x, -45, 13, 0, 7); c.fill(); } },
  car(c, bg) { c.beginPath(); c.moveTo(-126, 40); c.lineTo(-122, -8); c.quadraticCurveTo(-90, -20, -64, -26); c.lineTo(-30, -74); c.lineTo(46, -74); c.lineTo(88, -22); c.quadraticCurveTo(124, -14, 126, 10); c.lineTo(126, 40); c.fill(); for (const x of [-68, 70]) { c.beginPath(); c.arc(x, 42, 32, 0, 7); c.fill(); } c.fillStyle = bg; for (const x of [-68, 70]) { c.beginPath(); c.arc(x, 42, 14, 0, 7); c.fill(); } c.beginPath(); c.moveTo(-42, -28); c.lineTo(-18, -60); c.lineTo(2, -60); c.lineTo(2, -28); c.moveTo(16, -28); c.lineTo(16, -60); c.lineTo(38, -60); c.lineTo(62, -28); c.fill(); },
  podium(c) { c.fillRect(-120, 10, 74, 90); c.fillRect(-38, -50, 76, 150); c.fillRect(46, 36, 74, 64); c.beginPath(); c.arc(0, -88, 26, 0, 7); c.fill(); },
  coins(c, bg) { [[-54, 90, 4], [54, 90, 6]].forEach(([x, y, n], k) => { for (let i = 0; i < n; i++) { c.fillStyle = k ? ORANGE : INK; c.beginPath(); c.roundRect(x - 48, y - 28 - i * 31, 96, 25, 12); c.fill(); } }); },
  spot(c) { c.beginPath(); c.moveTo(-108, -110); c.lineTo(-74, -122); c.lineTo(96, 96); c.lineTo(-46, 96); c.fill(); c.globalAlpha = .45; c.beginPath(); c.moveTo(108, -110); c.lineTo(74, -122); c.lineTo(-96, 96); c.lineTo(46, 96); c.fill(); c.globalAlpha = 1; },
  layers(c) { for (let i = 0; i < 4; i++) { c.globalAlpha = 1 - i * .2; const y = -66 + i * 44; c.beginPath(); c.moveTo(0, y - 48); c.lineTo(116, y); c.lineTo(0, y + 48); c.lineTo(-116, y); c.fill(); } c.globalAlpha = 1; }
};

function print({title, stub, bg, fg = INK, art}, number) {
  const w = 1280, h = 640, el = document.createElement("canvas"), c = el.getContext("2d");
  el.width = w; el.height = h;
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  c.strokeStyle = fg; c.lineWidth = 8; c.strokeRect(58, 46, w - 116, h - 92);
  c.fillStyle = fg; c.textBaseline = "middle";
  let size = 210;
  const face = s => `${s}px 'Dela Gothic One', Impact, sans-serif`;
  do { c.font = face(size -= 4); } while (Math.max(...title.map(t => c.measureText(t).width)) > 590);
  title.forEach((t, i) => c.fillText(t, 104, h / 2 + (i - (title.length - 1) / 2) * size * 1.02 + 6));
  c.save(); c.translate(870, h / 2); c.scale(1.12, 1.12); ART[art](c, bg); c.restore();
  c.setLineDash([16, 14]); c.beginPath(); c.moveTo(1040, 50); c.lineTo(1040, h - 50); c.stroke(); c.setLineDash([]);
  c.fillStyle = fg; c.textAlign = "center";
  c.save(); c.translate(1102, h / 2); c.rotate(-Math.PI / 2); c.font = face(52); c.fillText(stub, 0, 2, 480); c.restore();
  c.save(); c.translate(1172, h / 2); c.rotate(-Math.PI / 2); c.font = face(40); c.fillText(`No. ${String(number + 1).padStart(4, "0")}`, 0, 2); c.restore();
  c.globalCompositeOperation = "destination-out";                    // bites at the corners, holes between tickets
  for (const x of [0, w]) for (const y of [0, h]) { c.beginPath(); c.arc(x, y, 44, 0, 7); c.fill(); }
  for (let x = 74; x < w - 60; x += 31) for (const y of [0, h]) { c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); }
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// The strip's side view: flat in the middle, winding into a roll at each end.
function profile(length) {
  const pts = [[0, 0, 0]];
  let y = 0, z = 0, a = 0;
  for (let d = STEP; d < length; d += STEP) {
    const past = Math.max(0, d - FLAT);
    a += STEP * (Math.min(1.35, past * 5) + past * .085);
    y += Math.cos(a) * STEP; z -= Math.sin(a) * STEP;
    pts.push([y, z, a]);
  }
  return pts;
}

export class Roll {
  constructor(canvas, calm) {
    this.canvas = canvas; this.calm = calm;
    this.renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: "high-performance"});
    this.renderer.shadowMap.enabled = true;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(24, 1, .1, 60);
    const sun = new THREE.DirectionalLight("#fff", 2.3);
    sun.position.set(-3.5, 5, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .03; sun.shadow.radius = 5;
    Object.assign(sun.shadow.camera, {left: -4, right: 4, top: 4, bottom: -4, far: 22});
    this.scene.add(new THREE.HemisphereLight("#fff", "#ffb7c9", 1.9), sun);
    this.strip = new THREE.Group();
    this.scene.add(this.strip);
    this.path = profile(TICKETS.length * H + 3);
    this.tickets = TICKETS.map((t, i) => {
      const g = new THREE.PlaneGeometry(W, H, 1, SEG), map = print(t, i);
      const front = new THREE.Mesh(g, new THREE.MeshStandardMaterial({map, alphaTest: .5, roughness: .75}));
      const back = new THREE.Mesh(g, new THREE.MeshStandardMaterial({color: "#ffe9d6", alphaMap: null, map: null, side: THREE.BackSide, roughness: .9}));
      front.castShadow = front.receiveShadow = back.receiveShadow = true;
      front.frustumCulled = back.frustumCulled = false;
      this.strip.add(front, back);
      return g;
    });
    this.at = this.goal = 0; this.time = 0; this.aim = {x: 0, y: 0}; this.tilt = {x: 0, y: 0};
    this.point = e => { this.aim.x = e.clientX / innerWidth - .5; this.aim.y = e.clientY / innerHeight - .5; };
    if (!calm) addEventListener("pointermove", this.point, {passive: true});
    this.wake();
  }

  bend() {
    this.tickets.forEach((g, n) => {
      const p = g.attributes.position, m = g.attributes.normal;
      for (let r = 0; r <= SEG; r++) {
        // d runs down the strip; later tickets sit lower and wind up from the bottom roll.
        const d = (n - this.at) * H - H / 2 + r / SEG * H, side = Math.sign(d) || 1, k = Math.min(this.path.length - 1.01, Math.abs(d) / STEP), i = Math.floor(k), f = k - i;
        const a = this.path[i], b = this.path[i + 1], y = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f, t = a[2] + (b[2] - a[2]) * f;
        const loose = Math.max(0, 1 - Math.abs(d) / 1.1), wave = Math.sin(d * 2.4 + this.time * 1.3) * .035 * loose;
        for (let c = 0; c < 2; c++) {
          const v = r * 2 + c;
          p.setXYZ(v, (c - .5) * W, -side * y, z + wave);
          m.setXYZ(v, 0, -side * Math.sin(t), Math.cos(t));
        }
      }
      p.needsUpdate = m.needsUpdate = true;
    });
  }

  go(stop) { this.goal = this.calm ? Math.round(stop) : stop; this.wake(); }

  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || (w === this.w && h === this.h)) return;
    this.w = w; this.h = h;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    this.renderer.setSize(w, h, false);
    const c = this.camera; c.aspect = w / h;
    const t = Math.tan(THREE.MathUtils.degToRad(12));
    c.position.set(0, 0, Math.max(1.62 / t / c.aspect, (w > h * 1.05 ? 1.32 : 2.1) / t));
    c.updateProjectionMatrix();
    this.wake();
  }

  wake() { if (!this.id && !this.gone) this.id = requestAnimationFrame(t => { this.id = 0; this.draw(t); }); }

  draw(now) {
    this.resize();
    const dt = Math.min(.05, (now - (this.last ?? now)) / 1000); this.last = now;
    const ease = this.calm ? 1 : 1 - Math.exp(-dt * 6);
    this.time += this.calm ? 0 : dt;
    const speed = this.goal - this.at;
    this.at += speed * ease;
    this.tilt.x += (this.aim.x - this.tilt.x) * ease * .6; this.tilt.y += (this.aim.y - this.tilt.y) * ease * .6;
    this.bend();
    this.strip.rotation.set(.1 + this.tilt.y * .25, -.42 + this.tilt.x * .5, .07 + THREE.MathUtils.clamp(speed * .06, -.08, .08));
    this.renderer.render(this.scene, this.camera);
    if (!this.calm) this.wake();
  }

  dispose() { this.gone = true; cancelAnimationFrame(this.id); removeEventListener("pointermove", this.point); this.renderer.dispose(); }
}
