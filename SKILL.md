---
name: render-3d
description: Generate a vivid, animated Three.js MECHANISM SIMULATION of a paper idea, algorithm, or architecture as a self-contained HTML file, then serve it, open it, and verify it over multiple temporal frames. Use whenever the user wants to visualize/render an architecture, algorithm, data structure, or research concept in 3D in this repo.
---

# render-3d — staged Three.js mechanism simulations

Produce ONE self-contained `.html` file (CDN imports, no build step), serve it on a local
port, `open` it, and **verify it over time with multi-frame screenshots**. The deliverable is
a SIMULATION of what happens, not a diagram of what talks to what.

## Canonical reference (read before writing)
`demos/2-churn-exploration.html` — the user-rated best example ("Policy churn IS exploration",
built 2026-07-04). Copy its scaffold and its recipe:
- **Comparative side-by-side worlds**: two identical labeled arenas differing in ONE variable
  (frozen vs churning policy) so the mechanism is the visible difference.
- **A real simulation drives everything**: fixed-timestep JS sim (real gridworld, real agent
  steps, real visited-set bookkeeping, seeded PRNG for a deterministic loop) — never canned flashes.
- **Quantities as geometry**: per-cell policy arrows that flip and persist, heat tinting on
  visited tiles, growing coverage bars + live "% / goal ×n" counters that genuinely diverge.
- **Paper numbers on screen**: a facts chip quoting the source ("1 update / 16 env frames · W̄ ≈ 0.1").
- **Staged caption bar** at the bottom narrating beats ("Stage 2/3 …"), synced to the loop,
  plus a status line (episode/update counters, flashing "update k" badge).

## Hard rules (learned from user feedback — violating these gets the work rejected)
1. NO abstract node-graphs / floating glowing spheres. Concrete text-labeled objects only
   (tiles, chips, bars, arrows, meters); abstract blobs at most for whole models/modules.
2. Run the ACTUAL math in JS; recompute the real quantity (argmax, coverage, softmax) each tick.
3. Bottom caption bar narrating the current stage "step k/N", synced to the loop.
4. FIXED front-on camera (slight tilt OK for gridworlds). NO autoRotate. Damped OrbitControls fine.
5. Bloom strength ≤ 0.55.
6. MANDATORY multi-frame verification (below) — a single static screenshot hides temporal emptiness.

## Technical scaffold (always)
- `<script type="importmap">` → `three@0.160.0` + `three/addons/`.
- Renderer: `antialias`, `setPixelRatio(min(dpr,2))`, `ACESFilmicToneMapping`, exposure ~1.1.
- `EffectComposer` + `RenderPass` + `UnrealBloomPass` (strength ≤0.55, radius ~0.55, threshold ~0.16).
- Labels = canvas-texture `Sprite`s (`depthTest:false`, `renderOrder` high) or HTML overlays. No font loaders.
- Large cell grids → `InstancedMesh` with per-instance colors; everything else individual meshes.
- Seed randomness (e.g. mulberry32) so the loop is deterministic and screenshots are reproducible.
- Silence the favicon 404 with an inline `data:` icon.

## Scene-graph contract (required)
Define an explicit `nodes` array; every meaningful element has a **stable string `id`**, `label`,
`type`, `pos`. Expose it as `window.nodes` so notes/voice tooling can address the scene.

## Color palette
tokens/residual `#66e0ff` · norm `#9fb8ff` · Q `#5b8cff` · K `#b06bff` · V `#39d2a0` ·
weights/highlights `#ffd27a` · warm/ffn `#ff9a5c` · output `#5fe0c0` · background `#03040a`–`#070a12`.

## Serve + verify (mandatory)
1. Write the file, then `python3 -m http.server 8731` from the project root (reuse if already up)
   and `open http://localhost:8731/<path>.html`.
2. One-time per session: `cd <scratchpad> && npm install playwright-core` (uses installed Chrome
   via `channel:'chrome'`, no browser download).
3. Capture a temporal sequence (run from the scratchpad dir so playwright-core resolves):
   `node ~/.claude/skills/render-3d/scripts/shoot-seq.mjs <url> <scratchpad>/frames/<name> 6 3000`
4. Read ALL frames and check: no page errors; frames differ meaningfully (bars move, arrows flip,
   counters tick, captions advance); labels readable; scene neither empty nor washed out.
   Iterate on the HTML and re-shoot until every check passes (≥2 look-at-frames iterations).
5. Briefly describe what's on screen, stage by stage, and which node ids are addressable.
