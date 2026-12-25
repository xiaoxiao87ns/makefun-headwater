# HEADWATER: you are the river - flood the millpond to float the barge, or feed the orchard to grow the bridge · 9 regions · 48 settlements · 36 errands · 12 sluices · 144 chart marks · 1,296 journeys

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/xiaoxiao87ns/makefun-headwater/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/xiaoxiao87ns/makefun-headwater/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

You are the river warden of a nine-region valley, and **the river itself is your tool**. At each of **12 great sluices** you choose where the water goes, and the world physically changes: dry basins flood into sailing lakes, millponds rise and float barges, orchards bloom and grow root-bridges, marshes drain into causeways, and settlements become ports or garden towns — buildings, NPCs, prices and errands all change visibly. The blue river ribbon visibly reroutes across the terrain.

At every sluice a numbered choice card prices both routes, and both are good:

- **1 FLOOD THE MILLPOND +240** — barge route opens, 3 settlements become ports, fish market
- **2 FEED THE ORCHARD +210** — root-bridge grows, bee market, shortcut over the gorge

Drought warden **Sister Cinder** races you to the sluices. Her intent is telegraphed in the HUD ("CINDER WILL DAM THE NEXT SLUICE — A DRY CAUSEWAY WILL OPEN"), and her dams deform the world too: dry shortcuts and salt flats with treasure. Positive either way. You travel on foot and by boat — the boat only floats on water, much of it water you made — so route choice is literally world-shaping.

## The open world

One large scrolling valley, all **9 regions** connected, each with its own biome, palette and horizon landmark: Pine Mirror, Cloud Terraces, Aurora Basin, Stone Orchard, Lantern Fen, Ember Gorge, Reed Delta, Sunken Bell Lake, Saltsteppe. Day cycle with dawn and dusk palettes, **8 weathers** with real effects on speed, sight and chart-mark value, a minimap and a full map screen that matches the world (river state, route line to your errand, settlement icons that change when flooded or bloomed).

- **48 settlements** — named towns with NPCs, dialogue, and shops whose prices follow the water: ports are cheap, garden towns cheaper than villages, causeway towns dear.
- **36 errands** — named, chained giver-to-target deliveries with a route line in the world and on the map, distance arithmetic in the tracker, and rewards that change with your boat.
- **12 sluices** — flood or feed; terrain, settlements, prices and routes deform on the spot.
- **144 chart marks** — collectibles scattered across all 9 regions.
- **6 boats and tools** — Warden Skiff, Barge of Bells, Root Raft, Splash Staff, Lantern Sail, Causeway Boots, each with a real effect. Upgrades at settlements.
- **1,296 journeys** — 9 regions × 8 weathers × 6 boats/tools × 3 difficulties, every factor changing real numbers.
- Drought husks drift in from the dry places; splash them soft with your staff. No harsh death: the river washes you back to shore. Chart all 9 regions and open 6 sluices to ring the Sunken Bell, then free-roam the valley you shaped.

## Controls

- **WASD / arrows / click**: travel (foot and boat switch at the shoreline)
- **Shift**: sprint · **1/2**: sluice choice · **Space**: splash husks
- **E**: talk / take errand · **B**: buy upgrade · **T**: swap boat/tool
- **M**: full map · **C**: codex · **L**: ledger · **H**: help · **P**: pause · **N**: mute
- **F5 / F9**: save / load (localStorage) · **Tab** on title: difficulty

## Content counts

**9 regions · 48 settlements · 36 errands · 12 sluices · 144 chart marks · 1,296 journeys** — exact in the region, settlement, errand, sluice, mark, weather, tool and difficulty data and checked by `test-drive.mjs`, which also verifies both sluice branches deform terrain and settlements, boat-only-on-water, errand chain completion, autopilot traversal of all 9 regions in both water states, map data matching the world, save/load, determinism, no external references, and screenshot count/size.

## Tech notes

Static files, no build step, no network: open `game/index.html` in a desktop browser (works from `file://`). Canvas 1280×800 top-down angled tile world, 40 single-job classic scripts under `game/src/` (config, rng, regions, settlements, errands, sluices, marks, weather, tools, world, pathfind, state, boat, movement, choice, cinder, quests, shops, combat, save, autopilot, draw-utils, landmark-art, terrain-art, destination-art, river-art, props-art, settlement-art, character-art, minimap, choice-card, hud, screens, map-screen, codex, ledger, audio, shots, input, main). Procedural WebAudio: sluice arpeggios, errand chimes, splashes, Cinder's low dam notes. Screenshots are deterministic real renders via `?shot=cover|map|codex|ledger`. `node main.ts` copies `game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (or `./output`) and writes `dossier.json` with the kit's `buildDossier`. MIT licensed.
