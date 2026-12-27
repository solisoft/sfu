// The demo office: walk around, and watch who soli-sfu forwards you to.
//
// Nothing here talks to a server. People, voices and requests are made up, but
// the rule is the real one: a client lists the people within earshot in `peers`
// (PATCH /v1/sessions/{id}), and the SFU copies a voice to them and to nobody
// else. The black switchboard in the middle of the floor is the SFU: whoever
// talks sends it one cord, and one cord leaves it for each person who listens.
//
// Building, furniture and people come from Bonfire's 3D office ('gather/…').
// Bundled by ./build into public/js/office.js, loaded by public/js/demo.js.
import * as THREE from 'three';
import { createDaylight } from 'gather/daylight';
import { createOffice } from 'gather/office';
import { createBody } from 'gather/avatars';
import { defaultLook } from 'gather/human-look';
import { createPace } from 'gather/pace';

const W = 20, H = 14;                       // cells; one is about a metre
const EARSHOT = 3.1, OUT_OF_EARSHOT = 3.7;  // cells: joining is nearer than leaving
const SPEED = 3.2;
const BOARD = { x: 10.4, z: 8.15 };
const ROOM = { x: 1, z: 1, w: 8, h: 6 };

const CAST = [
  { name: 'You', cord: '#a879ff', at: [2.2, 8.4] },
  { name: 'Ana', cord: '#f0402e', place: 'sofas' },
  { name: 'Theo', cord: '#ffc21a', place: 'sofas' },
  { name: 'Mia', cord: '#ffffff', place: 'table' },
  { name: 'Sam', cord: '#4c8dff', place: 'room' },
  { name: 'Lou', cord: '#ff9ccb', place: 'room' },
  { name: 'Ines', cord: '#36c77b', place: 'room' }
];
// What the others do on their own, one move every WANDER_MS.
const WANDER = [['Mia', 'sofas'], ['Ines', 'table'], ['Theo', 'table'], ['Mia', 'garden'], ['Ana', 'garden'],
  ['Ines', 'room'], ['Theo', 'sofas'], ['Mia', 'table'], ['Ana', 'sofas']];
const WANDER_MS = 9000;

// ---- the floor plan: [tile, type, x, z, w, h, turn]
const PLAN = [
  ['conf-table-big', 'table', 2.5, 3, 5, 2],
  ...[3, 4.5, 6].flatMap(x => [['chair-sea', 'chair', x, 2, 1, 1, 180, 'room'], ['chair-sea', 'chair', x, 5, 1, 1, 0, 'room']]),
  ['plant-tall', 'plant', 1, 1, 1, 1],
  ['rug-moss', 'rug', 12.5, 1.25, 4, 3.75],
  ['couch', 'couch', 13.5, 1, 2, 1, 0, 'sofas'],
  ['coffee-table', 'table', 14, 2.75, 1, 1],
  ['armchair', 'armchair', 12.25, 2.75, 1, 1, 90, 'sofas'],
  ['armchair', 'armchair', 15.75, 2.75, 1, 1, 270, 'sofas'],
  ['floor-lamp', 'block', 16.5, 0.75, 1, 1],
  ['bookshelf', 'block', 10, 0, 2, 1],
  ['plant-tall', 'plant', 18.5, 0.5, 1, 1],
  ['project-table', 'table', 1.5, 10.875, 6, 1.25],
  ...[1.75, 3.25, 4.75, 6.25].flatMap((x, i) => [
    [i % 2 ? 'chair-ember' : 'chair-sea', 'chair', x, 10, 1, 1, 180, 'table'],
    [i % 2 ? 'chair-sea' : 'chair-ember', 'chair', x, 12, 1, 1, 0, 'table']]),
  ['planter', 'plant', 12.5, 8.5, 6, 0.5],
  ['rug-moss', 'rug', 13.75, 9.75, 4, 3],
  ['coffee-table', 'table', 15.25, 10.625, 1, 1],
  ['beanbag', 'armchair', 14, 9.5, 1, 1, 40, 'garden'],
  ['beanbag', 'armchair', 16.5, 9.5, 1, 1, 320, 'garden'],
  ['beanbag', 'armchair', 14, 11.75, 1, 1, 140, 'garden'],
  ['beanbag', 'armchair', 16.5, 11.75, 1, 1, 220, 'garden'],
  ['plant-tall', 'plant', 18.5, 12.5, 1, 1],
  ['plant-tall', 'plant', 9.5, 12.5, 1, 1]
];
const PLACES = { sofas: 'to the sofas', room: 'into the meeting room', table: 'to the long table', garden: 'to the bean bags' };

const objects = PLAN.map(([tile, type, x, y, w, h, rot = 0], i) => ({ id: `${tile}-${i}`, tile, type, x, y, w, h, rot }));
const seats = PLAN.flatMap(([, type, x, z, w, h, rot = 0, place]) => {
  if (!place) return [];
  const cx = x + w / 2, cz = z + h / 2, yaw = rot * Math.PI / 180, s = Math.sin(yaw), c = Math.cos(yaw);
  if (type === 'chair') return [{ x: cx, z: cz, yaw: yaw + Math.PI, kind: 'chair', place }];
  if (type === 'armchair') return [{ x: cx + s * 0.06, z: cz + c * 0.06, yaw, kind: 'lounge', place }];
  return [-0.39, 0.39].map((d, i) => ({ upper: !i, x: cx + d * c + 0.08 * s, z: cz - d * s + 0.08 * c, yaw, kind: 'lounge', place }));
});
const inRoom = p => p.x > ROOM.x && p.x < ROOM.x + ROOM.w && p.z > ROOM.z && p.z < ROOM.z + ROOM.h;

// ---- finding a way: A* on quarter cells, then the corners pulled tight
const STEP = 0.25, COLS = W / STEP, ROWS = H / STEP;
const solid = new Uint8Array(COLS * ROWS);
{
  const block = (x0, z0, x1, z1, room) => {
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const x = (c + 0.5) * STEP, z = (r + 0.5) * STEP;
      if (x > x0 - room && x < x1 + room && z > z0 - room && z < z1 + room) solid[r * COLS + c] = 1;
    }
  };
  for (const o of objects) if (o.type !== 'rug') block(o.x, o.y, o.x + o.w, o.y + o.h, o.type === 'chair' ? -0.1 : 0.12);
  block(BOARD.x - 0.8, BOARD.z - 0.8, BOARD.x + 0.8, BOARD.z + 0.8, 0.1);
  const { x, z, w, h } = ROOM;
  for (const wall of [[x, z, x + w, z], [x, z, x, z + h], [x + w, z, x + w, z + h], [x, z + h, x + 4, z + h], [x + 7, z + h, x + w, z + h]]) block(...wall, 0.3);
  block(0, 0, W, 0, 0.4); block(0, H, W, H, 0.4); block(0, 0, 0, H, 0.4); block(W, 0, W, H, 0.4);
}
const nodeAt = p => Math.min(ROWS - 1, Math.max(0, Math.floor(p.z / STEP))) * COLS + Math.min(COLS - 1, Math.max(0, Math.floor(p.x / STEP)));
const pointOf = n => ({ x: (n % COLS + 0.5) * STEP, z: (Math.floor(n / COLS) + 0.5) * STEP });
function freeNear(p) {
  if (!solid[nodeAt(p)]) return nodeAt(p);
  let best = -1, far = Infinity;
  for (let n = 0; n < solid.length; n++) {
    if (solid[n]) continue;
    const q = pointOf(n), d = Math.hypot(q.x - p.x, q.z - p.z) + (inRoom(q) === inRoom(p) ? 0 : 50);
    if (d < far) { far = d; best = n; }
  }
  return best;
}
function clear(a, b) {
  const steps = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.12);
  for (let i = 0; i <= steps; i++) if (solid[nodeAt({ x: a.x + (b.x - a.x) * i / steps, z: a.z + (b.z - a.z) * i / steps })]) return false;
  return true;
}
function wayTo(from, to) {
  const start = freeNear(from), goal = freeNear(to), end = pointOf(goal);
  const cost = new Float32Array(solid.length).fill(Infinity), came = new Int32Array(solid.length).fill(-1), open = [[0, start]];
  cost[start] = 0;
  while (open.length) {
    let k = 0;
    for (let i = 1; i < open.length; i++) if (open[i][0] < open[k][0]) k = i;
    const [, n] = open.splice(k, 1)[0];
    if (n === goal) break;
    const c = n % COLS, r = (n - c) / COLS;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
      const nc = c + dc, nr = r + dr, m = nr * COLS + nc;
      if (!(dr || dc) || nc < 0 || nr < 0 || nc >= COLS || nr >= ROWS || solid[m]) continue;
      if (dr && dc && (solid[r * COLS + nc] || solid[nr * COLS + c])) continue;
      const g = cost[n] + Math.hypot(dr, dc);
      if (g >= cost[m] - 1e-4) continue;
      cost[m] = g; came[m] = n;
      const q = pointOf(m);
      open.push([g + Math.hypot(q.x - end.x, q.z - end.z) / STEP, m]);
    }
  }
  const line = [];
  for (let n = goal; n >= 0; n = came[n]) line.unshift(pointOf(n));
  const way = [line[0]];
  for (let i = 1; i < line.length - 1; i++) if (!clear(way[way.length - 1], line[i + 1])) way.push(line[i]);
  way.push(line[line.length - 1]);
  return way;
}

// ---- labels and cords
const FONT = '"National Park", system-ui, sans-serif';
function label(name, cord) {
  const canvas = document.createElement('canvas'), x = canvas.getContext('2d');
  canvas.width = 256; canvas.height = 84;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, depthTest: false, toneMapped: false, transparent: true }));
  sprite.renderOrder = 6;
  let shown = null;
  sprite.userData.talk = on => {
    if (shown === on) return;
    shown = on;
    x.clearRect(0, 0, 256, 84);
    x.font = `600 40px ${FONT}`;
    const w = x.measureText(name).width + 62, left = (256 - w) / 2;
    x.fillStyle = on ? cord : '#000';
    x.beginPath(); x.roundRect(left, 10, w, 60, 9); x.fill();
    if (on) { x.strokeStyle = '#000'; x.lineWidth = 3; x.stroke(); }
    x.fillStyle = on ? '#000' : cord;
    x.beginPath(); x.arc(left + 24, 40, 8, 0, 7); x.fill();
    x.fillStyle = on ? '#000' : '#fff';
    x.textBaseline = 'middle';
    x.fillText(name, left + 42, 42);
    map.needsUpdate = true;
  };
  sprite.userData.talk(false);
  return sprite;
}
const CORD = {
  vertexShader: 'varying vec2 vUv; varying vec3 vN; void main() { vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  // cloth braid, travelling the way the voice goes
  fragmentShader: `uniform vec3 color; uniform float along, shift, plugged; varying vec2 vUv; varying vec3 vN;
    void main() {
      if (vUv.x > plugged) discard;
      float braid = smoothstep(.42, .5, abs(fract(vUv.x * along * 1.6 - shift) - .5));
      vec3 c = mix(color, color * .42, braid * .8) * (.62 + .38 * max(0., vN.y * .7 + vN.z * .6));
      gl_FragColor = vec4(c, 1.);
      #include <colorspace_fragment>
    }`
};
function createCord(scene, color) {
  const material = new THREE.ShaderMaterial({
    ...CORD, uniforms: { color: { value: new THREE.Color(color) }, along: { value: 1 }, shift: { value: 0 }, plugged: { value: 0 } }
  });
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const last = new Float32Array(6);
  return {
    // hangs between two points like a slack cable carried over people's heads
    run(a, b) {
      const now = [a.x, a.y, a.z, b.x, b.y, b.z];
      if (now.every((v, i) => Math.abs(v - last[i]) < 0.015)) return;
      last.set(now);
      const far = Math.hypot(b.x - a.x, b.z - a.z), up = Math.max(a.y, b.y) + 0.5 + far * 0.13;
      const curve = new THREE.CubicBezierCurve3(a, new THREE.Vector3(a.x + (b.x - a.x) * 0.2, up, a.z + (b.z - a.z) * 0.2),
        new THREE.Vector3(a.x + (b.x - a.x) * 0.8, up, a.z + (b.z - a.z) * 0.8), b);
      mesh.geometry.dispose();
      mesh.geometry = new THREE.TubeGeometry(curve, 36, 0.045, 7);
      material.uniforms.along.value = curve.getLength();
    },
    material,
    dispose() { scene.remove(mesh); mesh.geometry.dispose(); material.dispose(); }
  };
}
const list = names => names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];

// ------------------------------------------------------------------ open it
// ui: { canvas, say, count, requests, talk, places } — elements of the page
export async function open(ui, { calm = false, dark = false } = {}) {
  await document.fonts?.load(`600 40px ${FONT}`).catch(() => {});
  const { canvas } = ui, ending = new AbortController(), on = (el, type, fn) => el.addEventListener(type, fn, { signal: ending.signal });

  window.__bfSkyHour = dark ? 20.4 : 10.2;   // the hour gather/daylight reads: lamps on in a dark page
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = dark ? 1.45 : 1.3;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#b9d3c1', 400, 900);
  const daylight = createDaylight({ W, H, isOffice: true, renderer, scene }), stage = daylight.lighting;
  const office = createOffice({
    stage, scene, W, H, cell: 1, objects, door: { z: 8.6, half: 1.1 },
    zones: [{ id: 'room', name: 'Meeting', audio_isolated: true, rect: { x: ROOM.x, y: ROOM.z, w: ROOM.w, h: ROOM.h },
      door: { x: ROOM.x + 4, y: ROOM.z + ROOM.h, w: 3, h: 1 } }]
  });
  office.restyle('city');
  // The glazing on the near side slides down into the ground. There is no ground
  // here, so this unseen one hides it.
  const ground0 = new THREE.Mesh(new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ colorWrite: false }));
  ground0.position.set(W / 2, -0.02, H / 2);
  ground0.renderOrder = -1;
  scene.add(ground0);

  // the switchboard that stands for soli-sfu, turned to the camera
  const board = new THREE.Group(), owned = [ground0.geometry, ground0.material];
  {
    const face = document.createElement('canvas'), x = face.getContext('2d');
    face.width = 320; face.height = 512;
    x.fillStyle = '#0b0c0c'; x.fillRect(0, 0, 320, 512);
    x.fillStyle = '#fff'; x.font = `600 74px ${FONT}`; x.textAlign = 'center'; x.fillText('soli-sfu', 160, 84);
    for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) {
      x.beginPath(); x.arc(48 + c * 56, 146 + r * 54, 15, 0, 7); x.fillStyle = '#b9bdb8'; x.fill();
      x.beginPath(); x.arc(48 + c * 56, 146 + r * 54, 8, 0, 7); x.fillStyle = '#000'; x.fill();
    }
    const map = new THREE.CanvasTexture(face);
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
    const black = new THREE.MeshStandardMaterial({ color: '#101211', roughness: 0.5 }), front = new THREE.MeshStandardMaterial({ map, roughness: 0.55 });
    [black, front].forEach(m => stage.adopt(m));
    const box = new THREE.BoxGeometry(1.4, 2.1, 0.5), cabinet = new THREE.Mesh(box, [black, black, black, black, front, black]);
    cabinet.position.y = 1.05;
    board.add(cabinet);
    board.position.set(BOARD.x, 0, BOARD.z);
    board.rotation.y = Math.PI / 4;
    scene.add(board);
    owned.push(map, black, front, box);
  }
  const jack = i => new THREE.Vector3(((i % 5) - 2) * 0.23, 2.08, 0.05).applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 4).add(board.position);

  // ---- people
  const taken = new Map();   // seat -> person
  const people = CAST.map((c, i) => {
    const group = new THREE.Group(), id = c.name.toLowerCase();
    group.userData = { sitT: 0, seat: 'chair', typing: false, away: false, gaze: 0, bubbleT: 0, handRaised: false, saberLit: false,
      pistolOut: false, mugOn: false, waveStart: 0, swingStart: 0, swingVar: 0, shotStart: 0, emote: null, emoteStart: 0 };
    const body = createBody(group, { look: { ...defaultLook(id + 'sfu'), topColor: 'mine' }, color: c.cord, adopt: stage.adopt, now: true });
    const tag = label(c.name, c.cord);
    group.add(tag);
    scene.add(group);
    const p = { ...c, id, session: i + 1, group, body, tag, seat: null, way: null, peers: new Set(), talking: 0 };
    if (c.at) group.position.set(c.at[0], 0, c.at[1]);
    else { sit(p, freeSeat(c.place, p)); group.position.set(p.seat.x, 0, p.seat.z); group.rotation.y = p.seat.yaw; group.userData.sitT = 1; }
    return p;
  });
  const you = people[0];
  you.group.rotation.y = Math.PI / 2;

  function sit(p, seat) {
    if (p.seat) taken.delete(p.seat);
    p.seat = seat;
    if (seat) { taken.set(seat, p); p.group.userData.seat = seat.kind; }
  }
  // next to somebody rather than alone at the far end
  function freeSeat(place, p) {
    const here = seats.filter(s => s.place === place), used = here.filter(s => taken.has(s) && taken.get(s) !== p);
    const near = s => used.length ? Math.min(...used.map(u => Math.hypot(u.x - s.x, u.z - s.z))) : 0;
    return here.filter(s => !taken.has(s)).sort((a, b) => near(a) - near(b))[0] || null;
  }
  function walk(p, to, seat = null) {
    sit(p, seat);
    const at = p.group.position;
    if (calm) { at.set(to.x, 0, to.z); if (seat) p.group.rotation.y = seat.yaw; return; }
    p.way = wayTo(at, to);
    if (seat) p.way.push({ x: seat.x, z: seat.z });
  }
  function goTo(p, place) {
    const seat = p.seat?.place === place ? p.seat : freeSeat(place, p);
    if (seat && seat !== p.seat) walk(p, seat, seat);
  }

  // ---- who hears whom, and what that asks of the API
  const apart = (a, b) => Math.hypot(a.group.position.x - b.group.position.x, a.group.position.z - b.group.position.z);
  function hears(a, b) {
    const roomA = inRoom(a.group.position), roomB = inRoom(b.group.position);
    if (roomA || roomB) return roomA && roomB;
    return apart(a, b) < (a.peers.has(b) ? OUT_OF_EARSHOT : EARSHOT);
  }
  const log = [];
  function request(verb, p) {
    log.unshift([verb, ` /v1/sessions${verb === 'PATCH' ? '/' + p.session : '  '}  { "peers": [${[...p.peers].map(q => `"${q.id}"`).join(', ')}], … }`]);
    log.length = Math.min(log.length, 9);
  }
  function report() {
    ui.requests.replaceChildren(...log.flatMap(([verb, rest], i) => {
      const b = document.createElement('b');
      b.textContent = verb;
      return [i ? '\n' : '', b, rest];
    }));
    const out = people.reduce((n, p) => n + p.peers.size, 0);
    ui.count.textContent = `${people.length} people send one stream each. soli-sfu sends ${out} back out.`;
    const near = [...you.peers].map(p => p.name);
    ui.say.textContent = near.length ? `You are talking with ${list(near)}.` : 'Nobody is within earshot, so nobody receives you.';
  }
  function reconcile(verb) {
    const next = people.map(p => people.filter(q => q !== p && hears(p, q)));
    let changed = false;
    people.forEach((p, i) => {
      if (next[i].length === p.peers.size && next[i].every(q => p.peers.has(q)) && verb === 'PATCH') return;
      p.peers = new Set(next[i]);
      request(verb, p);
      changed = true;
    });
    if (changed) report();
  }

  // ---- voices: one at a time in each conversation
  const cords = new Map();
  let yourTurn = false;
  const conversationOf = p => {
    const all = new Set([p]);
    for (const q of all) q.peers.forEach(r => all.add(r));
    return [...all];
  };
  function takeTurns(ts) {
    const done = new Set();
    for (const p of people) {
      if (done.has(p)) continue;
      const group = conversationOf(p);
      group.forEach(q => done.add(q));
      if (group.includes(you) && yourTurn) { group.forEach(q => { q.talking = q === you ? ts + 1e3 : 0; }); continue; }
      if (group.some(q => q.talking > ts)) continue;
      const last = group.reduce((a, b) => (b.talking > a.talking ? b : a));
      const next = group.filter(q => q !== you && q !== last && !q.way && q.peers.size);
      const only = group.filter(q => q !== you && q.peers.size && !q.way);
      const speaker = next.length ? next[Math.floor(Math.random() * next.length)] : only[0];
      if (speaker) speaker.talking = ts + 2600 + Math.random() * 2600;
    }
  }
  const mouth = p => new THREE.Vector3(p.group.position.x, 1.62 + p.body.lift(), p.group.position.z);
  function patchCords(ts, dt) {
    const wanted = new Map();
    for (const p of people) {
      if (p.talking <= ts || (!p.peers.size && p !== you)) continue;
      wanted.set(`${p.id}>`, [p, null]);
      p.peers.forEach(q => wanted.set(`${p.id}>${q.id}`, [p, q]));
    }
    for (const [key, [from, to]] of wanted) if (!cords.has(key)) cords.set(key, { ...createCord(scene, from.cord), from, to, t: 0 });
    for (const [key, cord] of cords) {
      const live = wanted.has(key);
      // the voice reaches the board first, then the copies leave it
      cord.t = live ? Math.min(cord.to ? 1.8 : 1, cord.t + dt * 3.2) : 0;
      if (!live) { cord.dispose(); cords.delete(key); continue; }
      const u = cord.material.uniforms, slot = jack(cord.from.session % 5);
      if (cord.to) cord.run(slot, mouth(cord.to)); else cord.run(mouth(cord.from), slot);
      u.plugged.value = calm ? 1 : cord.to ? Math.max(0, cord.t - 0.8) : cord.t;
      if (!calm) u.shift.value += dt * 1.9;
    }
  }

  // ---- one step of everybody
  const turn = (from, to, most) => {
    const d = Math.atan2(Math.sin(to - from), Math.cos(to - from));
    return from + Math.max(-most, Math.min(most, d));
  };
  function step(p, dt, ts) {
    const at = p.group.position, doing = p.group.userData;
    let moved = 0;
    const standing = doing.sitT < 0.25;
    if (p.way && standing) {
      let left = SPEED * dt;
      while (p.way && left > 0) {
        const to = p.way[0], far = Math.hypot(to.x - at.x, to.z - at.z);
        if (far > 0.01) p.group.rotation.y = turn(p.group.rotation.y, Math.atan2(to.x - at.x, to.z - at.z), dt * 9);
        const go = Math.min(far, left);
        if (far > 0) { at.x += (to.x - at.x) / far * go; at.z += (to.z - at.z) / far * go; }
        moved += go; left -= go;
        if (far - go < 0.01) { p.way.shift(); if (!p.way.length) p.way = null; }
        if (!go) break;
      }
    }
    const seated = p.seat && !p.way;
    if (seated) p.group.rotation.y = turn(p.group.rotation.y, p.seat.yaw, calm ? 9 : dt * 11);
    doing.sitT = Math.max(0, Math.min(1, doing.sitT + (seated ? 1 : -1) * (calm ? 1 : dt * 3)));
    const talks = p.talking > ts;
    doing.bubbleT += ((talks ? 1 : 0) - doing.bubbleT) * Math.min(1, dt * 8);
    // eyes on whoever is talking
    const speaker = talks ? null : [...p.peers].find(q => q.talking > ts);
    const look = speaker ? Math.atan2(speaker.group.position.x - at.x, speaker.group.position.z - at.z) - p.group.rotation.y : 0;
    const gaze = Math.atan2(Math.sin(look), Math.cos(look));
    doing.gaze = Math.abs(gaze) < 2.2 ? Math.max(-1.1, Math.min(1.1, gaze)) : 0;
    p.body.step(doing, moved, dt, ts, !calm);
    p.tag.position.y = 2.05 + p.body.lift() + (seated && p.seat.upper ? 0.62 : 0);
    p.tag.renderOrder = talks ? 7 : 6;
    p.tag.userData.talk(talks);
  }

  // ---- the view: the whole floor, or following you where that would be too small
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 300), offset = new THREE.Vector3(11, 11, 11), focus = new THREE.Vector3();
  const pace = createPace(() => resize());
  const right = new THREE.Vector3(1, 0, -1).normalize();
  let follow = false, seen = 1;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(4.5e6 / (w * h))) * pace.scale);
    renderer.setSize(w, h, false);
    const wide = (W + H) * Math.SQRT1_2 + 1.2, tall = wide * 0.577 + 3.1;
    let half = Math.max(tall / 2, wide / 2 / (w / h));
    follow = w / (half * 2 * w / h) < 24;            // pixels per cell
    if (follow) half = h / 32 / 2;
    seen = half;
    camera.top = half; camera.bottom = -half; camera.right = half * w / h; camera.left = -camera.right;
    camera.updateProjectionMatrix();
    const tag = Math.max(1, 0.9 * (half * 2 / h) / 0.0275);   // names stay readable on small screens
    people.forEach(p => p.tag.scale.set(1.75 * tag, 0.574 * tag, 1));
  }
  function aim(dt) {
    const to = follow ? you.group.position : new THREE.Vector3(W / 2, 0, H / 2);
    focus.lerp(to, dt ? Math.min(1, dt * 4) : 1);
    camera.position.copy(focus).add(offset).setY(offset.y + (follow ? 0.8 : 1.35));
    camera.lookAt(focus.x, follow ? 0.8 : 1.35, focus.z);
  }
  resize(); aim(0);

  // ---- the clock
  const view = { firstPerson: false, aloft: false, camOffset: offset, coming: null };
  let raf = 0, last = 0, checked = 0, wandered = 0, next = 0, visible = true, dead = false;
  function draw(ts, dt) {
    daylight.updateSky();
    const hour = daylight.currentHour();
    Object.assign(view, { ts, dt, hour, night: daylight.skyNow.star, lamp: daylight.lampLevel(hour) });
    office.frame(view);
    stage.frame({ ...view, sunLight: daylight.sun, moonLight: daylight.moon, skyLight: daylight.hemi });
    stage.prepare(focus.x, focus.z, people.map(p => p.group));
    daylight.skyDome.visible = false;   // the page shows through
    renderer.render(scene, camera);
  }
  function frame(ts) {
    raf = 0;
    if (dead) return;
    if (!canvas.isConnected) { close(); return; }
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
    last = ts;
    if (!wandered) wandered = ts;
    if (!calm && ts - wandered > WANDER_MS) {
      wandered = ts;
      const [name, place] = WANDER[next++ % WANDER.length];
      goTo(people.find(p => p.name === name), place);
    }
    people.forEach(p => step(p, dt, ts));
    if (ts - checked > 300) { checked = ts; reconcile('PATCH'); }
    takeTurns(ts);
    patchCords(ts, dt);
    aim(calm ? 0 : dt);
    draw(ts, dt);
    pace.frame(ts);
    run();
  }
  function run() { if (!raf && !dead && visible && !document.hidden) raf = requestAnimationFrame(frame); }
  function rest() { cancelAnimationFrame(raf); raf = 0; last = 0; pace.rest(); }

  // ---- what the visitor can do
  const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  on(canvas, 'click', e => {
    const box = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((e.clientX - box.left) / box.width * 2 - 1, 1 - (e.clientY - box.top) / box.height * 2), camera);
    if (!ray.ray.intersectPlane(ground, hit) || hit.x < 0 || hit.z < 0 || hit.x > W || hit.z > H) return;
    const seat = seats.filter(s => !taken.has(s) || taken.get(s) === you)
      .find(s => Math.hypot(s.x - hit.x, s.z - hit.z) < 0.6);
    if (seat) walk(you, seat, seat);
    else walk(you, pointOf(freeNear(hit)));
  });
  ui.places.replaceChildren(...Object.entries(PLACES).map(([place, words]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = `Walk ${words}`;
    on(b, 'click', () => goTo(you, place));
    return b;
  }));
  on(ui.talk, 'click', () => {
    yourTurn = !yourTurn;
    if (!yourTurn) you.talking = 0;
    ui.talk.setAttribute('aria-pressed', String(yourTurn));
    ui.talk.textContent = yourTurn ? 'Stop talking' : 'Talk';
  });

  const sized = new ResizeObserver(() => { resize(); if (!raf) draw(performance.now(), 0); });
  const watched = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) run(); else rest(); });
  sized.observe(canvas); watched.observe(canvas);
  on(document, 'visibilitychange', () => (document.hidden ? rest() : run()));

  function close() {
    if (dead) return;
    dead = true;
    rest(); ending.abort(); sized.disconnect(); watched.disconnect();
    cords.forEach(c => c.dispose());
    people.forEach(p => { p.body.dispose(); p.tag.material.map.dispose(); p.tag.material.dispose(); });
    office.dispose(); stage.dispose(); owned.forEach(o => o.dispose());
    renderer.dispose(); renderer.forceContextLoss();
    delete window.__bfSkyHour;
  }

  reconcile('POST');
  const now = performance.now();
  people.forEach(p => step(p, 0.016, now));
  draw(now, 0.016); draw(now + 400, 0.016);   // the second one has the reflections
  run();
  return { close, people, goTo: place => goTo(you, place) };
}
