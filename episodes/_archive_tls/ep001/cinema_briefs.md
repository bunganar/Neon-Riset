# EP001 — cinema-skill shot briefs

Route: **neither Higgsfield nor Blender is connected** (checked 2026-12-10; Blender is not installed). These briefs are Step 3 of the cinema-skill method. Build needs Blender (install + connector, or paste-in Python script). Reference frames need a Higgsfield image-generation connector; without it, approval is on the written frame description below.

Shared look (CLAUDE.md series look + documentary recipe fixes): dark moody base, teal-cyan for water and flow, warm sepia for historical elements (Tunnels 1 and 2), very low grain, soft bloom on bright edges only (no flat outer glow), gentle vignette, light haze so light shows as cones. Lit backdrop, never a 3D demo on black. Key + rim + a little fill. Callouts: thin white leader lines to a bold label with a lighter sub-line, medium-weight sans serif, square to camera, inside frame at first/middle/last frame. Only verified numbers (research.md). Silent.

Hardware note: GTX 1650, 4 GB VRAM. Cycles at 4K will be slow; time one frame first and keep each shot under 3 hours (lower samples before resolution). GPU is busy with the voiceover render until it finishes.

---

## Shot A — Van Cortlandt valve chamber (B32 wide, B33 interior)

```
Shot: ep001_valve_chamber, 6 s (180 frames) + 6 s (180 frames), 3840x2160, 30 fps, Cycles
Design (A1, B32): a long rock-cut cavern seen from one end, three-quarter view. Concrete floor, raw grey schist walls with wet sheen, rows of large dark-green steel conduits running the length, big valve wheels and flowmeter housings at intervals. Above the cavern a thin cut-away slice of earth and a park surface (grass, a few bare trees) shows how deep it is. Callouts: "Van Cortlandt valve chamber" / "250 ft below the park"; "620 ft long" / "42.5 ft wide · 41 ft high".
Design (A2, B33): inside, low angle down an aisle of conduits. Teal light moving inside translucent sections of two pipes (flow). Callouts: "96-inch conduits" / "valves · flowmeters"; "Catskill + Delaware" / "controls the daily flow".
Animation: A1 slow push-in from the park surface down to the chamber (first 2 s the ground slice dissolves), 20° orbit for the rest; callouts reveal one after another at 2.5 s and 3.5 s. A2 slow dolly down the aisle, valve wheel in foreground turns a quarter turn at 2 s; callouts at 1.5 s and 3 s.
Lighting: cold work lights on the ceiling every 40 ft as key (practicals), warm sepia rim from the far end, faint fill; haze so each work light throws a cone.
Finish: single cool grade, soft bloom on practicals, very low grain, gentle vignette.
Assets: hard-surface only (pipes, valves, cavern) — built from scratch, no supplied models needed.
Output: episodes/ep001/renders/3d/valve_chamber/ (MP4 + frames).
```

Reference-frame prompt (for Higgsfield, GPT Image 2.6, 4K, 16:9): "Cinematic documentary still of a vast underground valve chamber carved in grey schist 250 feet below a city park: a 620-foot-long concrete cavern lined with rows of huge dark-green steel water conduits, giant valve wheels and flowmeter housings, cold work lights in haze casting light cones, wet rock walls, a thin cut-away slice of earth and grass visible above the cavern roof. Dark moody palette with teal-cyan glow inside two translucent pipe sections and a warm sepia rim light at the far end. Thin white callout lines to labels: 'Van Cortlandt valve chamber' / '250 ft below the park', '620 ft long' / '42.5 ft wide · 41 ft high'. Very low grain, soft bloom, gentle vignette, shallow depth of field."

## Shot B — Opening / closing city cutaway (B2, B66)

```
Shot: ep001_city_cutaway, 7 s (210 frames) ×2 variants, 3840x2160, 30 fps, Cycles
Design: night city grid (simple block massing, lit windows) seen from 30° above. The ground plane turns to glass, revealing bedrock layers; far below, two old sepia-lit tunnels (B2). Variant B66 adds a third tunnel with teal flow. Callout (B2): "City Tunnel No. 1" / "in service since 1917".
Animation: slow push-in; ground fades to transparent 1–3 s; tunnels light from the far end toward camera 3–5 s; callout at 4.5 s. B66: teal flow travels along Tunnel 3 from 1.5 s.
Lighting: cool moonlight key, city glow from above, sepia practicals inside tunnels, haze between rock layers.
Finish: series finish.
Assets: procedural city blocks and rock strata.
```

## Shot C — Stage 1 cross-section (B21)

**Moved to Remotion 2026-12-11** (`remotion/src/ep001/diagrams.tsx`, `ep001-section`). Brief kept for reference.

```
Shot: ep001_stage1_section, 5 s (150 frames)
Design: circular concrete-lined tunnel in bedrock, cut open along its length. Depth gauge on the left with marks "250 ft" and "800 ft". Two city-bus silhouettes inside for scale. Callout: "24 ft diameter" / "steps down to 20 ft".
Animation: 15° orbit; gauge ticks draw top to bottom 0.5–2 s; buses fade in 2.5 s; callout 3 s.
Lighting: cold key from upper left, sepia rim, haze in the tunnel.
```

## Shot D — TBM lowered in sections (B39)

```
Shot: ep001_tbm_lowered, 8 s (240 frames)
Design: vertical shaft from a street-level work site down to a rock tunnel. Three TBM sections (cutterhead with disk cutters, main body, back-up gantry) descend on crane cables and join on the tunnel floor. Callout: "Tunnel boring machine" / "up to 85 ft long".
Animation: camera drifts down the shaft with the cutterhead (0–4 s), then pulls back as sections join (4–7 s); callout 6 s.
Lighting: daylight spill from the shaft top, work lights below, haze.
```

## Shot E — Final shafts 17B and 18B (B49, B50)

```
Shot: ep001_final_shafts, 6 s (180 frames) ×2
Design (B49): Queens street block cut away; two vertical shafts dropping to the tunnel. Callouts: "Shaft 17B" / "Long Island City", "Shaft 18B" / "Maspeth", "more than 600 ft deep".
Design (B50): single shaft section: top band of frosted white soil ("frozen soft ground" / "top 40–60 ft"), below it rock with drill holes and blast marks ("explosives" / "below about 100 ft").
Animation: B49 slow push-in, shafts draw downward 1–3 s. B50 slow vertical pan top to bottom; frost shimmer at top; labels as reached.
Lighting: cool key, frost catches a white rim; warm work light at shaft bottom.
```

## Shot F — Three tunnels, Tunnel 2 drains (B58)

**Moved to Remotion 2026-12-11** (`ep001-tunnel2-drains`). Brief kept for reference.

```
Shot: ep001_tunnel2_drains, 6 s (180 frames)
Design: three tunnels side by side in rock, open cutaway. Tunnel 3 teal and flowing; Tunnels 1 and 2 sepia. Tunnel 2's water level drops to empty, revealing its interior wall. Callout: "City Tunnel No. 2" / "first shutdown in 85 years (Gothamist, 2021)".
Animation: 20° orbit; drain from 1.5 s to 4.5 s; callout at 4 s.
```

Remaining `[3D]` beats (B29 risers, B41 Manhattan cutaway) reuse the rig from Shot B and the section from Shot C.
