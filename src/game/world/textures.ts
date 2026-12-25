import * as THREE from 'three';

const cache = new Map<string, THREE.CanvasTexture>();

export function createArchitecturalTileTexture(
  baseHex = '#1e2736',
  lineHex = '#38bdf8',
  accentOpacity = 0.22,
  repeat = 10
): THREE.CanvasTexture {
  const key = `tile-${baseHex}-${lineHex}-${accentOpacity}-${repeat}`;
  const existing = cache.get(key);
  if (existing) return existing;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Subtle surface grain for realistic concrete / stone feel
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const v = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},0.03)`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Panel seams
  ctx.strokeStyle = 'rgba(255,255,255,0.09)';
  ctx.lineWidth = 2;
  for (let p = 0; p <= size; p += 128) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Accent circuit micro-lines
  ctx.globalAlpha = accentOpacity;
  ctx.strokeStyle = lineHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, size - 4, size - 4);
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, size);
  ctx.moveTo(0, 256);
  ctx.lineTo(size, 256);
  ctx.stroke();

  // Corner bolt dots
  ctx.fillStyle = lineHex;
  for (const x of [16, 112, 144, 240, 272, 368, 400, 496]) {
    for (const y of [16, 240, 272, 496]) {
      ctx.fillRect(x, y, 3, 3);
    }
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  cache.set(key, tex);
  return tex;
}

export function createStoneTexture(baseHex = '#2a2622', repeat = 6): THREE.CanvasTexture {
  const key = `stone-${baseHex}-${repeat}`;
  const existing = cache.get(key);
  if (existing) return existing;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const a = 0.015 + Math.random() * 0.04;
    ctx.fillStyle = Math.random() > 0.45 ? `rgba(255,245,225,${a})` : `rgba(0,0,0,${a})`;
    ctx.fillRect(x, y, 2 + Math.random() * 3, 1 + Math.random() * 2);
  }

  ctx.strokeStyle = 'rgba(255,240,210,0.08)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, size, size);
  ctx.beginPath();
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size / 2);
  ctx.moveTo(size / 4, size / 2);
  ctx.lineTo(size / 4, size);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}

export function createSignTexture(
  title: string,
  subtitle: string,
  accentHex = '#38bdf8',
  bgHex = '#09111d'
): THREE.CanvasTexture {
  const key = `sign-${title}-${subtitle}-${accentHex}-${bgHex}`;
  const existing = cache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Gradient sheen
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, `${accentHex}2a`);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Border frame
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

  // Accent bar
  ctx.fillStyle = accentHex;
  ctx.fillRect(28, 36, 56, 6);

  // Subtitle
  ctx.fillStyle = accentHex;
  ctx.font = 'bold 20px ui-monospace, monospace';
  ctx.fillText(subtitle.toUpperCase(), 28, 76);

  // Title
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 42px system-ui, -apple-system, sans-serif';
  ctx.fillText(title, 28, 134, canvas.width - 56);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}

export function createProjectScreenTexture(
  title: string,
  category: string,
  techStack: string[],
  accentHex: string
): THREE.CanvasTexture {
  const key = `proj-screen-${title}-${accentHex}`;
  const existing = cache.get(key);
  if (existing) return existing;

  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 360;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#080e17';
  ctx.fillRect(0, 0, 640, 360);

  // Subtle grid
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 640; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 360);
    ctx.stroke();
  }
  for (let y = 0; y < 360; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(640, y);
    ctx.stroke();
  }

  // Radial glow
  const g = ctx.createRadialGradient(500, 100, 10, 500, 100, 290);
  g.addColorStop(0, `${accentHex}55`);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 640, 360);

  // Border
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, 616, 336);

  ctx.fillStyle = accentHex;
  ctx.font = 'bold 20px ui-monospace, monospace';
  ctx.fillText(category.toUpperCase(), 38, 72);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 54px system-ui, -apple-system, sans-serif';
  ctx.fillText(title, 38, 152, 560);

  // Tech pills
  let px = 38;
  ctx.font = 'bold 18px ui-monospace, monospace';
  for (const tech of techStack.slice(0, 4)) {
    const w = ctx.measureText(tech).width + 26;
    if (px + w > 600) break;
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(px, 210, w, 38);
    ctx.strokeStyle = `${accentHex}aa`;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(px, 210, w, 38);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(tech, px + 13, 236);
    px += w + 12;
  }

  ctx.fillStyle = 'rgba(226,232,240,0.65)';
  ctx.font = 'bold 18px ui-monospace, monospace';
  ctx.fillText('PRESS [ E ] TO INSPECT EXHIBITION ↗', 38, 304);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}
