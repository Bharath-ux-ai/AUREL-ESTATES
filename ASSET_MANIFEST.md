# AUREL ESTATES — Asset Manifest

All architectural visuals in this workspace are bespoke AI-generated demonstration photography created exclusively for AUREL ESTATES to illustrate a cohesive modern tropical architectural language (natural limestone, split basalt, warm Burmese teak, dark bronze mullions, and lush Coimbatore foliage).

## 1. Available Visual Assets (`public/images/`)

| Asset Path | Usage | Aspect Ratio | Status |
|---|---|---|---|
| `/images/hero/hero-poster.jpg` | Homepage Hero poster & fallback visual, Signature gallery | 16:9 | Present |
| `/images/architecture/showcase-01.jpg` | Cinematic Showcase Frame 01 (Aerial Dusk) & Gallery | 16:9 | Present |
| `/images/architecture/showcase-02.jpg` | Cinematic Showcase Frame 02 (Colonnade) & Verdant House Cover | 16:9 | Present |
| `/images/architecture/showcase-03.jpg` | Cinematic Showcase Frame 03 (Infinity Edge) & Signature Cover | 16:9 | Present |
| `/images/architecture/showcase-04.jpg` | Cinematic Showcase Frame 04 (Living Threshold) & Gallery | 16:9 | Present |
| `/images/architecture/philosophy-materials.jpg` | Philosophy 01 (Materials Detail) & Architecture Gallery | 3:4 | Present |
| `/images/architecture/philosophy-light.jpg` | Philosophy 02 (Light & Louvers) & Interior Gallery | 3:4 | Present |
| `/images/architecture/philosophy-nature.jpg` | Philosophy 03 (Courtyard Nature) & Architecture Gallery | 3:4 | Present |
| `/images/lifestyle/lifestyle-terrace.jpg` | Lifestyle Section (Outdoor Terrace Lounge) & Gallery | 16:9 | Present |
| `/images/lifestyle/lifestyle-courtyard.jpg` | Brand Story / Lifestyle (Courtyard Dining) & Gallery | 3:4 | Present |
| `/images/residences/solara-exterior.jpg` | The Solara Residence Cover & Hero | 4:3 | Present |
| `/images/residences/solara-living.jpg` | The Solara Residence Interior Living Gallery | 4:3 | Present |
| `/images/residences/solara-bedroom.jpg` | The Solara Residence Primary Suite Gallery | 4:3 | Present |

## 2. Available 3D Architectural Study (`public/models/`)

| Asset Path | Usage | Format | Status |
|---|---|---|---|
| `/models/aurel-pavilion.glb` | Section 04 / Architecture 3D Spatial Massing Study (R3F + Drei `useGLTF`) | Binary glTF 2.0 | Present |

## 3. Available Typography (`src/app/fonts/` & `public/fonts/`)

| Asset Path | Family | Format | Status |
|---|---|---|---|
| `cormorant-garamond-latin-wght-normal.woff2` | Cormorant Garamond Variable | WOFF2 | Present |
| `cormorant-garamond-latin-wght-italic.woff2` | Cormorant Garamond Italic Variable | WOFF2 | Present |
| `manrope-latin-wght-normal.woff2` | Manrope Variable | WOFF2 | Present |

## 4. Documented Missing Media Assets (Graceful Fallbacks Active)

The following assets are intentionally **not** fabricated or left as broken links. The UI handles their absence cleanly with zero 404 requests:

| Intended Asset Path | Purpose | Current Fallback Behavior |
|---|---|---|
| `/videos/hero/aurel-hero.mp4` | Full-bleed looping architectural dusk hero film (or `NEXT_PUBLIC_HERO_VIDEO_URL`) | Server checks file existence; renders `hero-poster.jpg` with GPU-composited Ken Burns cinema scale drift and zero 404s. |
| `/images/residences/verdant-living.jpg`, `verdant-bedroom.jpg`, `verdant-kitchen.jpg` | Dedicated single-villa interior photography shoots for Verdant House | Currently draws from cohesive studio courtyard, colonnade, and gallery photography; marked for future studio production shoot. |
| `/images/residences/signature-entrance.jpg`, `signature-kitchen.jpg`, `signature-bedroom.jpg` | Dedicated room photography shoots for The Aurel Signature | Currently draws from matching dusk architectural pavilion & material photographs; marked for future production shoot. |
| `/images/residences/solara-kitchen.jpg` | Dedicated kitchen angle for The Solara Residence | Pending studio production shoot. |
| `/images/residences/*-plan.svg` / `.png` | Issued CAD floor plan drawings per residence | Displays clearly labeled conceptual architectural zoning breakdown & placeholder schematic (never fabricated as real construction CAD). |
