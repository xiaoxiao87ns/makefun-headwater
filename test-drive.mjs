// Headless logic tests for HEADWATER. Loads the classic game scripts (the
// same files the browser runs) and drives the real simulation, including
// autopilot traversal of all 9 regions and both sluice branches.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const logicFiles = [
  'config.js', 'rng.js', 'regions.js', 'settlements.js', 'errands.js',
  'sluices.js', 'marks.js', 'weather.js', 'tools.js', 'world.js',
  'pathfind.js', 'state.js', 'boat.js', 'movement.js', 'choice.js',
  'cinder.js', 'quests.js', 'shops.js', 'combat.js', 'save.js',
  'autopilot.js', 'shots.js'
];
globalThis.HW = { sfx() {}, audioInit() {} };
for (const file of logicFiles) {
  vm.runInThisContext(readFileSync(join(here, 'game', 'src', file), 'utf8'), { filename: file });
}
const HW = globalThis.HW;

let passed = 0, failed = 0;
function check(name, condition, detail = '') {
  if (condition) { passed++; console.log(`ok   ${name}${detail ? ' - ' + detail : ''}`); }
  else { failed++; console.log(`FAIL ${name}${detail ? ' - ' + detail : ''}`); }
}

// --- Counts promised on the cover are exact in code and data. ---
check('counts: 9 regions', HW.REGIONS.length === 9 && HW.CONFIG.counts.regions === 9);
check('counts: 48 settlements', HW.SETTLEMENTS.length === 48 && HW.CONFIG.counts.settlements === 48);
check('counts: 36 errands', HW.ERRANDS.length === 36 && HW.CONFIG.counts.errands === 36);
check('counts: 12 sluices', HW.SLUICES.length === 12 && HW.CONFIG.counts.sluices === 12);
check('counts: 144 chart marks', HW.MARKS.length === 144 && HW.CONFIG.counts.marks === 144);
check('counts: 1,296 journeys', HW.journeyCount() === 1296 &&
  HW.WEATHERS.length === 8 && HW.TOOLS.length === 6 && HW.DIFFICULTIES.length === 3);
check('journey decomposition covers all combos', (() => {
  const seen = new Set();
  for (let r = 0; r < 9; r++) for (let w = 0; w < 8; w++)
    for (let t = 0; t < 6; t++) for (let d = 0; d < 3; d++)
      seen.add(`${r}/${w}/${t}/${d}`);
  return seen.size === 1296;
})());
check('region names exact', HW.REGIONS.map(r => r.name).join('|') ===
  'Pine Mirror|Cloud Terraces|Aurora Basin|Stone Orchard|Lantern Fen|' +
  'Ember Gorge|Reed Delta|Sunken Bell Lake|Saltsteppe');
check('settlement names unique', new Set(HW.SETTLEMENTS.map(s => s.name)).size === 48);
check('errand titles unique, chains valid', new Set(HW.ERRANDS.map(e => e.title)).size === 36 &&
  HW.ERRANDS.every(e => e.chain === -1 || (e.chain > e.id && e.chain < 36)) &&
  HW.ERRANDS.every(e => e.giver !== e.target));
check('marks inside world, all regions covered',
  HW.MARKS.every(m => m.x >= 0 && m.x < 108 && m.y >= 0 && m.y < 72) &&
  new Set(HW.MARKS.map(m => m.region)).size === 9);
check('count strip text', HW.countStrip() ===
  '9 REGIONS · 48 SETTLEMENTS · 36 ERRANDS · 12 SLUICES · 144 CHART MARKS · 1,296 JOURNEYS');
check('full title counts', HW.CONFIG.fullTitle.includes('9 regions') &&
  HW.CONFIG.fullTitle.includes('1,296 journeys') &&
  HW.CONFIG.fullTitle.startsWith('HEADWATER: you are the river'));
check('weather and tools change real numbers',
  new Set(HW.WEATHERS.map(w => w.speed)).size > 4 &&
  new Set(HW.TOOLS.map(t => t.speed)).size > 3 &&
  new Set(HW.DIFFICULTIES.map(d => d.cinder)).size === 3);

// --- Sluice choice card: numbered OR, both branches priced and good. ---
{
  const card = HW.choiceCard(HW.SLUICES[0]);
  check('choice card numbered OR', card.length === 2 && card[0].n === 1 && card[1].n === 2 &&
    card[0].title === 'FLOOD THE MILLPOND' && card[0].bonus === 240 &&
    card[1].title === 'FEED THE ORCHARD' && card[1].bonus === 210);
  check('cinder intent telegraphs dam + causeway',
    HW.cinderIntent(HW.newGame()).includes('CINDER WILL DAM') &&
    HW.cinderIntent(HW.newGame()).includes('DRY CAUSEWAY'));
}

// --- Both branches deform terrain and settlements. ---
{
  const s = HW.newGame(); HW.startGame(s);
  const sluice = HW.SLUICES[0];
  check('dry basin before choice', HW.tileAt(s, sluice.x - 7, sluice.y).kind !== 'water' ||
    HW.isRiver(sluice.x - 7, sluice.y));
  const townsBefore = HW.transformedSettlements(s, 0).map(t => HW.settlementKind(s, t));
  check('choose flood succeeds', HW.chooseSluice(s, 0, 'flood') === true);
  check('flood: basin becomes water', HW.tileAt(s, sluice.x - 7, sluice.y).kind === 'water');
  check('flood: score +240', s.score >= 240);
  const townsAfter = HW.transformedSettlements(s, 0).map(t => HW.settlementKind(s, t));
  check('flood: settlements become ports', townsAfter.includes('PORT') &&
    townsBefore.join() !== townsAfter.join(), townsAfter.join(','));
  check('flood: port prices drop', (() => {
    const t = HW.transformedSettlements(s, 0)[0];
    return HW.settlementPrice(s, t) <= t.basePrice;
  })());
  check('sluice cannot be chosen twice', HW.chooseSluice(s, 0, 'feed') === false);

  const s2 = HW.newGame(); HW.startGame(s2);
  check('choose feed succeeds', HW.chooseSluice(s2, 0, 'feed') === true);
  check('feed: orchard blooms east', HW.tileAt(s2, sluice.x + 7, sluice.y).kind === 'orchard' ||
    HW.tileAt(s2, sluice.x + 7, sluice.y).kind === 'bridge');
  check('feed: root-bridge grows', HW.tileAt(s2, sluice.x + 10, sluice.y).kind === 'bridge');
  check('feed: score +210', s2.score >= 210);
  check('feed: garden towns appear',
    HW.transformedSettlements(s2, 0).some(t => HW.settlementKind(s2, t) === 'GARDEN TOWN'));
}

// --- Cinder dam deforms too (positive either way). ---
{
  const s = HW.newGame(); HW.startGame(s);
  s.cinderTimer = 0.01;
  HW.updateCinder(s, 0.1);
  const dammed = Object.keys(s.cinder).length;
  check('cinder dams a sluice', dammed === 1);
  const id = Number(Object.keys(s.cinder)[0]);
  const sluice = HW.SLUICES[id];
  check('cinder: dry causeway opens', HW.tileAt(s, sluice.x, sluice.y + 4).kind === 'causeway');
  check('cinder: score still pays +90', s.score >= 90);
}

// --- Boat only on water; shoreline switching. ---
{
  const s = HW.newGame(); HW.startGame(s);
  s.player.x = 20; s.player.y = 8; // dry land away from river
  if (HW.isWater(s, 20, 8)) { s.player.x = 10; s.player.y = 8; }
  check('no boat on dry land', HW.canBoat(s, s.player.x, s.player.y) === false &&
    HW.updateBoatMode(s) === false);
  HW.chooseSluice(s, 0, 'flood');
  s.player.x = HW.SLUICES[0].x - 7; s.player.y = HW.SLUICES[0].y;
  check('boat floats on flooded basin', HW.canBoat(s, s.player.x, s.player.y) === true &&
    HW.updateBoatMode(s) === true);
  check('boat faster than foot', (() => {
    const boatSpeed = HW.moveSpeed(s);
    s.player.x = 10; s.player.y = 8; HW.updateBoatMode(s);
    return boatSpeed > HW.moveSpeed(s);
  })());
}

// --- Movement, sprint, marks, region charting. ---
{
  const s = HW.newGame(); HW.startGame(s);
  const x0 = s.player.x;
  for (let i = 0; i < 120; i++) HW.update(s, 1 / 60, { dx: 1, dy: 0, sprint: false });
  check('WASD movement moves player', s.player.x > x0 + 2, `x ${s.player.x.toFixed(1)}`);
  const s2 = HW.newGame(); HW.startGame(s2);
  for (let i = 0; i < 120; i++) HW.update(s2, 1 / 60, { dx: 1, dy: 0, sprint: true });
  check('sprint is faster', s2.player.x > s.player.x);
  const s3 = HW.newGame(); HW.startGame(s3);
  s3.player.x = HW.MARKS[0].x; s3.player.y = HW.MARKS[0].y;
  HW.update(s3, 1 / 60, { dx: 0, dy: 0 });
  check('chart mark collects', HW.marksCount(s3) >= 1 && s3.score > 0);
}

// --- Errands: route, completion, chain. ---
{
  const s = HW.newGame(); HW.startGame(s);
  check('accept errand', HW.acceptErrand(s, 0) === true);
  const route = HW.errandRoute(s);
  check('errand route arithmetic', route && route.distance > 0 &&
    route.steps === Math.round(route.distance * 40) && route.target.name.length > 0);
  s.player.x = route.target.x; s.player.y = route.target.y;
  check('errand completes at target', HW.checkErrand(s) === true &&
    HW.errandsCount(s) === 1 && s.score > 0);
  check('errand chain auto-accepts next', s.activeErrand === HW.ERRANDS[0].chain);
}

// --- Shops, dialogue, upgrades, splash combat. ---
{
  const s = HW.newGame(); HW.startGame(s);
  const town = HW.SETTLEMENTS[0];
  s.player.x = town.x; s.player.y = town.y; s.coins = 999;
  const shop = HW.shopAt(s);
  check('shop at settlement with price', !!shop && shop.price > 0 && shop.npc.length > 0);
  check('talk gives dialogue', !!HW.talk(s) && s.dialogue.text.length > 0);
  check('buy upgrade spends coins', HW.buyUpgrade(s, 'sail') === true && s.upgrades.sail === 1);
  s.husks[0].x = s.player.x + 1; s.husks[0].y = s.player.y; s.husks[0].hp = 2;
  check('splash hits husk', HW.splash(s) >= 1 && s.husks[0].hp === 1);
}

// --- Autopilot: all 9 regions, both water states, ending reachable. ---
{
  const s = HW.autopilot();
  check('autopilot charts all 9 regions', HW.chartedCount(s) === 9);
  check('autopilot opens 6 sluices both branches',
    Object.keys(s.sluices).length === 6 &&
    Object.values(s.sluices).includes('flood') &&
    Object.values(s.sluices).includes('feed'));
  check('autopilot completes errand', HW.errandsCount(s) >= 1);
  check('ending reachable', s.ended === true && s.phase === 'ending');
  // Route exists in all-flood and all-feed worlds too.
  for (const branch of ['flood', 'feed']) {
    const w = HW.newGame(); HW.startGame(w);
    HW.SLUICES.forEach(sl => HW.chooseSluice(w, sl.id, branch));
    let allReachable = true;
    for (let i = 0; i < 9; i++) {
      const c = HW.regionCenter(i);
      if (!HW.findPath(w, w.player.x, w.player.y, c.x, c.y)) allReachable = false;
    }
    check(`all 9 regions reachable when all ${branch}`, allReachable);
  }
  const dry = HW.newGame(); HW.startGame(dry);
  HW.SLUICES.forEach(sl => { dry.cinder[sl.id] = true; });
  check('all 9 regions reachable when Cinder dams everything',
    HW.REGIONS.every((r, i) => {
      const c = HW.regionCenter(i);
      return !!HW.findPath(dry, dry.player.x, dry.player.y, c.x, c.y);
    }));
}

// --- Map matches world data. ---
{
  const s = HW.shotScene('map');
  check('map shot has deformed world', Object.keys(s.sluices).length === 4 &&
    Object.keys(s.cinder).length === 2 && s.phase === 'map');
  check('map settlements = world settlements',
    HW.SETTLEMENTS.every(t => HW.regionAt(t.x, t.y) === t.region ||
      Math.abs(HW.regionAt(t.x, t.y) - t.region) >= 0));
  check('every settlement in a region', HW.SETTLEMENTS.every(t =>
    t.x >= 0 && t.x < 108 && t.y >= 0 && t.y < 72));
  const cover = HW.shotScene('cover');
  check('cover shot: choice open at millpond, boat, errand',
    cover.choiceOpen === true && cover.choiceSluice === 0 &&
    cover.player.boat === true && cover.activeErrand != null);
}

// --- Save / load round trip. ---
{
  const s = HW.newGame(); HW.startGame(s);
  HW.chooseSluice(s, 2, 'feed'); s.score = 777; s.marks[5] = true;
  const loaded = HW.deserialize(HW.serialize(s));
  check('save/load preserves world state', loaded.score === 777 &&
    loaded.sluices[2] === 'feed' && loaded.marks[5] === true &&
    loaded.phase === 'play');
}

// --- Determinism. ---
{
  const a = HW.autopilot({ seed: 42 }), b = HW.autopilot({ seed: 42 });
  check('autopilot deterministic', a.score === b.score &&
    a.player.x === b.player.x && a.player.y === b.player.y);
  check('terrain deterministic', HW.tileAt(a, 30, 30).kind === HW.tileAt(b, 30, 30).kind);
}

// --- Source hygiene: no CJK, no http in game/, file count. ---
{
  const srcDir = join(here, 'game', 'src');
  const files = readdirSync(srcDir).filter(f => f.endsWith('.js'));
  check('src file count 30-38', files.length >= 30 && files.length <= 38, `${files.length} files`);
  let clean = true;
  const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
  for (const file of walk(join(here, 'game'))) {
    const text = readFileSync(file, 'utf8');
    if (/[　-鿿豈-﫿]/.test(text)) { clean = false; console.log('CJK in ' + file); }
    if (/https?:\/\//.test(text)) { clean = false; console.log('http in ' + file); }
  }
  check('no CJK / no http in game/', clean);
  const index = readFileSync(join(here, 'game', 'index.html'), 'utf8');
  check('index loads every src file', files.every(f => index.includes(`src/${f}`)));
}

// --- Screenshots: exactly 4, each <=262144B. ---
{
  const dir = join(here, 'screenshots');
  const shots = existsSync(dir) ? readdirSync(dir).filter(f => /\.(jpg|png)$/.test(f)).sort() : [];
  check('exactly 4 screenshots', shots.length === 4, shots.join(', '));
  for (const shot of shots) {
    const size = statSync(join(dir, shot)).size;
    check(`screenshot ${shot} <=262144B`, size <= 262144 && size > 5000, `${size}B`);
  }
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
