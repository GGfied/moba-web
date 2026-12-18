import * as THREE from 'three';
import { ARENA, TEAM, TICK } from '../shared/constants.js';
import { getHero } from '../heroes/index.js';

function makeEntity(id, team, heroId, x, z) {
  const hero = getHero(heroId);
  const abilityCds = {};
  for (const a of hero.abilities) abilityCds[a.id] = 0;
  return {
    id,
    team,
    heroId,
    hp: hero.maxHp,
    maxHp: hero.maxHp,
    x,
    z,
    rotY: team === TEAM.PLAYER ? Math.PI / 2 : -Math.PI / 2,
    alive: true,
    moveSpeed: hero.moveSpeed,
    basicCd: 0,
    abilityCds,
    intent: { mx: 0, mz: 0 },
    shieldHp: 0,
    shieldT: 0,
    slowMul: 1,
    slowT: 0,
  };
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ playerHeroId: string, aiHeroId: string }} opts
 */
export function initGame(canvas, opts) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1220);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  camera.position.set(0, 28, 28);
  camera.lookAt(0, 0, 0);

  const ambient = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(ambient);
  const dir = new THREE.DirectionalLight(0xffffff, 0.9);
  dir.position.set(10, 20, 8);
  scene.add(dir);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(ARENA.halfSize * 2, ARENA.halfSize * 2),
    new THREE.MeshStandardMaterial({ color: 0x14532d }),
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const grid = new THREE.GridHelper(ARENA.halfSize * 2, 20, 0x22c55e, 0x166534);
  grid.position.y = 0.02;
  scene.add(grid);

  /** @type {Map<string, THREE.Group>} */
  const meshes = new Map();

  function addHeroMesh(entity) {
    const hero = getHero(entity.heroId);
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.45, 1.1, 4, 8),
      new THREE.MeshStandardMaterial({ color: hero.color }),
    );
    body.position.y = 1;
    g.add(body);
    const nose = new THREE.Mesh(
      new THREE.ConeGeometry(0.2, 0.5, 6),
      new THREE.MeshStandardMaterial({ color: 0xffffff }),
    );
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 1.1, 0.55);
    g.add(nose);
    scene.add(g);
    meshes.set(entity.id, g);
  }

  let entities = [];
  let time = 0;
  let winnerTeam = null;
  let keys = new Set();

  function reset() {
    entities = [
      makeEntity('player', TEAM.PLAYER, opts.playerHeroId, -12, 0),
      makeEntity('ai', TEAM.AI, opts.aiHeroId, 12, 0),
    ];
    for (const m of meshes.values()) scene.remove(m);
    meshes.clear();
    for (const e of entities) addHeroMesh(e);
    time = 0;
    winnerTeam = null;
  }

  reset();

  function onKeyDown(e) {
    keys.add(e.code);
  }
  function onKeyUp(e) {
    keys.delete(e.code);
  }
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) {
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    }
  }

  function samplePlayerIntent() {
    const p = entities.find((e) => e.id === 'player');
    if (!p?.alive) return;
    let mx = 0;
    let mz = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) mz -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) mz += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) mx -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) mx += 1;
    const len = Math.hypot(mx, mz);
    if (len > 0) {
      mx /= len;
      mz /= len;
      p.rotY = Math.atan2(mx, mz);
    }
    p.intent = { mx, mz };
  }

  function applyMovement(dt) {
    const h = ARENA.halfSize - 0.5;
    for (const e of entities) {
      if (!e.alive) continue;
      const speed = e.moveSpeed * (e.slowMul ?? 1);
      const mx = e.intent?.mx ?? 0;
      const mz = e.intent?.mz ?? 0;
      e.x += mx * speed * dt;
      e.z += mz * speed * dt;
      e.x = Math.max(-h, Math.min(h, e.x));
      e.z = Math.max(-h, Math.min(h, e.z));
      const mesh = meshes.get(e.id);
      if (mesh) {
        mesh.position.set(e.x, 0, e.z);
        mesh.rotation.y = e.rotY;
      }
    }
  }

  function followCamera() {
    const p = entities.find((e) => e.id === 'player');
    if (!p) return;
    const tx = p.x;
    const tz = p.z + 22;
    const ty = 26;
    camera.position.x += (tx - camera.position.x) * 0.08;
    camera.position.z += (tz - camera.position.z) * 0.08;
    camera.position.y += (ty - camera.position.y) * 0.08;
    camera.lookAt(p.x, 0.5, p.z);
  }

  return {
    reset,
    getState() {
      return {
        entities: entities.map((e) => e),
        time,
        winnerTeam,
      };
    },
    setWinner(team) {
      winnerTeam = team;
    },
    /** Player combat helpers read keys */
    wantsBasic() {
      return keys.has('Space') || keys.has('KeyJ');
    },
    wantsAbility(slot) {
      if (slot === 0) return keys.has('KeyQ') || keys.has('Digit1');
      if (slot === 1) return keys.has('KeyE') || keys.has('Digit2');
      return false;
    },
    /** @param {number} dt */
    stepMovement(dt) {
      const d = Math.min(dt, TICK.maxDt);
      time += d;
      samplePlayerIntent();
      applyMovement(d);
      followCamera();
    },
    render() {
      resize();
      renderer.render(scene, camera);
    },
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      renderer.dispose();
    },
  };
}
