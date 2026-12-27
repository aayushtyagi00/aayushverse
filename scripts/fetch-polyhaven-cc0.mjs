import fs from 'node:fs';
import path from 'node:path';

const UA = { 'User-Agent': 'AAYUSHVERSE-AssetPipeline/1.0' };
const OUT_ROOT = path.join(process.cwd(), 'public', 'assets', 'external');

const HDRIS = ['drakensberg_solitary_mountain_puresky'];

const MODELS = [
  'rock_moss_set_01',
  'rock_face_01',
  'fern_02',
  'shrub_03',
  'shrub_sorrel_01',
  'planter_box_01',
];

const TEXTURES = [
  'granite_tile',
  'brushed_concrete_03',
  'cliff_side',
  'mossy_rock',
  'leafy_grass',
  'metal_plate',
];

async function downloadFile(url, destPath) {
  if (fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
    return { skipped: true, bytes: fs.statSync(destPath).size };
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
  return { skipped: false, bytes: buf.length };
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

function fmtMB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function main() {
  let grandTotal = 0;

  console.log('=== Fetching Poly Haven CC0 HDRI ===');
  for (const id of HDRIS) {
    const files = await fetchJson(`https://api.polyhaven.com/files/${id}`);
    const hdr = files.hdri?.['1k']?.hdr;
    if (!hdr) throw new Error(`Missing 1k HDR for ${id}`);
    const dest = path.join(OUT_ROOT, 'hdri', `${id}_1k.hdr`);
    const r = await downloadFile(hdr.url, dest);
    grandTotal += r.bytes;
    console.log(`  [HDRI] ${id}: ${fmtMB(r.bytes)} ${r.skipped ? '(cached)' : '(downloaded)'}`);
  }

  console.log('=== Fetching Poly Haven CC0 1K PBR Texture Sets ===');
  for (const id of TEXTURES) {
    const files = await fetchJson(`https://api.polyhaven.com/files/${id}`);
    let setBytes = 0;
    const mapKeys = [
      ['Diffuse', 'diffuse.jpg'],
      ['nor_gl', 'normal.jpg'],
      ['Rough', 'roughness.jpg'],
    ];
    for (const [phKey, outName] of mapKeys) {
      const entry = files[phKey]?.['1k']?.jpg;
      if (!entry) {
        console.warn(`  [WARN] ${id} missing ${phKey} 1k jpg`);
        continue;
      }
      const dest = path.join(OUT_ROOT, 'textures', id, outName);
      const r = await downloadFile(entry.url, dest);
      setBytes += r.bytes;
    }
    grandTotal += setBytes;
    console.log(`  [TEX]  ${id}: ${fmtMB(setBytes)}`);
  }

  console.log('=== Fetching Poly Haven CC0 1K glTF Models ===');
  const modelStats = [];
  for (const id of MODELS) {
    const files = await fetchJson(`https://api.polyhaven.com/files/${id}`);
    const g = files.gltf?.['1k']?.gltf;
    if (!g) throw new Error(`Missing 1k glTF for ${id}`);
    const dir = path.join(OUT_ROOT, 'models', id);
    const gltfPath = path.join(dir, `${id}_1k.gltf`);
    let setBytes = (await downloadFile(g.url, gltfPath)).bytes;

    for (const [rel, meta] of Object.entries(g.include || {})) {
      const safeRel = rel.replace(/^[/\\]+/, '');
      const dest = path.join(dir, safeRel);
      const r = await downloadFile(meta.url, dest);
      setBytes += r.bytes;
    }

    // Parse actual glTF triangle & mesh count
    const json = JSON.parse(fs.readFileSync(gltfPath, 'utf8'));
    let tris = 0;
    let prims = 0;
    for (const m of json.meshes || []) {
      for (const p of m.primitives || []) {
        prims++;
        const acc =
          p.indices !== undefined
            ? json.accessors[p.indices]
            : json.accessors[p.attributes.POSITION];
        tris += Math.floor((acc?.count || 0) / 3);
      }
    }
    grandTotal += setBytes;
    modelStats.push({ id, tris, meshes: (json.meshes || []).length, prims, sizeMB: +(setBytes / 1048576).toFixed(2) });
    console.log(`  [MOD]  ${id}: ${fmtMB(setBytes)} | meshes:${(json.meshes || []).length} prims:${prims} tris:${tris}`);
  }

  console.log(`\nTotal downloaded CC0 asset bundle: ${fmtMB(grandTotal)}`);
  fs.writeFileSync(
    path.join(OUT_ROOT, 'manifest.json'),
    JSON.stringify({ source: 'https://polyhaven.com/', license: 'CC0-1.0', hdri: HDRIS, textures: TEXTURES, models: modelStats }, null, 2)
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
