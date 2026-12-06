import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  Globe,
  Orbit,
  Pause,
  Play,
  RotateCcw,
  Tag,
} from 'lucide-react';
import {
  SOLAR_BODIES_3D,
  SOLAR_BODY_MAP,
  type CelestialBody3D,
  type CelestialBodyId,
} from '../data/solarSystem3DData';
import {
  createAtmosphereMaterial,
  createPlanetaryRingTexture,
  createPlanetTextures,
  createRadialGlowTexture,
  createSolarPhotosphereMaterial,
} from '../three/solarTextures';
import { ROUTES } from '../lib/routes';
import { createSeededRng } from '../utils/math';

type CameraPresetId = 'overview' | 'top' | 'inner';

const SPEED_OPTIONS = [0.25, 1, 3, 10, 25] as const;

// Pre-allocated math helpers at module scope to prevent GC in animation loop
const _worldPos = new THREE.Vector3();
const _prevWorldPos = new THREE.Vector3();
const _deltaPos = new THREE.Vector3();
const _desiredCamPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();
const _projVec = new THREE.Vector3();
const _rayMouse = new THREE.Vector2();
const _dummyObj = new THREE.Object3D();
const _tmpColor = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function buildRadialRingGeometry(
  innerRadius: number,
  outerRadius: number,
  thetaSegments = 128
): THREE.RingGeometry {
  const geom = new THREE.RingGeometry(innerRadius, outerRadius, thetaSegments, 1);
  const pos = geom.attributes.position;
  const uv = geom.attributes.uv;
  const span = outerRadius - innerRadius;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const r = Math.sqrt(x * x + y * y);
    const u = Math.max(0, Math.min(1, (r - innerRadius) / span));
    uv.setXY(i, u, 0.5);
  }
  uv.needsUpdate = true;
  return geom;
}

interface MoonRuntime {
  pivot: THREE.Group;
  mesh: THREE.Mesh;
  angle: number;
  orbitSpeed: number;
  orbitRadius: number;
}

interface BodyRuntime {
  spec: CelestialBody3D;
  orbitPlane: THREE.Group;
  bodyGroup: THREE.Group;
  tiltGroup: THREE.Group;
  surfaceMesh: THREE.Mesh;
  cloudMesh?: THREE.Mesh;
  orbitLine?: THREE.LineLoop;
  orbitMaterial?: THREE.LineBasicMaterial;
  hitProxy: THREE.Mesh;
  moons: MoonRuntime[];
  angle: number;
  prevWorldPos: THREE.Vector3;
}

interface SceneControlsApi {
  focusBody: (id: CelestialBodyId | null) => void;
  applyPreset: (preset: CameraPresetId) => void;
}

export function SolarSystem3DPage() {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const labelElsRef = useRef<Partial<Record<CelestialBodyId, HTMLButtonElement | null>>>({});
  const sceneApiRef = useRef<SceneControlsApi | null>(null);

  const [selectedBodyId, setSelectedBodyId] = useState<CelestialBodyId | null>(null);
  const [hoveredBodyName, setHoveredBodyName] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [timeSpeed, setTimeSpeed] = useState<number>(1);
  const [showOrbits, setShowOrbits] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<CameraPresetId | null>('overview');
  const [contextLost, setContextLost] = useState<boolean>(false);
  const [webglUnsupported, setWebglUnsupported] = useState<boolean>(false);

  // Live mutable refs read inside the WebGL animation loop without re-creating the scene
  const simStateRef = useRef({
    selectedBodyId: null as CelestialBodyId | null,
    isPlaying: true,
    timeSpeed: 1,
    showOrbits: true,
    showLabels: true,
  });

  useEffect(() => {
    simStateRef.current.selectedBodyId = selectedBodyId;
  }, [selectedBodyId]);

  useEffect(() => {
    simStateRef.current.isPlaying = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    simStateRef.current.timeSpeed = timeSpeed;
  }, [timeSpeed]);

  useEffect(() => {
    simStateRef.current.showOrbits = showOrbits;
  }, [showOrbits]);

  useEffect(() => {
    simStateRef.current.showLabels = showLabels;
  }, [showLabels]);

  const handleSelectBody = useCallback((id: CelestialBodyId | null) => {
    setSelectedBodyId(id);
    if (id !== null) {
      setActivePreset(null);
    } else {
      setActivePreset('overview');
    }
    sceneApiRef.current?.focusBody(id);
  }, []);

  const handleCameraPreset = useCallback((preset: CameraPresetId) => {
    setSelectedBodyId(null);
    setActivePreset(preset);
    sceneApiRef.current?.applyPreset(preset);
  }, []);

  // Keyboard shortcuts: Space (Play/Pause), H (Hide/Show Controls), R (Reset Overview)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key === 'h' || e.key === 'H') {
        setDockCollapsed((c) => !c);
      } else if (e.key === 'r' || e.key === 'R') {
        handleCameraPreset('overview');
      } else if (e.key === 'Escape') {
        handleCameraPreset('overview');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCameraPreset]);

  // Mount Three.js high-resolution Solar System once
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnsupported(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const initialW = Math.max(1, container.clientWidth);
    const initialH = Math.max(1, container.clientHeight);
    renderer.setSize(initialW, initialH, false);
    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x03050c);
    scene.fog = new THREE.FogExp2(0x03050c, 0.00145);

    // Subtle procedural studio environment for metallic/icy rim speculars
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.22;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(46, initialW / initialH, 0.15, 1600);
    camera.position.set(0, 56, 118);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.enablePan = true;
    controls.minDistance = 2.1;
    controls.maxDistance = 320;
    controls.target.set(0, 0, 0);
    controls.update();

    // Lighting rig: Warm solar PointLight + cool starlight HemisphereLight fill
    const sunPointLight = new THREE.PointLight(0xfff4dd, 3.6, 0, 0.02);
    sunPointLight.position.set(0, 0, 0);
    if (!isSoftwareGl) {
      sunPointLight.castShadow = true;
      sunPointLight.shadow.mapSize.set(1024, 1024);
      sunPointLight.shadow.bias = -0.0005;
    }
    scene.add(sunPointLight);

    const starlightFill = new THREE.HemisphereLight(0x88b2ff, 0x161d33, 0.34);
    scene.add(starlightFill);

    // Track disposable resources for clean unmount
    const disposables: { dispose: () => void }[] = [envTarget];
    const track = <T extends { dispose: () => void }>(res: T): T => {
      disposables.push(res);
      return res;
    };

    // 1. High-Resolution 3D Starfield + Milky Way Band
    const starSpriteTex = track(
      createRadialGlowTexture(
        'rgba(255,255,255,1)',
        'rgba(235,244,255,0.7)',
        'rgba(180,210,255,0.12)',
        64
      )
    );
    {
      const starCount = 3400;
      const positions = new Float32Array(starCount * 3);
      const colors = new Float32Array(starCount * 3);
      const rng = createSeededRng(202605);
      const spectralPalette = [
        new THREE.Color('#B7D5FF'),
        new THREE.Color('#E3EEFF'),
        new THREE.Color('#FFFFFF'),
        new THREE.Color('#FFF3D6'),
        new THREE.Color('#FFD2A1'),
      ];

      for (let i = 0; i < starCount; i++) {
        const isMilkyWay = rng() < 0.44;
        const r = 340 + rng() * 340;
        const theta = rng() * Math.PI * 2;
        let phi: number;
        if (isMilkyWay) {
          // Concentrate stars along a gently inclined galactic band
          const spread = (rng() + rng() + rng() - 1.5) * 0.24;
          phi = Math.PI * 0.5 + spread + Math.sin(theta + 0.6) * 0.34;
        } else {
          phi = Math.acos(2 * rng() - 1);
        }

        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi);
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

        const col = spectralPalette[Math.floor(rng() * spectralPalette.length)];
        const brightness = isMilkyWay ? 0.55 + rng() * 0.45 : 0.45 + rng() * 0.55;
        colors[i * 3] = col.r * brightness;
        colors[i * 3 + 1] = col.g * brightness;
        colors[i * 3 + 2] = col.b * brightness;
      }

      const starGeom = track(new THREE.BufferGeometry());
      starGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      starGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const starMat = track(
        new THREE.PointsMaterial({
          size: 2.05,
          sizeAttenuation: true,
          map: starSpriteTex,
          vertexColors: true,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      const stars = new THREE.Points(starGeom, starMat);
      scene.add(stars);
    }

    // 2. Build Sun + 8 Planets + Moons + Rings + Precision Orbit Paths
    const bodyRuntimes: BodyRuntime[] = [];
    const runtimeById = new Map<CelestialBodyId, BodyRuntime>();
    const raycastProxies: THREE.Mesh[] = [];
    let solarShaderMat: THREE.ShaderMaterial | null = null;
    let sunCoronaSprite: THREE.Sprite | null = null;

    const sharedSphereHi = track(new THREE.SphereGeometry(1, 64, 48));
    const sharedSphereMoon = track(new THREE.SphereGeometry(1, 24, 18));
    const sharedHitSphere = track(new THREE.SphereGeometry(1, 16, 12));
    const sharedHitMat = track(new THREE.MeshBasicMaterial({ visible: false }));

    for (const spec of SOLAR_BODIES_3D) {
      const orbitPlane = new THREE.Group();
      orbitPlane.rotation.z = THREE.MathUtils.degToRad(spec.inclinationDeg);
      scene.add(orbitPlane);

      const bodyGroup = new THREE.Group();
      orbitPlane.add(bodyGroup);

      const tiltGroup = new THREE.Group();
      tiltGroup.rotation.z = THREE.MathUtils.degToRad(spec.axialTiltDeg);
      bodyGroup.add(tiltGroup);

      const texSet = createPlanetTextures(spec.id, maxAnisotropy);
      track(texSet.map);
      if (texSet.bumpMap) track(texSet.bumpMap);
      if (texSet.roughnessMap) track(texSet.roughnessMap);
      if (texSet.cloudsMap) track(texSet.cloudsMap);

      let surfaceMesh: THREE.Mesh;
      let cloudMesh: THREE.Mesh | undefined;

      if (spec.id === 'sun') {
        solarShaderMat = track(createSolarPhotosphereMaterial(texSet.map));
        surfaceMesh = new THREE.Mesh(sharedSphereHi, solarShaderMat);
        surfaceMesh.scale.setScalar(spec.radius);
        tiltGroup.add(surfaceMesh);

        // Multi-layered volumetric solar corona halo
        const coronaTex = track(
          createRadialGlowTexture(
            'rgba(255, 245, 200, 0.95)',
            'rgba(255, 168, 42, 0.42)',
            'rgba(255, 92, 12, 0.08)',
            256
          )
        );
        const coronaMat = track(
          new THREE.SpriteMaterial({
            map: coronaTex,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        );
        sunCoronaSprite = new THREE.Sprite(coronaMat);
        sunCoronaSprite.scale.setScalar(spec.radius * 4.4);
        bodyGroup.add(sunCoronaSprite);

        const outerHaloTex = track(
          createRadialGlowTexture(
            'rgba(255, 210, 120, 0.3)',
            'rgba(255, 130, 35, 0.1)',
            'rgba(180, 60, 10, 0.015)',
            256
          )
        );
        const outerHaloMat = track(
          new THREE.SpriteMaterial({
            map: outerHaloTex,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        );
        const outerHalo = new THREE.Sprite(outerHaloMat);
        outerHalo.scale.setScalar(spec.radius * 8.2);
        bodyGroup.add(outerHalo);
      } else {
        const isGasGiant =
          spec.id === 'jupiter' ||
          spec.id === 'saturn' ||
          spec.id === 'uranus' ||
          spec.id === 'neptune';

        const mat = track(
          new THREE.MeshStandardMaterial({
            map: texSet.map,
            bumpMap: texSet.bumpMap,
            bumpScale: spec.id === 'mercury' || spec.id === 'mars' ? 0.065 : 0.022,
            roughnessMap: texSet.roughnessMap,
            roughness: spec.id === 'earth' ? 0.95 : isGasGiant ? 0.72 : 0.88,
            metalness: 0.04,
          })
        );

        surfaceMesh = new THREE.Mesh(sharedSphereHi, mat);
        surfaceMesh.scale.setScalar(spec.radius);
        // Gas giants exhibit authentic slight polar oblateness
        if (spec.id === 'saturn') {
          surfaceMesh.scale.set(spec.radius, spec.radius * 0.91, spec.radius);
        } else if (spec.id === 'jupiter') {
          surfaceMesh.scale.set(spec.radius, spec.radius * 0.94, spec.radius);
        }
        surfaceMesh.castShadow = !isSoftwareGl;
        surfaceMesh.receiveShadow = !isSoftwareGl;
        tiltGroup.add(surfaceMesh);

        // Earth's independent swirling 3D cloud deck
        if (spec.id === 'earth' && texSet.cloudsMap) {
          const cloudMat = track(
            new THREE.MeshStandardMaterial({
              map: texSet.cloudsMap,
              transparent: true,
              opacity: 0.9,
              roughness: 0.85,
              metalness: 0.0,
              depthWrite: false,
            })
          );
          cloudMesh = new THREE.Mesh(sharedSphereHi, cloudMat);
          cloudMesh.scale.setScalar(spec.radius * 1.018);
          tiltGroup.add(cloudMesh);
        }

        // Rayleigh/Fresnel atmosphere limb glow
        if (spec.atmosphereColor && spec.atmosphereOpacity) {
          const atmoMat = track(
            createAtmosphereMaterial(spec.atmosphereColor, spec.atmosphereOpacity)
          );
          const atmoMesh = new THREE.Mesh(sharedSphereHi, atmoMat);
          atmoMesh.scale.setScalar(spec.radius * 1.055);
          tiltGroup.add(atmoMesh);
        }

        // Planetary Rings (Saturn & Uranus) with accurate radial UV mapping
        if (spec.rings) {
          const ringTex = track(
            createPlanetaryRingTexture(spec.rings.style, maxAnisotropy)
          );
          const ringGeom = track(
            buildRadialRingGeometry(
              spec.radius * spec.rings.innerScale,
              spec.radius * spec.rings.outerScale,
              144
            )
          );
          const ringMat = track(
            new THREE.MeshStandardMaterial({
              map: ringTex,
              transparent: true,
              side: THREE.DoubleSide,
              roughness: 0.78,
              metalness: 0.05,
              depthWrite: false,
              alphaTest: 0.01,
            })
          );
          const ringMesh = new THREE.Mesh(ringGeom, ringMat);
          ringMesh.rotation.x = Math.PI / 2;
          ringMesh.receiveShadow = !isSoftwareGl;
          tiltGroup.add(ringMesh);
        }
      }

      // Orbiting 3D Moons with fine orbital paths
      const moonRuntimes: MoonRuntime[] = [];
      for (const m of spec.moons) {
        const moonPlane = new THREE.Group();
        moonPlane.rotation.z = THREE.MathUtils.degToRad(m.inclinationDeg);
        bodyGroup.add(moonPlane);

        // Subtle lunar orbit circle
        const mPts: THREE.Vector3[] = [];
        for (let seg = 0; seg < 64; seg++) {
          const a = (seg / 64) * Math.PI * 2;
          mPts.push(new THREE.Vector3(Math.cos(a) * m.orbitRadius, 0, Math.sin(a) * m.orbitRadius));
        }
        const mLineGeom = track(new THREE.BufferGeometry().setFromPoints(mPts));
        const mLineMat = track(
          new THREE.LineBasicMaterial({
            color: 0x94a3b8,
            transparent: true,
            opacity: 0.16,
          })
        );
        const mLine = new THREE.LineLoop(mLineGeom, mLineMat);
        moonPlane.add(mLine);

        const mMat = track(
          new THREE.MeshStandardMaterial({
            color: m.color,
            roughness: 0.9,
            metalness: 0.04,
          })
        );
        const mMesh = new THREE.Mesh(sharedSphereMoon, mMat);
        mMesh.scale.setScalar(m.radius);
        mMesh.position.set(
          Math.cos(m.initialAngle) * m.orbitRadius,
          0,
          Math.sin(m.initialAngle) * m.orbitRadius
        );
        moonPlane.add(mMesh);

        moonRuntimes.push({
          pivot: moonPlane,
          mesh: mMesh,
          angle: m.initialAngle,
          orbitSpeed: m.orbitSpeed,
          orbitRadius: m.orbitRadius,
        });
      }

      // Precision Elliptical Planetary Orbit Ring
      let orbitLine: THREE.LineLoop | undefined;
      let orbitMaterial: THREE.LineBasicMaterial | undefined;
      if (spec.orbitRadius > 0) {
        const segments = 192;
        const pts: THREE.Vector3[] = [];
        const a = spec.orbitRadius;
        const b = a * Math.sqrt(1 - spec.eccentricity * spec.eccentricity);
        const cOffset = a * spec.eccentricity;
        for (let i = 0; i < segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          pts.push(new THREE.Vector3(Math.cos(theta) * a - cOffset, 0, Math.sin(theta) * b));
        }
        const lineGeom = track(new THREE.BufferGeometry().setFromPoints(pts));
        orbitMaterial = track(
          new THREE.LineBasicMaterial({
            color: new THREE.Color(spec.accentHex),
            transparent: true,
            opacity: 0.24,
          })
        );
        orbitLine = new THREE.LineLoop(lineGeom, orbitMaterial);
        orbitPlane.add(orbitLine);
      }

      // Invisible oversized raycast proxy on layer 1 for effortless planet clicking
      const hitProxy = new THREE.Mesh(sharedHitSphere, sharedHitMat);
      hitProxy.scale.setScalar(Math.max(spec.radius * 1.45, 1.55));
      hitProxy.layers.set(1);
      hitProxy.userData.bodyId = spec.id;
      bodyGroup.add(hitProxy);
      raycastProxies.push(hitProxy);

      // Position at initial orbital anomaly
      if (spec.orbitRadius > 0) {
        const a = spec.orbitRadius;
        const b = a * Math.sqrt(1 - spec.eccentricity * spec.eccentricity);
        const cOffset = a * spec.eccentricity;
        bodyGroup.position.set(
          Math.cos(spec.initialAngle) * a - cOffset,
          0,
          Math.sin(spec.initialAngle) * b
        );
      }
      bodyGroup.updateMatrixWorld(true);
      const startWorld = new THREE.Vector3();
      bodyGroup.getWorldPosition(startWorld);

      const runtime: BodyRuntime = {
        spec,
        orbitPlane,
        bodyGroup,
        tiltGroup,
        surfaceMesh,
        cloudMesh,
        orbitLine,
        orbitMaterial,
        hitProxy,
        moons: moonRuntimes,
        angle: spec.initialAngle,
        prevWorldPos: startWorld,
      };
      bodyRuntimes.push(runtime);
      runtimeById.set(spec.id, runtime);
    }

    // 3. Instanced Main Asteroid Belt (between Mars & Jupiter) + Kuiper Belt (beyond Neptune)
    let mainBeltMesh: THREE.InstancedMesh;
    let kuiperBeltMesh: THREE.InstancedMesh;
    {
      const rockGeom = track(new THREE.DodecahedronGeometry(0.16, 0));
      const posAttr = rockGeom.attributes.position;
      const rockRng = createSeededRng(1337);
      for (let i = 0; i < posAttr.count; i++) {
        const scale = 0.78 + rockRng() * 0.44;
        posAttr.setXYZ(
          i,
          posAttr.getX(i) * scale,
          posAttr.getY(i) * scale,
          posAttr.getZ(i) * scale
        );
      }
      rockGeom.computeVertexNormals();

      const rockMat = track(
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.92,
          metalness: 0.08,
        })
      );

      const mainCount = 1350;
      mainBeltMesh = new THREE.InstancedMesh(rockGeom, rockMat, mainCount);
      mainBeltMesh.frustumCulled = false;
      const rng = createSeededRng(55123);
      for (let i = 0; i < mainCount; i++) {
        const angle = rng() * Math.PI * 2;
        const radius = 34.4 + rng() * 5.4;
        const y = (rng() - 0.5) * 1.9;
        _dummyObj.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
        _dummyObj.rotation.set(rng() * Math.PI, rng() * Math.PI, rng() * Math.PI);
        const s = 0.45 + Math.pow(rng(), 2.2) * 1.65;
        _dummyObj.scale.set(s * (0.8 + rng() * 0.4), s * (0.7 + rng() * 0.5), s);
        _dummyObj.updateMatrix();
        mainBeltMesh.setMatrixAt(i, _dummyObj.matrix);

        const shade = 0.42 + rng() * 0.32;
        _tmpColor.setRGB(shade * 1.08, shade * 0.98, shade * 0.88);
        mainBeltMesh.setColorAt(i, _tmpColor);
      }
      mainBeltMesh.instanceMatrix.needsUpdate = true;
      if (mainBeltMesh.instanceColor) mainBeltMesh.instanceColor.needsUpdate = true;
      scene.add(mainBeltMesh);

      const kuiperCount = 620;
      kuiperBeltMesh = new THREE.InstancedMesh(rockGeom, rockMat, kuiperCount);
      kuiperBeltMesh.frustumCulled = false;
      for (let i = 0; i < kuiperCount; i++) {
        const angle = rng() * Math.PI * 2;
        const radius = 98 + rng() * 26;
        const y = (rng() - 0.5) * 5.8;
        _dummyObj.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
        _dummyObj.rotation.set(rng() * Math.PI, rng() * Math.PI, rng() * Math.PI);
        const s = 0.55 + Math.pow(rng(), 2) * 1.75;
        _dummyObj.scale.setScalar(s);
        _dummyObj.updateMatrix();
        kuiperBeltMesh.setMatrixAt(i, _dummyObj.matrix);

        const shade = 0.44 + rng() * 0.28;
        _tmpColor.setRGB(shade * 0.86, shade * 0.96, shade * 1.15);
        kuiperBeltMesh.setColorAt(i, _tmpColor);
      }
      kuiperBeltMesh.instanceMatrix.needsUpdate = true;
      if (kuiperBeltMesh.instanceColor) kuiperBeltMesh.instanceColor.needsUpdate = true;
      scene.add(kuiperBeltMesh);
    }

    // Pre-warm shaders once on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth camera fly-to transition state (exponentially damped, cancelled on user drag)
    const camTransition = {
      active: false,
      targetBodyId: null as CelestialBodyId | null,
      goalPos: new THREE.Vector3(0, 56, 118),
      goalTarget: new THREE.Vector3(0, 0, 0),
    };

    const startFlyToBody = (id: CelestialBodyId | null) => {
      if (id === null) {
        camTransition.active = true;
        camTransition.targetBodyId = null;
        camTransition.goalTarget.set(0, 0, 0);
        camTransition.goalPos.set(0, 56, 118);
        return;
      }
      const rt = runtimeById.get(id);
      if (!rt) return;
      rt.bodyGroup.getWorldPosition(_worldPos);
      camTransition.active = true;
      camTransition.targetBodyId = id;
      camTransition.goalTarget.copy(_worldPos);

      // Compute graceful offset distance proportional to planet/ring radius
      const ringMult = rt.spec.rings ? rt.spec.rings.outerScale : 1;
      const dist = Math.max(rt.spec.radius * ringMult * 3.1, id === 'sun' ? 22 : 4.8);
      // Approach from sunlit-side three-quarter angle for cinematic terminator contrast
      const radialDir =
        id === 'sun'
          ? new THREE.Vector3(0.45, 0.28, 0.85).normalize()
          : _worldPos.clone().normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), -0.68);
      camTransition.goalPos.set(
        _worldPos.x + radialDir.x * dist,
        _worldPos.y + dist * 0.36,
        _worldPos.z + radialDir.z * dist
      );
    };

    const applyPreset = (preset: CameraPresetId) => {
      camTransition.active = true;
      camTransition.targetBodyId = null;
      camTransition.goalTarget.set(0, 0, 0);
      if (preset === 'overview') {
        camTransition.goalPos.set(0, 56, 118);
      } else if (preset === 'top') {
        camTransition.goalPos.set(0, 178, 12);
      } else if (preset === 'inner') {
        camTransition.goalPos.set(16, 22, 42);
      }
    };

    sceneApiRef.current = {
      focusBody: startFlyToBody,
      applyPreset,
    };

    // Honor ?body=<id> deep links from global Explore search
    const requestedBody = new URLSearchParams(window.location.search).get('body');
    if (requestedBody && SOLAR_BODY_MAP.has(requestedBody as CelestialBodyId)) {
      const validId = requestedBody as CelestialBodyId;
      setSelectedBodyId(validId);
      setActivePreset(null);
      simStateRef.current.selectedBodyId = validId;
      startFlyToBody(validId);
    }

    // Cancel scripted camera fly-to as soon as user starts manual drag/zoom
    const onControlStart = () => {
      camTransition.active = false;
    };
    controls.addEventListener('start', onControlStart);

    // Throttled Raycasting on layer 1 (hit proxies) for hover highlight & click-to-focus
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let hoveredBodyId: CelestialBodyId | null = null;
    let lastHoverCheck = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const updateRayMouse = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _rayMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      updateRayMouse(e);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(raycastProxies, false);
      const hitId = hits.length > 0 ? (hits[0].object.userData.bodyId as CelestialBodyId) : null;
      if (hitId !== hoveredBodyId) {
        hoveredBodyId = hitId;
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
        const spec = hitId ? SOLAR_BODY_MAP.get(hitId) : null;
        setHoveredBodyName(spec ? spec.name : null);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (dx * dx + dy * dy > 36) return; // Ignore orbit drags
      updateRayMouse(e);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(raycastProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.bodyId as CelestialBodyId;
        setSelectedBodyId(hitId);
        setActivePreset(null);
        startFlyToBody(hitId);
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // WebGL Context Loss Resilience
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Responsive ResizeObserver
    let viewW = initialW;
    let viewH = initialH;
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, Math.floor(entry.contentRect.width));
        const h = Math.max(1, Math.floor(entry.contentRect.height));
        if (w !== viewW || h !== viewH) {
          viewW = w;
          viewH = h;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
        }
      }
    });
    resizeObserver.observe(container);

    // Continuous Animation Loop with GPU-fence pacing on Software WebGL
    const clock = new THREE.Clock();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;

      const rawDt = clock.getDelta();
      const dt = Math.min(rawDt, 0.05);
      const elapsed = clock.getElapsedTime();
      const sim = simStateRef.current;
      const simDt = sim.isPlaying && !prefersReducedMotion ? dt * sim.timeSpeed : 0;

      // Animate Sun photosphere turbulence & subtle corona breathing
      if (solarShaderMat) {
        solarShaderMat.uniforms.uTime.value = elapsed;
      }
      if (sunCoronaSprite && !prefersReducedMotion) {
        const pulse = 1 + Math.sin(elapsed * 1.4) * 0.025;
        sunCoronaSprite.scale.setScalar(6.2 * 4.4 * pulse);
      }

      // Gently drift asteroid & Kuiper belts
      if (simDt > 0) {
        mainBeltMesh.rotation.y += simDt * 0.045;
        kuiperBeltMesh.rotation.y += simDt * 0.012;
      }

      // Advance orbital anomalies, axial rotations, cloud decks, and moons
      for (const rt of bodyRuntimes) {
        rt.bodyGroup.getWorldPosition(rt.prevWorldPos);

        if (simDt > 0) {
          if (rt.spec.orbitRadius > 0) {
            rt.angle += rt.spec.orbitSpeed * simDt;
            const a = rt.spec.orbitRadius;
            const b = a * Math.sqrt(1 - rt.spec.eccentricity * rt.spec.eccentricity);
            const cOffset = a * rt.spec.eccentricity;
            rt.bodyGroup.position.set(
              Math.cos(rt.angle) * a - cOffset,
              0,
              Math.sin(rt.angle) * b
            );
          }

          rt.surfaceMesh.rotation.y += rt.spec.rotationSpeed * simDt;
          if (rt.cloudMesh) {
            rt.cloudMesh.rotation.y += rt.spec.rotationSpeed * 1.28 * simDt;
          }

          for (const moon of rt.moons) {
            moon.angle += moon.orbitSpeed * simDt;
            moon.mesh.position.set(
              Math.cos(moon.angle) * moon.orbitRadius,
              0,
              Math.sin(moon.angle) * moon.orbitRadius
            );
            moon.mesh.rotation.y += 0.4 * simDt;
          }
        }

        // Orbit path visibility & hover/selected emphasis
        if (rt.orbitLine && rt.orbitMaterial) {
          rt.orbitLine.visible = sim.showOrbits;
          const isEmphasized =
            sim.selectedBodyId === rt.spec.id || hoveredBodyId === rt.spec.id;
          rt.orbitMaterial.opacity = THREE.MathUtils.damp(
            rt.orbitMaterial.opacity,
            isEmphasized ? 0.78 : 0.22,
            8,
            dt
          );
        }
      }

      // Keep camera locked smoothly onto moving focused planet while respecting user orbit drag
      const focusedId = sim.selectedBodyId;
      if (focusedId) {
        const rt = runtimeById.get(focusedId);
        if (rt) {
          rt.bodyGroup.updateMatrixWorld(true);
          rt.bodyGroup.getWorldPosition(_worldPos);
          _prevWorldPos.copy(rt.prevWorldPos);
          _deltaPos.subVectors(_worldPos, _prevWorldPos);

          if (camTransition.active && camTransition.targetBodyId === focusedId) {
            camTransition.goalTarget.add(_deltaPos);
            camTransition.goalPos.add(_deltaPos);
          } else {
            controls.target.add(_deltaPos);
            camera.position.add(_deltaPos);
          }
        }
      }

      // Smooth damped camera preset / focus fly-to
      if (camTransition.active) {
        _desiredTarget.copy(camTransition.goalTarget);
        _desiredCamPos.copy(camTransition.goalPos);
        const lambda = 4.6;
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _desiredTarget.x, lambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _desiredTarget.y, lambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _desiredTarget.z, lambda, dt);

        camera.position.x = THREE.MathUtils.damp(camera.position.x, _desiredCamPos.x, lambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _desiredCamPos.y, lambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _desiredCamPos.z, lambda, dt);

        if (
          camera.position.distanceTo(_desiredCamPos) < 0.08 &&
          controls.target.distanceTo(_desiredTarget) < 0.05
        ) {
          camTransition.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      // Update projected 2D DOM planet labels cleanly without React re-renders
      for (const rt of bodyRuntimes) {
        const el = labelElsRef.current[rt.spec.id];
        if (!el) continue;
        if (!sim.showLabels) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }
        rt.bodyGroup.getWorldPosition(_projVec);
        _projVec.y += rt.spec.radius * 1.25 + 0.6;
        _projVec.project(camera);

        if (_projVec.z > 1 || _projVec.z < -1) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
        } else {
          const sx = (_projVec.x * 0.5 + 0.5) * viewW;
          const sy = (-_projVec.y * 0.5 + 0.5) * viewH;
          if (sx < -40 || sx > viewW + 40 || sy < -30 || sy > viewH + 30) {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
          } else {
            el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
            el.style.opacity = sim.selectedBodyId === rt.spec.id ? '1' : '0.84';
            el.style.pointerEvents = 'auto';
          }
        }
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      tick();
    } else {
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      sceneApiRef.current = null;
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      for (const res of disposables) {
        res.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const focusedBody = selectedBodyId ? SOLAR_BODY_MAP.get(selectedBodyId) ?? null : null;

  return (
    <section
      aria-label="Interactive 3D Solar System Model"
      className="relative w-full h-[calc(100vh-4rem)] overflow-hidden bg-[#03050C] select-none"
    >
      {/* Dedicated isolated WebGL canvas container (zero sibling DOM clutter) */}
      <div ref={canvasMountRef} className="absolute inset-0 w-full h-full" />

      {/* Projected Semantic DOM Planet Labels (Zero Canvas Text Artifacts) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {SOLAR_BODIES_3D.map((body) => {
          const isSelected = selectedBodyId === body.id;
          return (
            <button
              key={body.id}
              ref={(el) => {
                labelElsRef.current[body.id] = el;
              }}
              type="button"
              onClick={() => handleSelectBody(body.id)}
              style={{ opacity: 0, willChange: 'transform, opacity' }}
              className={`absolute top-0 left-0 inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium tracking-wide transition-colors cursor-pointer ${
                isSelected
                  ? 'text-white bg-[#0B1222]/95 border border-emerald-400/70 rounded'
                  : 'text-slate-200 hover:text-white bg-[#050812]/72 border border-white/10 rounded'
              }`}
            >
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: body.accentHex }}
              />
              <span className="whitespace-nowrap">{body.name}</span>
            </button>
          );
        })}
      </div>

      {/* Fallback overlays if WebGL is unavailable or context is temporarily lost */}
      {(webglUnsupported || contextLost) && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#040710]/95 px-6 text-center">
          <div className="max-w-md rounded-xl border border-white/15 bg-[#090F1E] p-8">
            <Globe className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
            <h1 className="font-display text-xl font-semibold text-white">
              {contextLost ? 'Restoring 3D WebGL Context' : 'WebGL 3D Viewport Unavailable'}
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              {contextLost
                ? 'Your graphics context was interrupted. Reloading the 3D Solar System simulation...'
                : 'Hardware-accelerated WebGL is required for the interactive 3D Solar System. You can still inspect planetary data on the Solar System page.'}
            </p>
            <a
              href={ROUTES.category('solar-system')}
              className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-md transition-colors"
            >
              <span>Open Solar System Reference</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Minimal Top-Left Title / Focused Planet Telemetry Inspector */}
      <div className="absolute top-4 left-4 z-20 max-w-[330px] sm:max-w-[360px] pointer-events-auto">
        <div className="rounded-xl border border-white/12 bg-[#070B16]/88 p-4 shadow-2xl">
          {focusedBody ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: focusedBody.accentHex }}
                    />
                    <span>{focusedBody.classification}</span>
                  </div>
                  <h1 className="font-display text-2xl font-semibold text-white mt-0.5 leading-tight">
                    {focusedBody.name}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => handleCameraPreset('overview')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:text-white border border-white/15 hover:border-white/35 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Overview</span>
                </button>
              </div>

              <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                {focusedBody.summary}
              </p>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 mt-3.5 pt-3 border-t border-white/10 font-mono tabular-nums">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Distance
                  </div>
                  <div className="text-xs font-medium text-white mt-0.5">
                    {focusedBody.metrics.distanceAu}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Orbital Period
                  </div>
                  <div className="text-xs font-medium text-white mt-0.5">
                    {focusedBody.metrics.orbitalPeriod}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Mean Radius
                  </div>
                  <div className="text-xs font-medium text-white mt-0.5">
                    {focusedBody.metrics.meanRadius}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Temperature
                  </div>
                  <div className="text-xs font-medium text-white mt-0.5">
                    {focusedBody.metrics.surfaceTemp}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Surface Gravity
                  </div>
                  <div className="text-xs font-medium text-white mt-0.5">
                    {focusedBody.metrics.gravity}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Natural Moons
                  </div>
                  <div className="text-xs font-medium text-white mt-0.5">
                    {focusedBody.metrics.knownMoons}
                  </div>
                </div>
              </div>

              {focusedBody.topicId && (
                <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <a
                    href={ROUTES.topic(focusedBody.topicId)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>Open Research Dossier</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[11px] text-slate-500">Drag to orbit · Scroll to zoom</span>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="text-[11px] font-mono text-emerald-400/90">
                Real-Time 3D Heliocentric Orrery · 8 Planets · Major Moons
              </div>
              <h1 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1 leading-tight">
                3D Solar System Explorer
              </h1>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Drag to orbit in 3D, scroll to zoom into Saturn’s rings or Jupiter’s Galilean
                moons, and click any planet to lock camera tracking.
              </p>
              <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                <span>
                  {hoveredBodyName ? `Click to focus: ${hoveredBodyName}` : 'Keys: Space · H · R'}
                </span>
                <span className="font-mono tabular-nums text-slate-300">
                  {isPlaying ? `${timeSpeed}× Orbit` : 'Paused'}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Unified Collapsible Bottom Control Dock (Zero Mid-Screen Occlusion) */}
      <div
        className="absolute bottom-4 left-1/2 z-20 w-[min(940px,95vw)] -translate-x-1/2 flex flex-col items-center pointer-events-none"
      >
        {/* Attached Collapse / Expand Zen Mode Tab */}
        <button
          type="button"
          onClick={() => setDockCollapsed((c) => !c)}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-medium text-slate-200 hover:text-white bg-[#070B16]/90 border border-white/15 border-b-0 rounded-t-lg transition-colors cursor-pointer"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>Show Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {/* Main Dock Surface */}
        {!dockCollapsed && (
          <div className="pointer-events-auto w-full rounded-xl border border-white/15 bg-[#070B16]/92 px-3.5 py-3 shadow-2xl space-y-2.5">
            {/* Row 1: Celestial Body Quick-Focus Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => handleCameraPreset('overview')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedBodyId === null
                    ? 'bg-white text-[#0B0D17]'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>System</span>
              </button>

              <span aria-hidden="true" className="h-4 w-px bg-white/15 shrink-0 mx-0.5" />

              {SOLAR_BODIES_3D.map((body) => {
                const isActive = selectedBodyId === body.id;
                return (
                  <button
                    key={body.id}
                    type="button"
                    onClick={() => handleSelectBody(body.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-emerald-400 text-slate-950'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: isActive ? '#064E3B' : body.accentHex,
                      }}
                    />
                    <span>{body.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Row 2: Transport, Speed Multiplier, Camera Presets & Overlays */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-white/10">
              {/* Play/Pause + Speed Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <div
                  role="group"
                  aria-label="Orbital animation speed"
                  className="inline-flex items-center p-0.5 rounded-md bg-white/[0.05] border border-white/10 font-mono tabular-nums"
                >
                  {SPEED_OPTIONS.map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setTimeSpeed(spd)}
                      className={`px-2 py-1 text-[11px] rounded transition-colors cursor-pointer whitespace-nowrap ${
                        timeSpeed === spd
                          ? 'bg-white text-[#0B0D17] font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {spd}×
                    </button>
                  ))}
                </div>
              </div>

              {/* Camera Presets */}
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'top', label: 'Top Ecliptic' },
                    { id: 'inner', label: 'Inner Worlds' },
                  ] as const
                ).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleCameraPreset(preset.id)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePreset === preset.id
                        ? 'border-white/50 bg-white/12 text-white'
                        : 'border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Orbits & Labels Toggles */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowOrbits((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showOrbits
                      ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <Orbit className="w-3.5 h-3.5" />
                  <span>Orbits</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowLabels((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showLabels
                      ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  {showLabels ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>Labels</span>
                </button>

                <a
                  href={ROUTES.category('solar-system')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium border border-white/10 text-slate-300 hover:text-white hover:border-white/30 transition-colors whitespace-nowrap shrink-0"
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>Data Guide</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
