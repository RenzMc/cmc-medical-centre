import * as THREE from "three";

/**
 * Tekstur lingkungan dibuat secara prosedural di kanvas.
 * Tujuannya bukan meniru foto, tetapi memberi skala, kontak, dan variasi
 * permukaan agar objek 3D tidak terlihat melayang di atas bidang polos.
 */

let grass: THREE.Texture | null = null;
let paving: THREE.Texture | null = null;
let asphalt: THREE.Texture | null = null;

function canvas(size: number) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  return { c, ctx: c.getContext("2d")! };
}

function finish(c: HTMLCanvasElement, repeat: [number, number]) {
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Rumput: bidang hijau dengan bintik terang/gelap dan goresan bilah. */
export function grassTexture() {
  if (grass) return grass;
  const { c, ctx } = canvas(512);
  ctx.fillStyle = "#88a866";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = Math.random() * 2.2 + 0.4;
    const tone = Math.random();
    ctx.fillStyle =
      tone > 0.72 ? "rgba(150,175,110,0.55)" : tone > 0.36 ? "rgba(104,130,74,0.55)" : "rgba(88,112,62,0.45)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.lineWidth = 1;
  for (let i = 0; i < 1400; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.strokeStyle = Math.random() > 0.5 ? "rgba(160,186,120,0.35)" : "rgba(72,96,52,0.35)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 3, y - Math.random() * 5);
    ctx.stroke();
  }
  grass = finish(c, [150, 150]);
  return grass;
}

/** Perkerasan beton/paving: abu hangat dengan sambungan pelat. */
export function pavingTexture() {
  if (paving) return paving;
  const { c, ctx } = canvas(512);
  ctx.fillStyle = "#d9cbb2";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.20)" : "rgba(120,116,108,0.18)";
    ctx.fillRect(x, y, 1.6, 1.6);
  }
  ctx.strokeStyle = "rgba(150,142,126,0.12)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  paving = finish(c, [40, 32]);
  return paving;
}

/** Aspal: abu gelap berbintik dengan sedikit variasi. */
export function asphaltTexture() {
  if (asphalt) return asphalt;
  const { c, ctx } = canvas(512);
  ctx.fillStyle = "#4b4f52";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 12000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.16)";
    ctx.fillRect(x, y, 1.4, 1.4);
  }
  asphalt = finish(c, [6, 2]);
  return asphalt;
}
