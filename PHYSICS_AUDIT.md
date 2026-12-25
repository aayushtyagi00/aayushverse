# PHYSICS_AUDIT.md — `@react-three/rapier` Controller & Collider Audit

> **Physics Engine Retained:** `@react-three/rapier` `v2.1.0` (no replacement needed — proper WASM rigid-body simulation with CCD and raycasting).  
> **Inspected Files:** `src/game/player/PlayerController.tsx`, `src/game/districts/central-hub/CentralHubScene.tsx`, `src/game/engine/AayushverseCanvas.tsx`.

---

## 1. Investigation: Does `linearDamping={0}` + `friction={0}` Cause Sliding?

**Root-cause technical finding:**
- **On flat ground: NO.** `PlayerController.tsx` drives horizontal velocity explicitly every physics tick via `rb.setLinvel({ x: vx, y: nextVy, z: vz }, true)` using frame-rate-independent exponential smoothing (`1 - Math.exp(-rate * dt)`):
  - `GROUND_ACCEL = 14.0` (~95% of max speed in `0.21 s`)
  - `GROUND_DECEL = 18.0` (<2% residual speed in `0.22 s`)
  - `AIR_CONTROL = 4.2` (natural reduced steering while airborne)
- Using `friction={0}` and `linearDamping={0}` on the player capsule is **standard best practice** for arcade/action-adventure kinematic-velocity controllers in Rapier, because capsule Coulomb friction drags against vertical walls and stalls jumps, while linear damping slows falling gravity unnaturally.
- **HOWEVER, one real defect WAS found:** When standing **idle with zero input on a sloped ramp** (e.g., Citadel stairs slope or curved bridge deck), Rapier still projects gravity tangentially down the slope between ticks, causing subtle **micro-creep sliding**.
- **Actual Fix Applied (`PlayerController.tsx`):** Added an explicit **slope-hold anchor** (`isSlopeIdle`): whenever grounded with zero movement input, low horizontal speed (`< 0.25 m/s`), and no buffered jump, velocity locks cleanly to `(0, 0, 0)` — completely eliminating idle ramp drift without re-introducing wall-snagging friction.

---

## 2. Full Physics Checklist & Verified Status

| Subsystem | Implementation Detail | Status |
| --- | --- | --- |
| **Gravity** | `-24 m/s²` (`<Physics gravity={[0, -24, 0]} timeStep="vary">`) + `ccd` continuous collision detection | **Verified in code & build** |
| **Ground Detection** | Real Rapier `world.castRayAndGetNormal` probe from capsule feet (`0.15 m` up + `0.24 m` down) — prevents infinite mid-air double-jumps | **Verified** |
| **Slope Handling** | Walkable surface normal check (`hit.normal.y >= 0.58`, ~54°) + explicit idle slope-hold anchor | **Fixed & Verified** |
| **Walking / Sprinting** | `WALK_SPEED = 7.4 m/s`, `SPRINT_SPEED = 13.0 m/s`, `Shift` sprint, camera-relative WASD/Arrows | **Verified** |
| **Jumping / Landing** | `JUMP_SPEED = 9.4 m/s` (~1.84 m arc), **Coyote Time `0.12 s`**, **Jump Buffer `0.12 s`**, `Land` anim triggered when `vel.y < -3.0` on touchdown | **Verified** |
| **Building Collisions** | Updated exact Rapier colliders for Citadel podium (`38×5.2×15`), stairs ramp, **Horizon Aero Pavilion (`9.2×6.5×13.8`)**, and perimeter safety walls | **Updated** |
| **Portal Collisions** | Scaled per-portal side cradle colliders (`cradleX` per gateway: `6.6 m` Hero Stargate, `5.2 m` HQ, `4.2 m` AI, `3.9 m` Museum/Tower) leaving center apertures walkable | **Updated** |
| **Camera Collision** | Real Rapier `world.castRay` boom pulling third-person camera forward (`min 1.4 m`, `0.35 m` margin) before intersecting walls/towers | **Verified** |
| **First / Third Person (`V`)** | Smooth mode switch hiding avatar in FP, aligning yaw accurately in TP & FP | **Verified in live QA** |
| **Respawn Safety** | Auto-respawns onto active district pad if `pos.y < -12` | **Verified in code** |
| **Character Select Crash** | Fixed `useRapier must be used within <Physics />` by mounting `<StudioCameraRig />` outside `<Physics />` | **Verified (0 errors)** |

---

## 3. Honest Remaining Limitation (Future Rollout)
- **Valley River Channel:** The broad walkable `CuboidCollider` covers the valley floor uniformly right now so visitors never fall invisibly off grass banks; in Phase 4 when carving the full split river terrain colliders, we'll divide East/West ground slabs and add curved ramp colliders straight across the arched pedestrian bridge!
