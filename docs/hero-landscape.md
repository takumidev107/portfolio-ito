# Dream lake hero background

- Website assets: `public/landing/hero-dream-lake.webp` and `public/landing/hero-dream-lake-960.webp`.
- Generated with the built-in `image_gen` tool on 2026-12-14; no CLI or API fallback was used.
- An original imagined landscape, not a photograph of an identified place.
- WebP derivatives preserve the composition; the smaller file is resized for portrait screens. Browser cropping uses `object-fit: cover`. On portrait screens, the landscape fills the upper 66svh and fades into blue behind the text.
- `Hero.tsx` serves the decorative picture with high fetch priority and selects the smaller asset for portrait screens. Production asset paths use `/proworks/landing/`.
- The existing particle canvas uses CSS screen blending so its black clear color falls away and the sculpture and bloom remain visible above the landscape. The picture also remains visible if WebGL fails.
- Blue overlays preserve text contrast and blend into the hero's blue base on tall mobile layouts. The loader and navigation use matching blue tones.

## Final generation prompt

Use case: photorealistic-natural.
Asset type: full-bleed website hero background, widescreen landscape, 16:9 composition.
Primary request: replace a flat black website backdrop with a real-world landscape that feels quietly dreamlike and fantastical.
Scene/backdrop: a secluded alpine lake before sunrise, surrounded by receding mountain ridges, low drifting mist above still water, a small natural rocky shoreline at the lower edges. The mountains and water must have photographic texture and believable atmospheric perspective.
Lighting/mood: ethereal blue-hour dawn, diffused lavender and pale rose light breaking through the mist on the distant horizon, subtle luminous cyan reflections in the lake; serene, immersive, otherworldly but grounded in a real place.
Composition/framing: expansive wide scene, horizon in the lower middle. Darker muted slate-blue open sky and restrained texture on the left third so white Japanese website text can be overlaid legibly. The central and center-right sky should remain uncluttered for a glowing particle sculpture that will be added separately by the website. Mountains frame the far edges and recede toward the luminous center; water occupies the lower third. Let the landscape remain clearly visible and colored rather than nearly black.
Color palette: misty teal, dusty periwinkle, cool blue, restrained pale lavender and peach dawn highlights.
Style/medium: cinematic fine-art landscape photography, natural rock and water detail, delicate volumetric fog, elegant restrained fantasy atmosphere, no illustration or cartoon.
Constraints: environment only. No people, animals, buildings, roads, typography, UI, letters, logos, watermarks, particle sculptures, giant moon, planets, or floating islands. No flat black background.
