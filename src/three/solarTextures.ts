import * as THREE from 'three';
import type { CelestialBodyId } from '../data/solarSystem3DData';

function createRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Fast tileable 2D periodic value noise for seamless equirectangular sphere wrapping
function createPeriodicNoise(seed: number, gridW: number, gridH: number) {
  const rng = createRng(seed);
  const grid = new Float32Array(gridW * gridH);
  for (let i = 0; i < grid.length; i++) {
    grid[i] = rng();
  }
  const sample = (u: number, v: number): number => {
    const gx = (((u % 1) + 1) % 1) * gridW;
    const gy = Math.max(0, Math.min(0.9999, v)) * (gridH - 1);
    const x0 = Math.floor(gx);
    const y0 = Math.floor(gy);
    const x1 = (x0 + 1) % gridW;
    const y1 = Math.min(gridH - 1, y0 + 1);
    const fx = gx - x0;
    const fy = gy - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const n00 = grid[y0 * gridW + x0];
    const n10 = grid[y0 * gridW + x1];
    const n01 = grid[y1 * gridW + x0];
    const n11 = grid[y1 * gridW + x1];
    const nx0 = n00 + (n10 - n00) * sx;
    const nx1 = n01 + (n11 - n01) * sx;
    return nx0 + (nx1 - nx0) * sy;
  };

  return (u: number, v: number, octaves = 4): number => {
    let total = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      total += sample(u * freq, v * freq) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2;
    }
    return total / norm;
  };
}

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function mixColor(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const k = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * k,
    a[1] + (b[1] - a[1]) * k,
    a[2] + (b[2] - a[2]) * k,
  ];
}

export interface PlanetTextureSet {
  map: THREE.CanvasTexture;
  bumpMap?: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
  cloudsMap?: THREE.CanvasTexture;
}

function configureTexture(
  tex: THREE.CanvasTexture,
  isColor: boolean,
  maxAnisotropy: number
): THREE.CanvasTexture {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = maxAnisotropy;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates high-resolution (1024x512) procedural equirectangular textures
 * plus paired bump/roughness/cloud maps with zero external image dependencies.
 */
export function createPlanetTextures(
  id: CelestialBodyId,
  maxAnisotropy: number
): PlanetTextureSet {
  const w = 1024;
  const h = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const colorCtx = colorCanvas.getContext('2d')!;
  const img = colorCtx.createImageData(w, h);
  const data = img.data;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bumpCtx = bumpCanvas.getContext('2d')!;
  const bumpImg = bumpCtx.createImageData(w, h);
  const bumpData = bumpImg.data;

  let roughCanvas: HTMLCanvasElement | null = null;
  let roughImg: ImageData | null = null;
  let roughCtx: CanvasRenderingContext2D | null = null;
  if (id === 'earth') {
    roughCanvas = document.createElement('canvas');
    roughCanvas.width = w;
    roughCanvas.height = h;
    roughCtx = roughCanvas.getContext('2d')!;
    roughImg = roughCtx.createImageData(w, h);
  }

  const fbmA = createPeriodicNoise(101 + id.length * 37 + id.charCodeAt(0) * 19, 12, 6);
  const fbmB = createPeriodicNoise(419 + id.charCodeAt(id.length - 1) * 29, 24, 12);
  const rng = createRng(777 + id.charCodeAt(0) * 131);

  // Pre-generate craters for rocky bodies
  const craters: { u: number; v: number; r: number; depth: number }[] = [];
  if (id === 'mercury' || id === 'mars') {
    const count = id === 'mercury' ? 85 : 32;
    for (let i = 0; i < count; i++) {
      craters.push({
        u: rng(),
        v: 0.12 + rng() * 0.76,
        r: 0.008 + Math.pow(rng(), 2.4) * (id === 'mercury' ? 0.055 : 0.036),
        depth: 0.4 + rng() * 0.6,
      });
    }
  }

  for (let y = 0; y < h; y++) {
    const v = y / (h - 1);
    const lat = Math.abs(v - 0.5) * 2; // 0 at equator, 1 at poles

    for (let x = 0; x < w; x++) {
      const u = x / w;
      const idx = (y * w + x) * 4;

      let rgb: [number, number, number] = [180, 180, 180];
      let bumpVal = 128;
      let roughVal = 205;

      if (id === 'sun') {
        const n1 = fbmA(u * 2.5, v * 2.5, 4);
        const n2 = fbmB(u * 5.0 + n1 * 0.08, v * 5.0 + n1 * 0.08, 3);
        const gran = n1 * 0.55 + n2 * 0.45;
        const spot = gran < 0.27 ? (0.27 - gran) * 3.1 : 0;
        const base = mixColor([255, 118, 18], [255, 244, 186], Math.pow(gran, 0.88));
        rgb = mixColor(base, [110, 32, 8], spot);
        bumpVal = clampByte(gran * 255);
      } else if (id === 'mercury') {
        const n = fbmA(u * 2, v * 2, 4) * 0.65 + fbmB(u * 5, v * 5, 3) * 0.35;
        let elev = n;
        for (let c = 0; c < craters.length; c++) {
          const cr = craters[c];
          let du = Math.abs(u - cr.u);
          if (du > 0.5) du = 1 - du;
          const dv = (v - cr.v) * 0.55;
          const d = Math.sqrt(du * du + dv * dv) / cr.r;
          if (d < 1.3) {
            if (d < 0.85) {
              elev -= (1 - (d / 0.85) * (d / 0.85)) * 0.24 * cr.depth;
            } else {
              const rim = 1 - Math.abs(d - 1.02) / 0.28;
              elev += Math.max(0, rim) * 0.16 * cr.depth;
            }
          }
        }
        elev = Math.max(0, Math.min(1, elev));
        rgb = mixColor([92, 87, 82], [198, 190, 178], elev);
        bumpVal = clampByte(elev * 255);
      } else if (id === 'venus') {
        const swirl = fbmA(u * 1.5, v * 2.2, 4) * 0.14;
        const band = Math.sin((v * 11 + swirl * 4.5 + Math.cos(u * Math.PI * 2) * 0.22) * Math.PI);
        const detail = fbmB(u * 3 + swirl, v * 3, 3);
        const t = 0.5 + band * 0.24 + (detail - 0.5) * 0.35;
        rgb = mixColor([184, 130, 68], [244, 223, 174], t);
        bumpVal = clampByte(t * 180 + 40);
      } else if (id === 'earth') {
        const warp = fbmB(u * 2.2, v * 2.2, 3) * 0.08;
        const cont = fbmA(u * 1.6 + warp, v * 1.6 - warp * 0.6, 5);
        const detail = fbmB(u * 5.2, v * 5.2, 3);
        const elev = cont * 0.78 + detail * 0.22;
        const polarIce = lat > 0.83 + (detail - 0.5) * 0.08;

        if (polarIce) {
          rgb = [236, 242, 248];
          bumpVal = 170;
          roughVal = 185;
        } else if (elev < 0.515) {
          // Deep ocean to coastal shelf turquoise
          const shelf = Math.max(0, (elev - 0.44) / 0.075);
          rgb = mixColor([12, 44, 108], [28, 108, 168], shelf);
          bumpVal = 96;
          roughVal = 52; // Glossy ocean specular reflection
        } else {
          // Landmass biomes: tropical green, temperate forest, arid ochre, alpine snow
          const landH = (elev - 0.515) / 0.485;
          const aridity = Math.max(0, 1 - Math.abs(lat - 0.28) * 3.5) * detail;
          let landCol = mixColor([42, 108, 56], [86, 126, 62], Math.min(1, landH * 2.2));
          landCol = mixColor(landCol, [186, 156, 104], Math.min(0.85, aridity * 1.35));
          if (landH > 0.45) {
            landCol = mixColor(landCol, [132, 118, 106], (landH - 0.45) * 2.2);
          }
          if (landH > 0.7) {
            landCol = mixColor(landCol, [235, 240, 245], (landH - 0.7) * 3.2);
          }
          rgb = landCol;
          bumpVal = clampByte(130 + landH * 125);
          roughVal = 228; // Matte terrain
        }
      } else if (id === 'mars') {
        const n = fbmA(u * 2.0, v * 2.0, 4) * 0.68 + fbmB(u * 4.5, v * 4.5, 3) * 0.32;
        let elev = n;
        // Equatorial rift canyon (Valles Marineris inspired)
        if (Math.abs(v - 0.53) < 0.032 && u > 0.25 && u < 0.54) {
          const canyonFactor = 1 - Math.abs(v - 0.53) / 0.032;
          elev -= canyonFactor * 0.28;
        }
        for (let c = 0; c < craters.length; c++) {
          const cr = craters[c];
          let du = Math.abs(u - cr.u);
          if (du > 0.5) du = 1 - du;
          const dv = (v - cr.v) * 0.55;
          const d = Math.sqrt(du * du + dv * dv) / cr.r;
          if (d < 1.15) {
            elev -= (1 - Math.min(1, d)) * 0.18 * cr.depth;
          }
        }
        if (lat > 0.88 + (n - 0.5) * 0.06) {
          rgb = [238, 234, 228];
          bumpVal = 195;
        } else {
          const t = Math.max(0, Math.min(1, elev));
          rgb = mixColor([118, 52, 32], [224, 126, 76], t);
          bumpVal = clampByte(t * 255);
        }
      } else if (id === 'jupiter') {
        const turb = (fbmA(u * 3.5, v * 4.5, 4) - 0.5) * 0.048;
        const fine = (fbmB(u * 8.0, v * 9.0, 3) - 0.5) * 0.025;
        const vy = v + turb + fine;
        const zone = Math.sin(vy * Math.PI * 13);
        const subZone = Math.cos(vy * Math.PI * 27);
        const bandT = 0.5 + zone * 0.34 + subZone * 0.14;
        let col = mixColor([144, 92, 62], [238, 224, 198], bandT);
        // Cinnamon North/South equatorial belts
        const eqBelt = Math.exp(-Math.pow((v - 0.42) / 0.048, 2)) + Math.exp(-Math.pow((v - 0.58) / 0.052, 2));
        col = mixColor(col, [176, 98, 56], Math.min(0.75, eqBelt * 0.72));
        // Polar slate-ochre darkening
        if (lat > 0.72) {
          col = mixColor(col, [110, 108, 118], (lat - 0.72) / 0.28 * 0.65);
        }
        // Iconic Great Red Spot
        let duSpot = u - 0.62;
        if (duSpot > 0.5) duSpot -= 1;
        if (duSpot < -0.5) duSpot += 1;
        const dvSpot = v - 0.625;
        const spotDist = Math.sqrt((duSpot / 0.058) ** 2 + (dvSpot / 0.036) ** 2);
        if (spotDist < 1.15) {
          const swirlSpot = Math.sin(spotDist * 9 + Math.atan2(dvSpot, duSpot) * 2) * 0.14;
          const spotMask = Math.max(0, 1 - Math.pow(spotDist / 1.15, 2.2));
          const spotCol = mixColor([198, 78, 46], [234, 138, 86], 0.45 + swirlSpot);
          col = mixColor(col, spotCol, spotMask * 0.92);
        }
        rgb = col;
        bumpVal = clampByte(115 + bandT * 45);
      } else if (id === 'saturn') {
        const turb = (fbmA(u * 2.5, v * 3.5, 3) - 0.5) * 0.022;
        const vy = v + turb;
        const band = Math.sin(vy * Math.PI * 16) * 0.35 + Math.cos(vy * Math.PI * 7) * 0.25;
        let col = mixColor([194, 166, 116], [244, 228, 186], 0.52 + band * 0.45);
        if (lat > 0.74) {
          col = mixColor(col, [146, 152, 136], ((lat - 0.74) / 0.26) * 0.55);
        }
        rgb = col;
        bumpVal = clampByte(120 + band * 25);
      } else if (id === 'uranus') {
        const subtle = (fbmA(u * 2, v * 3, 3) - 0.5) * 0.04;
        const band = Math.sin((v + subtle) * Math.PI * 6) * 0.18;
        const polarHood = lat > 0.6 ? (lat - 0.6) / 0.4 : 0;
        let col = mixColor([108, 206, 218], [174, 238, 244], 0.55 + band);
        col = mixColor(col, [196, 244, 248], polarHood * 0.35);
        rgb = col;
        bumpVal = 128;
      } else if (id === 'neptune') {
        const turb = (fbmA(u * 3, v * 4, 4) - 0.5) * 0.045;
        const band = Math.sin((v + turb) * Math.PI * 10) * 0.28;
        const cirrus = fbmB(u * 6, v * 9, 3);
        let col = mixColor([32, 68, 184], [88, 146, 246], 0.48 + band);
        // Bright high-altitude methane cirrus streaks
        if (cirrus > 0.67 && Math.abs(v - 0.48) < 0.34) {
          col = mixColor(col, [215, 236, 255], (cirrus - 0.67) * 2.1);
        }
        // Great Dark Spot oval
        let duS = u - 0.36;
        if (duS > 0.5) duS -= 1;
        const dvS = v - 0.58;
        const dS = Math.sqrt((duS / 0.05) ** 2 + (dvS / 0.028) ** 2);
        if (dS < 1) {
          col = mixColor(col, [22, 42, 128], (1 - dS * dS) * 0.65);
        }
        rgb = col;
        bumpVal = clampByte(120 + band * 35);
      }

      data[idx] = clampByte(rgb[0]);
      data[idx + 1] = clampByte(rgb[1]);
      data[idx + 2] = clampByte(rgb[2]);
      data[idx + 3] = 255;

      bumpData[idx] = bumpVal;
      bumpData[idx + 1] = bumpVal;
      bumpData[idx + 2] = bumpVal;
      bumpData[idx + 3] = 255;

      if (roughImg) {
        roughImg.data[idx] = roughVal;
        roughImg.data[idx + 1] = roughVal;
        roughImg.data[idx + 2] = roughVal;
        roughImg.data[idx + 3] = 255;
      }
    }
  }

  colorCtx.putImageData(img, 0, 0);
  bumpCtx.putImageData(bumpImg, 0, 0);

  const result: PlanetTextureSet = {
    map: configureTexture(new THREE.CanvasTexture(colorCanvas), true, maxAnisotropy),
    bumpMap: configureTexture(new THREE.CanvasTexture(bumpCanvas), false, maxAnisotropy),
  };

  if (roughCanvas && roughCtx && roughImg) {
    roughCtx.putImageData(roughImg, 0, 0);
    result.roughnessMap = configureTexture(
      new THREE.CanvasTexture(roughCanvas),
      false,
      maxAnisotropy
    );
  }

  // Dedicated high-resolution swirling cloud layer for Earth
  if (id === 'earth') {
    const cloudCanvas = document.createElement('canvas');
    cloudCanvas.width = w;
    cloudCanvas.height = h;
    const cloudCtx = cloudCanvas.getContext('2d')!;
    const cImg = cloudCtx.createImageData(w, h);
    const cloudNoise = createPeriodicNoise(90210, 16, 8);
    const cloudFine = createPeriodicNoise(31415, 32, 16);

    for (let y = 0; y < h; y++) {
      const v = y / (h - 1);
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const idx = (y * w + x) * 4;
        const swirl = (cloudNoise(u * 2, v * 2, 3) - 0.5) * 0.14;
        const cVal =
          cloudNoise(u * 2.5 + swirl, v * 2.5, 4) * 0.65 +
          cloudFine(u * 5.5 - swirl, v * 5.5, 3) * 0.35;
        const alpha = Math.max(0, Math.min(1, (cVal - 0.51) * 3.2));
        cImg.data[idx] = 248;
        cImg.data[idx + 1] = 251;
        cImg.data[idx + 2] = 255;
        cImg.data[idx + 3] = clampByte(alpha * 225);
      }
    }
    cloudCtx.putImageData(cImg, 0, 0);
    result.cloudsMap = configureTexture(
      new THREE.CanvasTexture(cloudCanvas),
      true,
      maxAnisotropy
    );
  }

  return result;
}

/**
 * Generates high-resolution radial ring texture (1024x32) with realistic
 * optical depth gaps (Cassini & Encke divisions for Saturn; narrow rings for Uranus).
 */
export function createPlanetaryRingTexture(
  style: 'saturn' | 'uranus',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const w = 1024;
  const h = 32;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(w, h);
  const rng = createRng(style === 'saturn' ? 4049 : 8087);

  // Precompute fine radial ringlets
  const ringlets = new Float32Array(w);
  for (let x = 0; x < w; x++) {
    const r = x / (w - 1);
    const fine =
      Math.sin(r * 190) * 0.12 +
      Math.sin(r * 470) * 0.08 +
      (rng() - 0.5) * 0.08;
    ringlets[x] = fine;
  }

  for (let x = 0; x < w; x++) {
    const r = x / (w - 1); // 0 = inner edge, 1 = outer edge
    let col: [number, number, number] = [225, 208, 174];
    let alpha = 0;

    if (style === 'saturn') {
      if (r < 0.06) {
        alpha = 0;
      } else if (r < 0.22) {
        // C Ring (dusky translucent inner crepe ring)
        col = [165, 148, 126];
        alpha = 0.22 + (r - 0.06) * 0.8 + ringlets[x] * 0.15;
      } else if (r < 0.62) {
        // B Ring (bright, dense water-ice ringlets)
        const bT = (r - 0.22) / 0.4;
        col = mixColor([228, 210, 174], [248, 236, 206], Math.sin(bT * Math.PI));
        alpha = 0.78 + ringlets[x] * 0.35;
      } else if (r < 0.695) {
        // Cassini Division (prominent dark resonant gap)
        col = [96, 86, 74];
        alpha = 0.05;
      } else if (r < 0.92) {
        // A Ring with Encke Gap at ~0.855
        if (Math.abs(r - 0.855) < 0.012) {
          col = [110, 98, 84];
          alpha = 0.06;
        } else {
          col = mixColor([210, 196, 168], [230, 216, 186], (r - 0.695) / 0.225);
          alpha = 0.58 + ringlets[x] * 0.25;
        }
      } else if (r > 0.955 && r < 0.978) {
        // Narrow braided F Ring
        col = [232, 222, 198];
        alpha = 0.42;
      } else {
        alpha = 0;
      }
    } else {
      // Uranus: slender, dusty-cyan vertical ring bands
      const bands = [0.18, 0.31, 0.45, 0.58, 0.76, 0.91];
      let strength = 0;
      for (const b of bands) {
        const d = Math.abs(r - b);
        if (d < 0.022) {
          strength = Math.max(strength, (1 - d / 0.022) * (b === 0.91 ? 0.55 : 0.3));
        }
      }
      col = [165, 224, 234];
      alpha = strength;
    }

    const aByte = clampByte(Math.max(0, Math.min(1, alpha)) * 255);
    for (let y = 0; y < h; y++) {
      const idx = (y * w + x) * 4;
      img.data[idx] = clampByte(col[0]);
      img.data[idx + 1] = clampByte(col[1]);
      img.data[idx + 2] = clampByte(col[2]);
      img.data[idx + 3] = aByte;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a soft radial glow texture for the Sun's corona and star sprites.
 */
export function createRadialGlowTexture(
  innerColor: string,
  midColor: string,
  outerColor: string,
  size = 256
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.24, midColor);
  grad.addColorStop(0.6, outerColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Custom animated GLSL ShaderMaterial for the Sun's boiling photosphere plasma.
 */
export function createSolarPhotosphereMaterial(
  baseTexture: THREE.Texture
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uMap: { value: baseTexture },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform sampler2D uMap;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewPos;

      void main() {
        vec2 flowA = vUv + vec2(uTime * 0.012, sin(vUv.y * 12.0 + uTime * 0.4) * 0.008);
        vec2 flowB = vUv * 1.4 - vec2(uTime * 0.018, uTime * 0.007);
        vec3 texA = texture2D(uMap, fract(flowA)).rgb;
        vec3 texB = texture2D(uMap, fract(flowB)).rgb;
        vec3 plasma = mix(texA, texB, 0.36);

        vec3 viewDir = normalize(vViewPos);
        float ndotv = clamp(dot(normalize(vNormal), viewDir), 0.0, 1.0);
        // Authentic solar limb darkening + fiery chromosphere rim flare
        float limb = pow(ndotv, 0.42);
        float rim = pow(1.0 - ndotv, 2.6);

        vec3 coreColor = plasma * (0.82 + 0.55 * limb);
        vec3 flareColor = vec3(1.0, 0.48, 0.12) * rim * 1.15;
        gl_FragColor = vec4(coreColor + flareColor, 1.0);
      }
    `,
  });
}

/**
 * Custom Fresnel atmospheric scattering rim shader for planets with atmospheres.
 */
export function createAtmosphereMaterial(
  hexColor: string,
  opacity: number
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(hexColor) },
      uOpacity: { value: opacity },
      uSunPosition: { value: new THREE.Vector3(0, 0, 0) },
    },
    vertexShader: `
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform vec3 uSunPosition;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 normal = normalize(vWorldNormal);
        vec3 sunDir = normalize(uSunPosition - vWorldPos);

        float fresnel = pow(1.0 - clamp(dot(viewDir, normal), 0.0, 1.0), 3.1);
        float daySide = smoothstep(-0.35, 0.55, dot(normal, sunDir));
        float alpha = fresnel * uOpacity * (0.22 + 0.78 * daySide);
        gl_FragColor = vec4(uColor * (0.85 + 0.45 * daySide), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
}
