# AAYUSHVERSE — Complete World Layout & Level Design Blueprint

> **Phase:** 2 (World Design Blueprint)  
> **Coordinate Convention:** Right-handed Y-up (Three.js / R3F native; Blender Z-up converts cleanly on glTF export with `+Y Up` enabled).  
> **Units:** `1 unit = 1 meter`. Ground plaza baseline = `Y = 0.0 m`.  
> **Existing Phase 1 Anchor:** Preserves exact `DistrictId` keys and portal connections in `src/data/districts.ts` so upgrading scenes to Blender GLBs requires zero gameplay rewrites.

---

## 1. World Scale & Macro Architecture

Rather than cramming all six districts onto one crowded island (which hurts both artistic distinctiveness and GPU memory), AAYUSHVERSE uses a **connected archipelago architecture**:

- **Playable Central Hub Island (Phase 2 Upgrade Target):** `~110 m` outer playable diameter (`r = 55 m`, expanded cleanly from Phase 1's `r = 34 m` slab to allow grand bridges, gardens, terraced overlook balconies, and breathing room around buildings).
- **Midground Coastal Cliffs, Archipelagos & Reflecting Waters:** `r = 55 m – 130 m` (non-playable scenic landmasses, distant silhouettes of the other 5 districts visible across the horizon!).
- **Outer Mountain Caldera & Sky Ring:** `r = 130 m – 290 m` (low-poly sculpted mountain ring peaking `48–92 m` high, atmospheric fog fade).
- **Total Visual Horizon Footprint:** `~580 m × 580 m` per scene (loads instantly per district via Next.js/R3F lazy mounting!).

---

## 2. Central Hub (`WORLD 01`) — Top-Down Master Layout

### Spatial Zones
1. **South Arrival Terrace (`Z: +32 m to +46 m`, `X: -12 m to +12 m`)** — Elevated welcome overlook with wide curved steps leading down onto the promenade. Clear hero sightline straight North across the **Holographic Nexus Landmark** toward **Project HQ Portal** with mountain peaks behind it.
2. **Central Nexus Plaza (`r = 0 – 16 m`, `Y = 0.0 m`)** — Sunken reflecting water ring (`r = 12 – 14.5 m`) spanned by 4 cardinal glass bridges, encircling the **Central Nexus Pavilion & Holographic World Map** (`[0, 0, 0]`).
3. **Mid-Ring Promenade & Gardens (`r = 16 – 30 m`)** — Tree-lined terraced stone walkways, curved bench alcoves, sculptural light pylons, recessed conifer planters, and **Profile / Identity Kiosk** (`[0, 0, +16]`).
4. **Outer Portal Bastions (`r = 36 – 46 m`)** — Five cantilevered bridgehead plazas extending over the water, each hosting one monumental **District Portal Arch** oriented inward toward the Nexus core with unmistakable color-coded floor conduits.
5. **Perimeter Observation Decks & Cliffs (`r = 46 – 56 m`)** — Low glass balustrades, rock retaining cliffs stepping down to water level (`Y = -2.6 m`), and coastal rock shelves preventing accidental falls while preserving panoramic views.

### Top-Down Diagram (ASCII — Exact Meter Grid)

```text
                        NORTH (Z = -180m: High Mountain Peaks)
                     /\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\
                  ~ ~ ~ ~ ~ ~ Coastal Ocean Basin ~ ~ ~ ~ ~ ~

                           [ WORLD 03: PROJECT HQ ]
                             Portal (0, 0, -40)
                                Lime #d5f76a
                                     ||
           [ WORLD 02 ]              ||              [ WORLD 04 ]
          DEVELOPER CITY       Bridge / North         AI RESEARCH
        Portal (-34,0,-20)      Promenade           Portal (+34,0,-20)
          Cyan #22d3ee        \      ||      /       Violet #a78bfa
                \\             \  (Trees)   /             //
                 \\   Garden    [====||====]    Garden   //
                  \\  Terrace   /  Water   \   Terrace  //
                   ====\       |  Ring r=13 |      /====
    WEST (Cliffs)       \      |   (MAP)    |     /         EAST (Cliffs)
    Overlook Deck -------[=====|  [0,0,0]   |====]--------  Overlook Deck
    (-48, 0, 0)          /     |  NEXUS CORE|     \         (+48, 0, 0)
                        /       \          /       \
                   ====/  Frag   [====||====]  Frag \====
                  //     #01          ||        #02     \\
                 //    (-16,14)  Profile Kiosk  (17,-4)  \\
                //                (0, 0, +16)             \\
          [ WORLD 05 ]                ||              [ WORLD 06 ]
      ACHIEVEMENT MUSEUM         Arrival Plaza        COMM TOWER
       Portal (-28,0,+24)       (0, 0, +34)         Portal (+28,0,+24)
          Gold #d4b072           [SPAWN +32]          Amber #f59e0b
                                      ||
                            South Arrival Terrace
                                 (0, 0, +42)

                  ~ ~ ~ ~ ~ ~ Coastal Ocean Basin ~ ~ ~ ~ ~ ~
                     \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/
                        SOUTH (Z = +180m: Distant Ridges)
```

### Central Hub Architecture Diagram (Mermaid)

```mermaid
flowchart TD
  Spawn["South Arrival Terrace (0, 0, +34)\nPlayer Spawn"] --> Profile["Identity & Approach Kiosk\n(0, 0, +16)"]
  Profile --> Core["Central Nexus Landmark & Holo Map\n(0, 0, 0) · r=13m Reflecting Pool"]
  Core -->|"North Bridge · Lime"| HQ["WORLD 03: Project Headquarters\n(0, 0, -40)"]
  Core -->|"NW Bridge · Cyan"| Dev["WORLD 02: Developer City\n(-34, 0, -20)"]
  Core -->|"NE Bridge · Violet"| AI["WORLD 04: AI Research Island\n(+34, 0, -20)"]
  Core -->|"SW Bridge · Gold"| Mus["WORLD 05: Achievement Museum\n(-28, 0, +24)"]
  Core -->|"SE Bridge · Amber"| Tow["WORLD 06: Communication Tower\n(+28, 0, +24)"]
  Core -.->|"Fast Travel [M]"| MapUI["Interactive World Map"]
```

---

## 3. Central Hub Exact Dimensions & Coordinates

| Landmark / Feature | Center `(X, Y, Z)` | Footprint / Size | Clearance / Note |
| --- | --- | --- | --- |
| Main Island Deck | `(0, 0, 0)` | `r = 52 m` irregular octagonal terrace | Elevated `+2.6 m` above water (`Y = -2.6 m`) |
| Reflecting Pool Ring | `(0, -0.35, 0)` | `inner r = 8.5 m`, `outer r = 13.5 m` | Crossed by 4 bridges (`5 m` wide) |
| Central Nexus Landmark | `(0, 0, 0)` | `r = 7.5 m` dais, `18 m` spire canopy | Open ring walkway around `[E]` Holo Map pedestal |
| Player Spawn Point | `(0, 1.4, +32.0)` | Facing North (`yaw = π`) | Unobstructed hero view of Landmark + HQ Portal |
| Profile / Identity Kiosk | `(0, 0, +16.5)` | `2.2 m × 2.0 m` | First interactive discovery straight ahead |
| Developer City Portal | `(-34, 0, -20)` | `8 m` wide × `8.5 m` tall arch | Faces inward toward `(0,0,0)` (`yaw ≈ 1.05 rad`) |
| Project HQ Portal | `(0, 0, -40)` | `8 m` wide × `8.5 m` tall arch | North hero portal on main axis (`yaw = 0`) |
| AI Research Portal | `(+34, 0, -20)` | `8 m` wide × `8.5 m` tall arch | Faces inward toward `(0,0,0)` (`yaw ≈ -1.05 rad`) |
| Achievement Museum Portal | `(-28, 0, +24)` | `8 m` wide × `8.5 m` tall arch | Faces inward (`yaw ≈ 2.25 rad`) |
| Communication Tower Portal | `(+28, 0, +24)` | `8 m` wide × `8.5 m` tall arch | Faces inward (`yaw ≈ -2.25 rad`) |
| East / West Scenic Overlooks | `(±48, 0, 0)` | `14 m × 10 m` cantilevered balcony | Photo viewpoints & future NPC/drone perches |
| Data Fragment #01 (`Approach`) | `(-16, 1.35, +14)` | `r = 0.6 m` hover crystal | Beside SW terraced pine garden |
| Data Fragment #02 (`Motto`) | `(+17, 1.35, -4)` | `r = 0.6 m` hover crystal | Beside East bridgehead planter |

*(Note: Phase 1 currently uses tighter portal radii `r ≈ 23 m` in `src/data/districts.ts`. During Phase 3 Central Hub GLB integration, we will update `portalPositionInHub` and `spawnPosition` in `src/data/districts.ts` to match these expanded `r = 40 m` coordinates in one single config change!)*

---

## 4. Navigation Routes & Sightlines

- **Golden Path (first 20 seconds):** Spawn at `(0, +32)` → glowing floor conduit leads directly past the **Profile Kiosk** (`+16.5`) → cross the South glass bridge over reflecting water → reach **Central Nexus Holographic Map** (`0, 0`) → press `E` to unlock Mission 01 or look up at any of the 5 color-coded monumental Portal Bastions.
- **Outer Loop Trail (`r = 25–29 m`):** Continuous curved stone promenade linking all 5 portal bridgeheads and both scenic cliffside overlooks so players can jog a scenic loop around the entire island without backtracking.
- **Elevation Drama:** Keep walkable terrain smooth and gentle (max step ramp slope `≤ 12°` for effortless Rapier capsule traversal) while surrounding cliffs drop `-3 m` to water and distant mountain rings soar `+50 m` to `+92 m`.

---

## 5. Inter-District Connection Plan (Worlds 02–06)

All five districts connect bidirectionally to the Central Hub via:
1. Physical **Portal Gates** (both inside Central Hub and return gates at each district's South arrival pad).
2. Instant **Fast Travel** via the Interactive World Map (`M`) or the Nexus Holographic Pedestal.
3. **Visual Horizon Continuity:** Each district places simplified distant silhouette props of neighboring worlds along its outer ocean horizon so the entire universe feels physically connected.

| District | Playable Footprint | Layout Archetype | Signature Landmark |
| --- | --- | --- | --- |
| **WORLD 02 — Developer City** | `~90 m × 90 m` | Symmetrical urban research quad with central skywalk & water canal | Glass Tensor Atrium & 4 distinct architectural lab buildings (Frontend, Programming, AI, Engineering) |
| **WORLD 03 — Project HQ** | `~100 m × 110 m` | Architectural exhibition boulevard (auto-scaled from `src/data/projects.ts`) | Grand Canopy Boulevard + dynamic Project Pavilions + recessed North Legacy V1 Archive Hall |
| **WORLD 04 — AI Research Island** | `~85 m` diameter | Circular terraced observatory surrounded by dark crystal sea-stacks | Open-air Neural Network Atrium + floating Knowledge Graph deck + Agent Debate Arena |
| **WORLD 05 — Achievement Museum** | `~70 m × 85 m` | Classical-modern stone colonnade & warm courtyard gallery | Double-height Atrium displaying 4 framed real certificates + Education Milestone Rotunda |
| **WORLD 06 — Communication Tower** | `~65 m` diameter | Elevated circular sky-deck atop a `60 m` structural spire | Rotating Champagne-Gold Orbital Beacon (V1 homage) + panoramic sunset deck consoles |

---

## 6. Landscape Boundaries & Safety Guarantees

- **Physical Boundaries:** Continuous glass-and-steel perimeter balustrades + planter retaining walls aligned with static Rapier colliders keep the player naturally inside playable islands.
- **Invisible Guardrail Fallback:** Secondary thin perimeter collider slightly outside decorative railings prevents jump-over clipping.
- **Kill-Plane Respawn:** Retained from Phase 1 (`PlayerController.tsx` auto-respawns players safely onto the active district's arrival pad if `y < -12 m`).
