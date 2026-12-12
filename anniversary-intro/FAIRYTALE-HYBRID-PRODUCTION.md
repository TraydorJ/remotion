# OUR LITTLE UNIVERSE — Hybrid Fairytale Opening

## Creative lock

- Direction: hybrid hand-painted storybook illustration + softly dimensional cinematic animated environment.
- Mood: whimsical fairytale, intimate, emotionally warm, quietly wondrous.
- Palette: midnight blue, muted lavender, dusty rose, warm parchment, champagne gold.
- Target: 15 seconds, 1920×1080, 30 fps, 450 frames, H.264 MP4.
- Sound: original/licensed fairytale orchestral cue with delicate bells, celesta, pizzicato detail, warm strings and a gentle crescendo. Do not use unlicensed film scores or recognizable franchise themes.
- Continuity: preserve the established Lovable visual identity; this opening must transition into the existing illustrated interactive map.

## Storyboard / timing

| Time | Frames | Picture | Motion / sound |
|---|---:|---|---|
| 00:00–00:03 | 0–89 | Deep midnight sky, layered lavender clouds, two distant stars | Slow fade-in; stars breathe softly; one delicate celesta note |
| 00:03–00:06 | 90–179 | Two stars draw a fine golden heart constellation | Gentle orbital camera drift; stardust trails; bells enter |
| 00:06–00:10 | 180–299 | Reveal the floating storybook island above clouds; golden river/path and symbolic cinema, seaside, café and garden landmarks | Slow forward camera push; path lights sequentially; strings bloom |
| 00:10–00:13 | 300–389 | The universe brightens; landmarks glow as tiny memory-lights | Subtle parallax, floating particles, soft orchestral lift |
| 00:13–00:15 | 390–449 | Title: “OUR LITTLE UNIVERSE”; subtitle: “A universe made of us.” | Elegant title fade and restrained shimmer; final frame composed to match the map-entry transition |

## Art production — Apixel

1. Generate one master 16:9 establishing environment at 4K. This is the composition and palette anchor.
2. Review it before generating derivatives. Do not generate all assets before visual approval.
3. From the approved master, create coordinated plates/crops for:
   - starfield + layered twilight clouds;
   - heart-shaped constellation in open sky;
   - floating island with glowing golden river;
   - symbolic memory landmarks (cinema pavilion, seaside cove, café nook, starlit garden);
   - clean title-safe plate with no baked-in typography.
4. Keep all title copy out of generated artwork; add text in Remotion for crisp, editable typography.
5. Preserve a consistent painterly texture, lighting direction, scale, palette and landmark design across every derivative.

## Remotion implementation

- Keep the composition isolated in `anniversary-intro/`; do not modify the Remotion framework itself.
- Update the existing `Intro` composition from 300 to 450 frames after the approved image assets are available.
- Use the Apixel master artwork as the environment plate; layer independent parallax planes, animated star points, heart-constellation strokes, golden path glows, firefly particles, and title/subtitle.
- Use deterministic seeded positions for all particles so renders are reproducible.
- Use Remotion frame-based interpolation/spring timing only; avoid wall-clock animation.
- Keep title and essential detail within a mobile-safe center area; test a 16:9 render and a center-cropped 9:16 preview before finalizing.
- Add the original/licensed fairytale score as a separate audio asset; synchronize the constellation reveal, world reveal and title cadence to musical accents.
- End on a frame whose framing and palette can dissolve/cut into the app's actual illustrated map. Do not invent a false in-app map layout.

## Quality gates

- Review a contact sheet at key frames: 0, 89, 179, 299, 389, 449.
- Verify title spelling, no generated text artifacts, no visual flicker, no abrupt exposure changes, no particle popping, and no landmark drift.
- Confirm the MP4 is exactly 15 seconds, 1920×1080, 30 fps, H.264, with audible but non-clipping music.
- Confirm the last frame can transition into the actual map; if not, adjust the end composition.
- Keep the existing `anniversary-intro/first-cut` and `main` branches unchanged. Render and review from this dedicated branch.

## Current production state

- [x] Hybrid fairytale art direction confirmed.
- [x] Fairytale soundtrack direction confirmed.
- [x] Dedicated working branch created: `anniversary-intro/fairytale-hybrid`.
- [x] Apixel master establishing artwork request submitted (4K, 16:9); generation is pending in the Apixel widget.
- [ ] Review/approve the master artwork.
- [ ] Generate coordinated supporting plates from the approved master.
- [ ] Implement the 15-second composition and audio.
- [ ] Render, inspect, revise and export the final MP4.
- [ ] Integrate the approved opening into the OUR LITTLE UNIVERSE app.
