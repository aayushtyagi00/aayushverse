import fs from 'node:fs';
import path from 'node:path';

function readGlbJson(filePath) {
  const buf = fs.readFileSync(filePath);
  const magic = buf.readUInt32LE(0);
  if (magic !== 0x46546c67) throw new Error(`${filePath} is not valid GLB`);
  const jsonLen = buf.readUInt32LE(12);
  const jsonStr = buf.subarray(20, 20 + jsonLen).toString('utf8');
  return { sizeBytes: buf.length, gltf: JSON.parse(jsonStr) };
}

function summarizeGlb(relPath) {
  const full = path.join(process.cwd(), relPath);
  if (!fs.existsSync(full)) return { path: relPath, missing: true };
  const { sizeBytes, gltf } = readGlbJson(full);
  const meshes = gltf.meshes || [];
  let primitives = 0;
  let totalTris = 0;
  let min = [Infinity, Infinity, Infinity];
  let max = [-Infinity, -Infinity, -Infinity];

  for (const m of meshes) {
    for (const p of m.primitives || []) {
      primitives++;
      if (p.indices !== undefined) {
        const acc = gltf.accessors[p.indices];
        totalTris += Math.floor((acc.count || 0) / 3);
      } else if (p.attributes?.POSITION !== undefined) {
        const acc = gltf.accessors[p.attributes.POSITION];
        totalTris += Math.floor((acc.count || 0) / 3);
      }
      if (p.attributes?.POSITION !== undefined) {
        const pos = gltf.accessors[p.attributes.POSITION];
        if (pos.min && pos.max) {
          // Local bounds only — node transforms noted below
          for (let i = 0; i < 3; i++) {
            min[i] = Math.min(min[i], pos.min[i]);
            max[i] = Math.max(max[i], pos.max[i]);
          }
        }
      }
    }
  }

  const images = (gltf.images || []).map((img, i) => ({
    index: i,
    name: img.name || `(unnamed_${i})`,
    mimeType: img.mimeType || 'unknown',
    bufferView: img.bufferView,
    byteLength:
      img.bufferView !== undefined
        ? gltf.bufferViews[img.bufferView]?.byteLength
        : undefined,
  }));

  const animations = (gltf.animations || []).map((a) => {
    let maxT = 0;
    for (const s of a.samplers || []) {
      const acc = gltf.accessors[s.input];
      if (acc?.max?.[0] > maxT) maxT = acc.max[0];
    }
    return {
      name: a.name,
      channels: (a.channels || []).length,
      durationSec: Number(maxT.toFixed(3)),
    };
  });

  const nodes = gltf.nodes || [];
  const sampleNames = nodes
    .map((n) => n.name)
    .filter(Boolean)
    .slice(0, 20);

  // Prefix distribution
  const prefixes = {};
  for (const n of nodes) {
    if (!n.name) continue;
    const pref = n.name.split('_').slice(0, 2).join('_');
    prefixes[pref] = (prefixes[pref] || 0) + 1;
  }
  const topPrefixes = Object.entries(prefixes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);

  return {
    path: relPath,
    sizeMB: Number((sizeBytes / (1024 * 1024)).toFixed(2)),
    nodeCount: nodes.length,
    meshCount: meshes.length,
    primitiveCount: primitives,
    totalTriangles: totalTris,
    materialCount: (gltf.materials || []).length,
    materialNames: (gltf.materials || []).map((m) => m.name),
    textureCount: (gltf.textures || []).length,
    imageCount: images.length,
    images,
    skinCount: (gltf.skins || []).length,
    jointCount: (gltf.skins || []).reduce((acc, s) => acc + (s.joints?.length || 0), 0),
    animations,
    topPrefixes,
    sampleNames,
  };
}

const targets = [
  'public/assets/environments/central-hub/hub_v3_world.glb',
  'public/assets/buildings/hub_aero_pavilion.glb',
  'public/assets/portals/hub_stargate_portal.glb',
  'public/assets/environments/central-hub/hub_landscape_slice.glb',
  'public/assets/environments/developer-city/dev_city_campus.glb',
  'public/assets/environments/project-headquarters/project_hq_campus.glb',
  'public/assets/environments/ai-research/ai_island_observatory.glb',
  'public/assets/environments/achievement-museum/museum_hall.glb',
  'public/assets/environments/communication-tower/comm_tower_deck.glb',
  'public/assets/characters/humanoid_rigged.glb',
];

const report = targets.map(summarizeGlb);
console.log(JSON.stringify(report, null, 2));
