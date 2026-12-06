import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SPACE_IMAGES, type CategoryId } from '../data/spaceData';
import { createGlowSpriteTexture } from '../utils/planetTextures';

export type AnimationSpeedMode = 'nebula' | 'warp' | 'calm' | 'paused';

interface SpaceCanvasProps {
  activeCategory: CategoryId | 'all';
  speedMode: AnimationSpeedMode;
}

interface SpiralStarData {
  baseX: number;
  baseY: number;
  baseZ: number;
  radiusNorm: number;
  angle: number;
  tidalSensitivity: number;
}

const _targetCameraPos = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _posA = new THREE.Vector3();
const _posB = new THREE.Vector3();
const _companionLocalA = new THREE.Vector3();
const _companionLocalB = new THREE.Vector3();
const _invMatrixA = new THREE.Matrix4();
const _invMatrixB = new THREE.Matrix4();
const _midPoint = new THREE.Vector3();
const _ctrlPoint = new THREE.Vector3();
const _bridgeDir = new THREE.Vector3();
const _bridgePerp = new THREE.Vector3();

// Subtle camera focus offsets per space category while keeping both colliding galaxies framed
const CATEGORY_CAMERA_BIAS: Record<CategoryId | 'all', [number, number, number]> = {
  all: [0, 0, 0],
  missions: [-2.4, 1.4, -1.6],
  'solar-system': [1.6, 2.8, 1.8],
  'deep-universe': [2.8, -1.2, -2.4],
  observatories: [-2.6, 2.0, 1.2],
  'human-spaceflight': [1.2, -1.4, -1.8],
};

/**
 * Generates an instant procedural spiral galaxy texture so frame 0 renders seamlessly
 * while the ultra-high-resolution photographic galaxy plates decode asynchronously.
 */
function createFallbackSpiralTexture(
  coreHex: string,
  armHex: string,
  outerHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;

  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, size, size);

  const coreGrad = ctx.createRadialGradient(half, half, 0, half, half, half * 0.42);
  coreGrad.addColorStop(0, coreHex);
  coreGrad.addColorStop(0.32, armHex);
  coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = coreGrad;
  ctx.fillRect(0, 0, size, size);

  ctx.save();
  ctx.translate(half, half);
  ctx.globalCompositeOperation = 'screen';
  for (let arm = 0; arm < 2; arm++) {
    const baseOffset = arm * Math.PI;
    for (let i = 0; i < 240; i++) {
      const t = i / 240;
      const r = 12 + t * (half * 0.82);
      const theta = baseOffset + t * 4.2 + (Math.random() - 0.5) * 0.35;
      const x = Math.cos(theta) * r;
      const y = Math.sin(theta) * r;
      const blobR = 8 + (1 - t) * 16;
      const g = ctx.createRadialGradient(x, y, 0, x, y, blobR);
      g.addColorStop(0, t < 0.45 ? armHex : outerHex);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, blobR, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Custom GLSL shader material for high-resolution photographic spiral galaxies.
 * - Eliminates black background & circular telescope vignettes cleanly into deep space.
 * - Physically warps outer spiral arms in 3D toward the companion galaxy during collision.
 * - Amplifies sapphire-blue & rose-magenta starburst shockwaves during closest gravitational pass.
 */
function createCollidingGalaxyMaterial(
  initialTexture: THREE.Texture,
  starburstTint: THREE.Color,
  innerFeatherRadius: number,
  outerFeatherRadius: number
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: initialTexture },
      uCompanionLocalPos: { value: new THREE.Vector3(20, 0, 0) },
      uTidalStrength: { value: 0.0 },
      uCollisionFlash: { value: 0.0 },
      uTime: { value: 0.0 },
      uStarburstTint: { value: starburstTint },
      uInnerFeather: { value: innerFeatherRadius },
      uOuterFeather: { value: outerFeatherRadius },
    },
    vertexShader: `
      uniform vec3 uCompanionLocalPos;
      uniform float uTidalStrength;
      uniform float uTime;

      varying vec2 vUv;
      varying float vTidalFactor;
      varying float vRadialDist;

      void main() {
        vUv = uv;
        vec3 pos = position;

        vec2 centered = uv - vec2(0.5);
        float r = length(centered) * 2.0; // 0 at core -> 1 at edge
        vRadialDist = r;

        // Subtle realistic 3D galactic bulge thickness near center & gentle disc wave
        float bulge = exp(-r * r * 10.0) * 1.15;
        pos.z += bulge;

        // Real-time gravitational tidal stretching & vertical disc warp during collision
        vec3 toCompanion = uCompanionLocalPos - pos;
        float distToComp = max(4.0, length(toCompanion));
        vec3 pullDir = toCompanion / distToComp;

        // Outer spiral arms experience strong tidal drag; inner core stays gravitationally bound
        float armMask = smoothstep(0.18, 0.92, r);
        float directionalBias = max(0.0, dot(normalize(vec3(centered, 0.0001)), normalize(vec3(uCompanionLocalPos.xy, 0.0001))));
        float pullMag = uTidalStrength * armMask * (0.65 + 1.15 * directionalBias);

        // Stretch leading tidal bridge toward companion + opposing trailing tidal tail
        pos += pullDir * pullMag * 4.6;
        pos.z += sin(r * 5.2 - uTime * 0.8) * uTidalStrength * armMask * 1.4;

        vTidalFactor = clamp(pullMag * 1.35, 0.0, 1.0);

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uCollisionFlash;
      uniform vec3 uStarburstTint;
      uniform float uInnerFeather;
      uniform float uOuterFeather;

      varying vec2 vUv;
      varying float vTidalFactor;
      varying float vRadialDist;

      void main() {
        vec4 tex = texture2D(uMap, vUv);
        vec3 col = tex.rgb;

        // Smooth circular radial vignette mask so photographic edges melt completely into space
        float dist = length(vUv - vec2(0.5));
        float radialMask = 1.0 - smoothstep(uInnerFeather, uOuterFeather, dist);

        // Luminance-adaptive alpha dissolves pure pitch-black background pixels cleanly
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        float lumAlpha = smoothstep(0.025, 0.24, lum);

        // Boost natural spiral arm dynamic range + shock-triggered starburst glow at closest approach
        vec3 boosted = pow(max(col, vec3(0.0)), vec3(0.92)) * 1.18;
        float starburstMask = smoothstep(0.14, 0.52, lum) * (0.28 + 0.72 * vTidalFactor);
        boosted += uStarburstTint * starburstMask * uCollisionFlash * 0.52;

        float alpha = radialMask * lumAlpha * 0.96;
        if (alpha < 0.004) discard;

        gl_FragColor = vec4(boosted * alpha, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

/**
 * Builds a 3D volumetric star & H-II starburst cloud system matching a spiral galaxy's arms,
 * whose outer stars dynamically stretch into luminous tidal tails during collision.
 */
function createVolumetricSpiralStars(
  count: number,
  radius: number,
  armCount: number,
  twist: number,
  palette: THREE.Color[],
  starSpriteTex: THREE.Texture
): { points: THREE.Points; data: SpiralStarData[]; positions: Float32Array; geometry: THREE.BufferGeometry; material: THREE.PointsMaterial } {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const data: SpiralStarData[] = [];

  for (let i = 0; i < count; i++) {
    const rNorm = Math.pow(Math.random(), 0.72); // denser near core, sweeping out to halo
    const r = 0.6 + rNorm * radius;
    const arm = i % armCount;
    const armAngle = (arm / armCount) * Math.PI * 2;
    const scatter = (Math.random() - 0.5) * (0.45 + rNorm * 0.85);
    const angle = armAngle + rNorm * twist + scatter;

    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    const thickness = (1.0 - rNorm * 0.72) * 1.65;
    const z = (Math.random() - 0.5) * thickness;

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    data.push({
      baseX: x,
      baseY: y,
      baseZ: z,
      radiusNorm: rNorm,
      angle,
      tidalSensitivity: Math.max(0, (rNorm - 0.22) / 0.78) * (0.7 + Math.random() * 0.6),
    });

    // Core is warm cream-gold; outer spiral arms shift into sapphire blue & rose starburst knots
    const c =
      rNorm < 0.22
        ? palette[0]
        : Math.random() < 0.14
          ? palette[3]
          : palette[1 + Math.floor(Math.random() * 2)];
    const brightness = (0.55 + Math.random() * 0.45) * (1.08 - rNorm * 0.35);
    colors[i * 3] = c.r * brightness;
    colors[i * 3 + 1] = c.g * brightness;
    colors[i * 3 + 2] = c.b * brightness;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.48,
    map: starSpriteTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;

  return { points, data, positions, geometry, material };
}

export function SpaceCanvas({ activeCategory, speedMode }: SpaceCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const speedModeRef = useRef<AnimationSpeedMode>(speedMode);
  const categoryRef = useRef<CategoryId | 'all'>(activeCategory);

  useEffect(() => {
    speedModeRef.current = speedMode;
  }, [speedMode]);

  useEffect(() => {
    categoryRef.current = activeCategory;
  }, [activeCategory]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL (SwiftShader/llvmpipe/WARP) to pace CPU rendering cleanly
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x03050b);
    scene.fog = new THREE.FogExp2(0x03050b, 0.0028);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.2,
      450
    );
    camera.position.set(0, 6, 40);

    const disposables: { dispose: () => void }[] = [];
    const textureLoader = new THREE.TextureLoader();

    // 1. Ultra-High-Resolution JWST Deep-Field Space Backdrop Plane
    const deepFieldGeo = new THREE.PlaneGeometry(250, 140, 1, 1);
    const deepFieldMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
    });
    const deepFieldMesh = new THREE.Mesh(deepFieldGeo, deepFieldMat);
    deepFieldMesh.position.set(0, 0, -96);
    scene.add(deepFieldMesh);
    disposables.push(deepFieldGeo, deepFieldMat);

    textureLoader.load(SPACE_IMAGES.deepCosmicStarfield, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      deepFieldMat.map = tex;
      deepFieldMat.needsUpdate = true;
      disposables.push(tex);
    });

    // 2. 3D Parallax Deep-Space Starfield (2,000 realistic blackbody stars)
    const starSpriteTex = createGlowSpriteTexture(
      'rgba(255,255,255,1)',
      'rgba(220,238,255,0.68)',
      'rgba(147,197,253,0)'
    );
    disposables.push(starSpriteTex);

    const bgStarCount = 2000;
    const bgStarPos = new Float32Array(bgStarCount * 3);
    const bgStarCol = new Float32Array(bgStarCount * 3);
    const stellarPalette = [
      new THREE.Color(0xbfd8ff),
      new THREE.Color(0xf8fafc),
      new THREE.Color(0xfff1d2),
      new THREE.Color(0xffd4a3),
    ];

    for (let i = 0; i < bgStarCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 68 + Math.random() * 115;
      bgStarPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      bgStarPos[i * 3 + 1] = r * Math.cos(phi);
      bgStarPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 18;

      const c = stellarPalette[Math.floor(Math.random() * stellarPalette.length)];
      const b = 0.5 + Math.random() * 0.5;
      bgStarCol[i * 3] = c.r * b;
      bgStarCol[i * 3 + 1] = c.g * b;
      bgStarCol[i * 3 + 2] = c.b * b;
    }

    const bgStarGeo = new THREE.BufferGeometry();
    bgStarGeo.setAttribute('position', new THREE.BufferAttribute(bgStarPos, 3));
    bgStarGeo.setAttribute('color', new THREE.BufferAttribute(bgStarCol, 3));
    const bgStarMat = new THREE.PointsMaterial({
      size: 0.92,
      map: starSpriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const bgStarField = new THREE.Points(bgStarGeo, bgStarMat);
    scene.add(bgStarField);
    disposables.push(bgStarGeo, bgStarMat);

    // 3. Collision System Root (framed cleanly across viewport behind Space Cinema & Atlas)
    const collisionSystem = new THREE.Group();
    collisionSystem.position.set(0.5, 0.8, -6);
    scene.add(collisionSystem);

    // Core glow textures for the two galactic nuclei
    const coreGlowTexA = createGlowSpriteTexture(
      'rgba(255, 249, 232, 0.95)',
      'rgba(147, 197, 253, 0.36)',
      'rgba(59, 130, 246, 0)'
    );
    const coreGlowTexB = createGlowSpriteTexture(
      'rgba(255, 246, 224, 0.95)',
      'rgba(251, 180, 118, 0.38)',
      'rgba(236, 72, 153, 0)'
    );
    disposables.push(coreGlowTexA, coreGlowTexB);

    // --- GALAXY A: Primary Grand-Design Sapphire & Gold Spiral Galaxy ---
    const galaxyAGroup = new THREE.Group();
    const galaxyATilt = new THREE.Group();
    galaxyATilt.rotation.set(-0.62, 0.32, 0.18);
    galaxyAGroup.add(galaxyATilt);

    const fallbackTexA = createFallbackSpiralTexture(
      'rgba(255,246,220,0.9)',
      'rgba(125,180,255,0.45)',
      'rgba(236,72,153,0.18)',
      maxAnisotropy
    );
    const galaxyADiscGeo = new THREE.PlaneGeometry(34, 34, 56, 56);
    const galaxyADiscMat = createCollidingGalaxyMaterial(
      fallbackTexA,
      new THREE.Color(0x60a5fa),
      0.30,
      0.47
    );
    const galaxyADiscMesh = new THREE.Mesh(galaxyADiscGeo, galaxyADiscMat);
    galaxyATilt.add(galaxyADiscMesh);

    const starsA = createVolumetricSpiralStars(
      2100,
      15.2,
      2,
      4.4,
      [
        new THREE.Color(0xfff4d6),
        new THREE.Color(0x93c5fd),
        new THREE.Color(0xe0f2fe),
        new THREE.Color(0xf472b6),
      ],
      starSpriteTex
    );
    galaxyATilt.add(starsA.points);

    const coreMatA = new THREE.SpriteMaterial({
      map: coreGlowTexA,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const coreSpriteA = new THREE.Sprite(coreMatA);
    coreSpriteA.scale.set(10.5, 10.5, 1);
    galaxyATilt.add(coreSpriteA);

    collisionSystem.add(galaxyAGroup);
    disposables.push(
      fallbackTexA,
      galaxyADiscGeo,
      galaxyADiscMat,
      starsA.geometry,
      starsA.material,
      coreMatA
    );

    // Load ultra-high-resolution photographic Galaxy A texture
    textureLoader.load(SPACE_IMAGES.galaxyPrimarySpiral, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      galaxyADiscMat.uniforms.uMap.value = tex;
      disposables.push(tex);
    });

    // --- GALAXY B: Companion Golden-Amber & Violet-Blue Barred Spiral Galaxy ---
    const galaxyBGroup = new THREE.Group();
    const galaxyBTilt = new THREE.Group();
    galaxyBTilt.rotation.set(0.74, -0.46, -0.35);
    galaxyBGroup.add(galaxyBTilt);

    const fallbackTexB = createFallbackSpiralTexture(
      'rgba(255,244,214,0.9)',
      'rgba(245,176,102,0.45)',
      'rgba(129,140,248,0.22)',
      maxAnisotropy
    );
    const galaxyBDiscGeo = new THREE.PlaneGeometry(27, 27, 56, 56);
    const galaxyBDiscMat = createCollidingGalaxyMaterial(
      fallbackTexB,
      new THREE.Color(0xf472b6),
      0.31,
      0.48
    );
    const galaxyBDiscMesh = new THREE.Mesh(galaxyBDiscGeo, galaxyBDiscMat);
    galaxyBTilt.add(galaxyBDiscMesh);

    const starsB = createVolumetricSpiralStars(
      1700,
      12.4,
      2,
      -4.1,
      [
        new THREE.Color(0xffedd5),
        new THREE.Color(0xfdba74),
        new THREE.Color(0xa5b4fc),
        new THREE.Color(0xfb7185),
      ],
      starSpriteTex
    );
    galaxyBTilt.add(starsB.points);

    const coreMatB = new THREE.SpriteMaterial({
      map: coreGlowTexB,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const coreSpriteB = new THREE.Sprite(coreMatB);
    coreSpriteB.scale.set(9.0, 9.0, 1);
    galaxyBTilt.add(coreSpriteB);

    collisionSystem.add(galaxyBGroup);
    disposables.push(
      fallbackTexB,
      galaxyBDiscGeo,
      galaxyBDiscMat,
      starsB.geometry,
      starsB.material,
      coreMatB
    );

    // Load ultra-high-resolution photographic Galaxy B texture
    textureLoader.load(SPACE_IMAGES.galaxyCompanionSpiral, (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      galaxyBDiscMat.uniforms.uMap.value = tex;
      disposables.push(tex);
    });

    // 4. Dynamic Intergalactic Tidal Bridge & Starburst Stream connecting the colliding galaxies
    const bridgeCount = 900;
    const bridgePositions = new Float32Array(bridgeCount * 3);
    const bridgeColors = new Float32Array(bridgeCount * 3);
    const bridgeMeta: { u: number; spread: number; phase: number; swirlSpeed: number; sign: number }[] = [];
    const bridgePalette = [
      new THREE.Color(0x93c5fd),
      new THREE.Color(0xe0e7ff),
      new THREE.Color(0xf9a8d4),
      new THREE.Color(0xfde68a),
    ];

    for (let i = 0; i < bridgeCount; i++) {
      const u = Math.random();
      const spread = 0.6 + Math.random() * 3.4;
      const phase = Math.random() * Math.PI * 2;
      const swirlSpeed = 0.28 + Math.random() * 0.55;
      const sign = i % 2 === 0 ? 1 : -1;
      bridgeMeta.push({ u, spread, phase, swirlSpeed, sign });

      const c = bridgePalette[Math.floor(Math.random() * bridgePalette.length)];
      const b = 0.55 + Math.random() * 0.45;
      bridgeColors[i * 3] = c.r * b;
      bridgeColors[i * 3 + 1] = c.g * b;
      bridgeColors[i * 3 + 2] = c.b * b;
    }

    const bridgeGeo = new THREE.BufferGeometry();
    bridgeGeo.setAttribute('position', new THREE.BufferAttribute(bridgePositions, 3));
    bridgeGeo.setAttribute('color', new THREE.BufferAttribute(bridgeColors, 3));
    const bridgeMat = new THREE.PointsMaterial({
      size: 0.62,
      map: starSpriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const tidalBridgePoints = new THREE.Points(bridgeGeo, bridgeMat);
    tidalBridgePoints.frustumCulled = false;
    collisionSystem.add(tidalBridgePoints);
    disposables.push(bridgeGeo, bridgeMat);

    // Pre-warm GPU shaders once on real GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let mouseX = 0;
    let mouseY = 0;
    let scrollY = window.scrollY;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      mouseY = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;
    let lastNow = performance.now();
    // Start mid-approach so visitors immediately see both dramatic spiral galaxies colliding
    let elapsed = 4.6;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function updateTidalStars(
      starSystem: { data: SpiralStarData[]; positions: Float32Array; geometry: THREE.BufferGeometry },
      companionLocal: THREE.Vector3,
      tidalStrength: number,
      timeSec: number
    ) {
      const { data, positions, geometry } = starSystem;
      const cx = companionLocal.x;
      const cy = companionLocal.y;
      const cz = companionLocal.z;
      const compLen = Math.max(4.0, Math.hypot(cx, cy, cz));
      const dirX = cx / compLen;
      const dirY = cy / compLen;
      const dirZ = cz / compLen;

      for (let i = 0; i < data.length; i++) {
        const s = data[i];
        const pull = s.tidalSensitivity * tidalStrength;

        // Stars on the facing side stretch into a tidal bridge; opposite side whips into a sweeping tail
        const dot = (s.baseX * dirX + s.baseY * dirY) / Math.max(1.0, Math.hypot(s.baseX, s.baseY));
        const stretch = pull * (dot >= 0 ? 4.8 * (0.4 + dot) : -3.4 * (0.3 - dot));
        const swirl = Math.sin(s.angle * 2.0 - timeSec * 0.45) * pull * 1.6;

        positions[i * 3] = s.baseX + dirX * stretch - dirY * swirl;
        positions[i * 3 + 1] = s.baseY + dirY * stretch + dirX * swirl;
        positions[i * 3 + 2] = s.baseZ + dirZ * stretch * 0.65 + Math.cos(s.angle + timeSec * 0.4) * pull * 1.25;
      }
      geometry.attributes.position.needsUpdate = true;
    }

    function tick() {
      if (disposed) return;

      const now = performance.now();
      const rawDt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      const mode = prefersReducedMotion ? 'paused' : speedModeRef.current;
      const timeScale = mode === 'paused' ? 0 : mode === 'warp' ? 3.4 : mode === 'calm' ? 0.38 : 1.0;
      const dt = rawDt * timeScale;
      elapsed += dt;

      // Gravitational binary collision orbit (smooth continuous grazing encounter & tidal dance)
      const orbitAngle = elapsed * 0.14;
      // Separation breathes smoothly between wide approach (~21) and dramatic overlapping collision (~6.6)
      const approachWave = 0.5 + 0.5 * Math.cos(elapsed * 0.24);
      const separation = 6.6 + approachWave * 14.5;
      const proximity = 1.0 - (separation - 6.6) / 14.5; // 0 = wide, 1 = deep collision overlap
      const tidalStrength = Math.pow(proximity, 1.35);

      // Mass-weighted positions around shared barycenter (Galaxy A heavier than Galaxy B)
      const rA = separation * 0.43;
      const rB = separation * 0.57;

      _posA.set(
        -Math.cos(orbitAngle) * rA,
        Math.sin(orbitAngle) * rA * 0.34,
        Math.sin(orbitAngle * 1.15) * rA * 0.28
      );
      _posB.set(
        Math.cos(orbitAngle) * rB,
        -Math.sin(orbitAngle) * rB * 0.38,
        -Math.sin(orbitAngle * 1.15) * rB * 0.32
      );

      galaxyAGroup.position.copy(_posA);
      galaxyBGroup.position.copy(_posB);

      // Continuous authentic galactic rotation + subtle tidal precession
      galaxyADiscMesh.rotation.z = elapsed * 0.13;
      starsA.points.rotation.z = elapsed * 0.13;
      galaxyATilt.rotation.x = -0.62 + Math.sin(elapsed * 0.16) * 0.08 * tidalStrength;

      galaxyBDiscMesh.rotation.z = -elapsed * 0.17;
      starsB.points.rotation.z = -elapsed * 0.17;
      galaxyBTilt.rotation.x = 0.74 - Math.cos(elapsed * 0.18) * 0.1 * tidalStrength;

      // Compute each galaxy's companion position in local disc coordinates for exact tidal warping
      galaxyADiscMesh.updateMatrixWorld(true);
      galaxyBDiscMesh.updateMatrixWorld(true);

      _invMatrixA.copy(galaxyADiscMesh.matrixWorld).invert();
      _companionLocalA.copy(galaxyBGroup.getWorldPosition(_companionLocalA)).applyMatrix4(_invMatrixA);

      _invMatrixB.copy(galaxyBDiscMesh.matrixWorld).invert();
      _companionLocalB.copy(galaxyAGroup.getWorldPosition(_companionLocalB)).applyMatrix4(_invMatrixB);

      // Update photographic galaxy shaders
      galaxyADiscMat.uniforms.uCompanionLocalPos.value.copy(_companionLocalA);
      galaxyADiscMat.uniforms.uTidalStrength.value = tidalStrength * 0.85;
      galaxyADiscMat.uniforms.uCollisionFlash.value = tidalStrength;
      galaxyADiscMat.uniforms.uTime.value = elapsed;

      galaxyBDiscMat.uniforms.uCompanionLocalPos.value.copy(_companionLocalB);
      galaxyBDiscMat.uniforms.uTidalStrength.value = tidalStrength * 1.05;
      galaxyBDiscMat.uniforms.uCollisionFlash.value = tidalStrength;
      galaxyBDiscMat.uniforms.uTime.value = elapsed;

      // Active galactic core brightening as starburst shockwaves ignite
      const corePulse = 0.72 + tidalStrength * 0.28 + Math.sin(elapsed * 1.6) * 0.04;
      coreMatA.opacity = corePulse;
      coreMatB.opacity = corePulse;
      coreSpriteA.scale.setScalar(10.2 + tidalStrength * 3.4);
      coreSpriteB.scale.setScalar(8.8 + tidalStrength * 3.2);

      // Update 3D volumetric tidal-tail star streams on both galaxies
      updateTidalStars(starsA, _companionLocalA, tidalStrength * 0.82, elapsed);
      updateTidalStars(starsB, _companionLocalB, tidalStrength * 0.96, elapsed);

      // Update dynamic luminous intergalactic tidal bridge curving between Galaxy A & Galaxy B
      _midPoint.addVectors(_posA, _posB).multiplyScalar(0.5);
      _bridgeDir.subVectors(_posB, _posA);
      _bridgePerp.set(-_bridgeDir.y, _bridgeDir.x, _bridgeDir.z * 0.5).normalize();
      const curveLift = (2.6 + (1.0 - tidalStrength) * 4.2) * Math.sin(orbitAngle + 0.8);
      _ctrlPoint.copy(_midPoint).addScaledVector(_bridgePerp, curveLift);

      for (let i = 0; i < bridgeCount; i++) {
        const m = bridgeMeta[i];
        const u = (m.u + elapsed * m.swirlSpeed * 0.08 * m.sign + 10) % 1;
        const invU = 1 - u;

        // Quadratic Bézier arc connecting both galactic cores through curved tidal plume
        const bx = invU * invU * _posA.x + 2 * invU * u * _ctrlPoint.x + u * u * _posB.x;
        const by = invU * invU * _posA.y + 2 * invU * u * _ctrlPoint.y + u * u * _posB.y;
        const bz = invU * invU * _posA.z + 2 * invU * u * _ctrlPoint.z + u * u * _posB.z;

        const archWidth = Math.sin(u * Math.PI) * m.spread * (0.65 + tidalStrength * 0.85);
        const theta = m.phase + elapsed * m.swirlSpeed + u * 6.0;

        bridgePositions[i * 3] = bx + Math.cos(theta) * archWidth;
        bridgePositions[i * 3 + 1] = by + Math.sin(theta) * archWidth;
        bridgePositions[i * 3 + 2] = bz + Math.sin(theta * 0.7) * archWidth * 0.75;
      }
      bridgeGeo.attributes.position.needsUpdate = true;
      bridgeMat.opacity = 0.22 + tidalStrength * 0.66;

      // Subtle deep-field drift
      bgStarField.rotation.y = elapsed * 0.004;
      deepFieldMesh.rotation.z = Math.sin(elapsed * 0.015) * 0.03;

      // Damped cinematic camera glide with pointer parallax + scroll depth
      const bias = CATEGORY_CAMERA_BIAS[categoryRef.current] ?? CATEGORY_CAMERA_BIAS.all;
      const scrollRatio = Math.min(1.5, scrollY / 1600);
      const driftX = Math.sin(elapsed * 0.07) * 3.4;
      const driftY = Math.cos(elapsed * 0.055) * 2.1;

      _targetCameraPos.set(
        driftX + bias[0] + mouseX * 3.4,
        4.6 + driftY + bias[1] - mouseY * 2.2 - scrollRatio * 3.5,
        36.5 + bias[2] + scrollRatio * 4.5 - tidalStrength * 2.8
      );

      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCameraPos.x, 2.2, rawDt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCameraPos.y, 2.2, rawDt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCameraPos.z, 2.2, rawDt);

      _lookTarget.set(0.5 + mouseX * 1.1, 0.6 - scrollRatio * 1.0, -6);
      camera.lookAt(_lookTarget);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      for (const d of disposables) d.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none w-full h-full overflow-hidden bg-[#03050B]"
    />
  );
}
