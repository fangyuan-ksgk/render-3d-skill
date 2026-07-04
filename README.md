# render-3d — staged Three.js mechanism simulations

A [Claude Code skill](https://docs.anthropic.com/en/docs/claude-code) that turns paper ideas,
algorithms, and architectures into **animated Three.js mechanism simulations** — self-contained
HTML, no build step — and then **verifies them over time** with multi-frame headless screenshots.

Not node-graphs. The skill's hard rules (learned from real feedback):

- concrete text-labeled objects (tiles, bars, arrows, meters) — never abstract floating spheres
- the ACTUAL math runs in JS each tick (real sims, seeded PRNG, deterministic loops)
- comparative side-by-side worlds when the claim is a contrast
- a staged caption bar narrating the loop, the paper's real numbers on screen
- fixed camera, bloom ≤ 0.55
- mandatory verification: 6 temporal frames captured and inspected before calling it done

Canonical demo: `demos/2-churn-exploration.html` — "Policy churn IS exploration" (Schaul et al.,
NeurIPS 2022): twin gridworlds, both ε = 0; the frozen greedy policy stays trapped at 6% coverage
while the churning policy sweeps the maze.

## Install (one line)

```bash
git clone https://github.com/fangyuan-ksgk/render-3d-skill ~/.claude/skills/render-3d
```

Next Claude Code session picks it up automatically. For a single project instead, clone into
`<repo>/.claude/skills/render-3d`.

## Runtime prerequisites (for the screenshot verifier)

- Google Chrome installed (`scripts/shoot-seq.mjs` uses playwright-core with `channel:'chrome'` — no browser download)
- one-time `npm install playwright-core` in the working/scratch directory you run it from

## Use

In Claude Code: ask to "render/visualize <paper idea> in 3D" — the skill triggers, writes one
HTML file, serves it on :8731, opens it, and iterates against its own frame captures.
