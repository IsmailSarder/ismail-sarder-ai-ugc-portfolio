import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

export type StudioFocusMode = 'all' | 'beauty' | 'audio' | 'cinema';

interface HeroStudio3DCanvasProps {
  focusMode?: StudioFocusMode;
  onFocusChange?: (mode: StudioFocusMode) => void;
  onContextLostFallback?: () => void;
}

const _vec3 = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createLuxuryLabelTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Obsidian satin backing
    ctx.fillStyle = '#090910';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle metallic double-hairline frame
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.72)';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 440, 440);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 50, 412, 412);

    // Brand typography
    ctx.fillStyle = '#F8FAFC';
    ctx.textAlign = 'center';
    ctx.font = '700 44px Manrope, sans-serif';
    ctx.fillText('ISMAIL SARDER', 256, 215);

    ctx.fillStyle = '#38BDF8';
    ctx.font = '600 20px monospace';
    ctx.fillText('CGI COMMERCIAL STUDIO', 256, 265);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 18px sans-serif';
    ctx.fillText('SERUM · FRAGRANCE · 3D', 256, 325);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.max(1, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

/**
 * 1. Composite 6-part Luxury Cosmetics / Fragrance Flacon
 */
function createLuxuryFlaconGroup(
  isSoftwareGl: boolean,
  labelTexture: THREE.CanvasTexture
): THREE.Group {
  const group = new THREE.Group();
  group.name = 'beauty-flacon';

  // Lathe vessel outer silhouette
  const profile = [
    new THREE.Vector2(0.0, -1.1),
    new THREE.Vector2(0.58, -1.1),
    new THREE.Vector2(0.7, -0.94),
    new THREE.Vector2(0.7, 0.42),
    new THREE.Vector2(0.52, 0.68),
    new THREE.Vector2(0.32, 0.74),
    new THREE.Vector2(0.32, 0.9),
  ];
  const outerGeo = new THREE.LatheGeometry(profile, 36);
  const outerGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x161428,
    roughness: 0.08,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    ior: 1.54,
    transmission: isSoftwareGl ? 0 : 0.72,
    thickness: 1.1,
    attenuationColor: new THREE.Color(0x6d28d9),
    attenuationDistance: 1.8,
    transparent: isSoftwareGl,
    opacity: isSoftwareGl ? 0.55 : 1.0,
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerGlassMat);
  outerMesh.renderOrder = 2;
  group.add(outerMesh);

  // Inner luminous purple/blue elixir core
  const coreGeo = new THREE.CylinderGeometry(0.46, 0.44, 1.28, 28);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x4c1d95,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.65,
    roughness: 0.25,
    metalness: 0.2,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.y = -0.24;
  group.add(coreMesh);

  // Heavy anodized dark obsidian pedestal base ring
  const baseGeo = new THREE.CylinderGeometry(0.71, 0.66, 0.16, 36);
  const metalMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    metalness: 0.92,
    roughness: 0.18,
    anisotropy: 0.75,
  });
  const baseMesh = new THREE.Mesh(baseGeo, metalMat);
  baseMesh.position.y = -1.08;
  group.add(baseMesh);

  // Brushed titanium neck collar
  const collarGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.22, 32);
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.95,
    roughness: 0.14,
  });
  const collarMesh = new THREE.Mesh(collarGeo, chromeMat);
  collarMesh.position.y = 0.85;
  group.add(collarMesh);

  // Sculpted cylindrical cap with electric blue rim inlay
  const capGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.5, 32);
  const capMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.88,
    roughness: 0.22,
  });
  const capMesh = new THREE.Mesh(capGeo, capMat);
  capMesh.position.y = 1.18;
  group.add(capMesh);

  const rimInlayGeo = new THREE.TorusGeometry(0.425, 0.02, 16, 48);
  const rimInlayMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.35,
    roughness: 0.15,
    metalness: 0.5,
  });
  const rimInlay = new THREE.Mesh(rimInlayGeo, rimInlayMat);
  rimInlay.rotation.x = Math.PI / 2;
  rimInlay.position.y = 0.96;
  group.add(rimInlay);

  // Crisp curved label plaque
  const labelGeo = new THREE.CylinderGeometry(0.715, 0.715, 0.78, 32, 1, true, -0.75, 1.5);
  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTexture,
    roughness: 0.32,
    metalness: 0.18,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.y = -0.22;
  group.add(labelMesh);

  return group;
}

/**
 * 2. Composite 7-part Wireless Studio Audio Headphones
 */
function createStudioHeadphonesGroup(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'audio-headphones';

  // Continuous swept spring-steel headband
  const archCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.78, 0.1, 0),
    new THREE.Vector3(-0.74, 0.78, 0),
    new THREE.Vector3(-0.35, 1.1, 0),
    new THREE.Vector3(0, 1.18, 0),
    new THREE.Vector3(0.35, 1.1, 0),
    new THREE.Vector3(0.74, 0.78, 0),
    new THREE.Vector3(0.78, 0.1, 0),
  ]);
  const bandGeo = new THREE.TubeGeometry(archCurve, 44, 0.075, 16, false);
  const bandMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.85,
    roughness: 0.26,
  });
  const bandMesh = new THREE.Mesh(bandGeo, bandMat);
  group.add(bandMesh);

  // Soft leather top head cushion
  const cushionCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.46, 0.98, 0),
    new THREE.Vector3(0, 1.14, 0),
    new THREE.Vector3(0.46, 0.98, 0),
  ]);
  const cushionGeo = new THREE.TubeGeometry(cushionCurve, 24, 0.1, 14, false);
  const cushionMat = new THREE.MeshStandardMaterial({
    color: 0x0b0c14,
    roughness: 0.78,
    metalness: 0.08,
  });
  const cushionMesh = new THREE.Mesh(cushionGeo, cushionMat);
  group.add(cushionMesh);

  const cupMat = new THREE.MeshStandardMaterial({
    color: 0x0f121d,
    metalness: 0.65,
    roughness: 0.25,
  });
  const padMat = new THREE.MeshStandardMaterial({
    color: 0x131622,
    roughness: 0.82,
    metalness: 0.05,
  });
  const accentRingMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.5,
    roughness: 0.15,
    metalness: 0.3,
  });

  ([-1, 1] as const).forEach((side) => {
    // Anodized Yoke Stem
    const yokeGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.28, 12);
    const yoke = new THREE.Mesh(yokeGeo, bandMat);
    yoke.position.set(side * 0.78, -0.02, 0);
    group.add(yoke);

    // Outer Sculpted Earcup
    const cupGeo = new THREE.CylinderGeometry(0.38, 0.34, 0.22, 32);
    const cup = new THREE.Mesh(cupGeo, cupMat);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(side * 0.74, -0.26, 0);
    group.add(cup);

    // Soft Inner Cushion Ring
    const padGeo = new THREE.TorusGeometry(0.31, 0.095, 16, 32);
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.rotation.y = Math.PI / 2;
    pad.position.set(side * 0.62, -0.26, 0);
    group.add(pad);

    // Electric Blue Acoustic LED Ring
    const ledGeo = new THREE.TorusGeometry(0.28, 0.016, 12, 36);
    const led = new THREE.Mesh(ledGeo, accentRingMat);
    led.rotation.y = Math.PI / 2;
    led.position.set(side * 0.855, -0.26, 0);
    group.add(led);
  });

  return group;
}

/**
 * 3. Composite 6-part Cinema Camera Lens & Gyroscopic Halo Rings
 */
function createCinemaOpticsGroup(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();
  group.name = 'cinema-optics';

  const barrelMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    metalness: 0.88,
    roughness: 0.28,
  });
  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x334155,
    metalness: 0.92,
    roughness: 0.16,
    anisotropy: 0.8,
  });

  // Main stepped anodized cinema lens chassis
  const bodyGeo = new THREE.CylinderGeometry(0.62, 0.58, 0.86, 36);
  const bodyMesh = new THREE.Mesh(bodyGeo, barrelMat);
  bodyMesh.rotation.x = Math.PI / 2;
  group.add(bodyMesh);

  // Precision knurled aperture collar
  const ringGeo = new THREE.CylinderGeometry(0.66, 0.66, 0.22, 36);
  const ringMesh = new THREE.Mesh(ringGeo, titaniumMat);
  ringMesh.rotation.x = Math.PI / 2;
  ringMesh.position.z = 0.06;
  group.add(ringMesh);

  // Rear sensor cap + mounting plate
  const rearGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.18, 28);
  const rearMesh = new THREE.Mesh(rearGeo, titaniumMat);
  rearMesh.rotation.x = Math.PI / 2;
  rearMesh.position.z = -0.46;
  group.add(rearMesh);

  // Coated optical convex front glass element
  const lensGeo = new THREE.SphereGeometry(0.51, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2.6);
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0x1d4ed8,
    metalness: 0.05,
    roughness: 0.04,
    clearcoat: 1.0,
    ior: 1.72,
    transmission: isSoftwareGl ? 0 : 0.78,
    thickness: 0.9,
    attenuationColor: new THREE.Color(0x8b5cf6),
    transparent: isSoftwareGl,
    opacity: isSoftwareGl ? 0.65 : 1.0,
  });
  const lensMesh = new THREE.Mesh(lensGeo, lensMat);
  lensMesh.rotation.x = Math.PI / 2;
  lensMesh.position.z = 0.16;
  group.add(lensMesh);

  // Glowing dual gyroscopic studio rings catching purple & electric blue rim light
  const outerHaloGeo = new THREE.TorusGeometry(0.92, 0.022, 16, 64);
  const outerHaloMat = new THREE.MeshStandardMaterial({
    color: 0x8b5cf6,
    emissive: 0x8b5cf6,
    emissiveIntensity: 1.35,
    roughness: 0.15,
    metalness: 0.6,
  });
  const outerHalo = new THREE.Mesh(outerHaloGeo, outerHaloMat);
  outerHalo.rotation.set(0.45, 0.35, 0);
  group.add(outerHalo);

  const innerHaloGeo = new THREE.TorusGeometry(0.78, 0.015, 16, 56);
  const innerHaloMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.45,
    roughness: 0.15,
    metalness: 0.6,
  });
  const innerHalo = new THREE.Mesh(innerHaloGeo, innerHaloMat);
  innerHalo.rotation.set(-0.55, 0.4, 0.25);
  group.add(innerHalo);

  return group;
}

export const HeroStudio3DCanvas: React.FC<HeroStudio3DCanvasProps> = ({
  focusMode = 'all',
  onFocusChange,
  onContextLostFallback,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const focusModeRef = useRef<StudioFocusMode>(focusMode);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    focusModeRef.current = focusMode;
  }, [focusMode]);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = mount.clientWidth || 640;
    const height = mount.clientHeight || 560;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onContextLostFallback?.();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
      onContextLostFallback?.();
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050508, 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.15, 7.2);

    // Mandatory studio environment reflection map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Balanced studio lighting: cool overhead hemisphere + purple & electric blue key/rim lights
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe0e7ff, 2.1);
    keyLight.position.set(4.5, 5.5, 5.5);
    scene.add(keyLight);

    const purpleRim = new THREE.PointLight(0x8b5cf6, 18, 16, 1.6);
    purpleRim.position.set(-3.8, 2.2, 1.8);
    scene.add(purpleRim);

    const blueFill = new THREE.PointLight(0x38bdf8, 16, 16, 1.6);
    blueFill.position.set(3.8, -1.8, 2.5);
    scene.add(blueFill);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxPurple = new THREE.RectAreaLight(0x9333ea, 4.5, 4.5, 2.2);
      softboxPurple.position.set(-3.2, 3.0, 3.2);
      softboxPurple.lookAt(0, 0, 0);
      scene.add(softboxPurple);

      const softboxBlue = new THREE.RectAreaLight(0x38bdf8, 4.0, 4.5, 2.2);
      softboxBlue.position.set(3.4, -2.2, 3.5);
      softboxBlue.lookAt(0, 0, 0);
      scene.add(softboxBlue);
    }

    // Create composite floating CGI product objects
    const studioCluster = new THREE.Group();
    scene.add(studioCluster);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const labelTexture = createLuxuryLabelTexture(maxAniso);

    const flaconGroup = createLuxuryFlaconGroup(isSoftwareGl, labelTexture);
    flaconGroup.position.set(-1.3, 0.25, 0.4);
    flaconGroup.rotation.set(0.14, 0.35, -0.08);
    studioCluster.add(flaconGroup);

    const headphonesGroup = createStudioHeadphonesGroup();
    headphonesGroup.position.set(1.45, 0.7, -0.45);
    headphonesGroup.scale.setScalar(0.84);
    headphonesGroup.rotation.set(0.2, -0.45, 0.12);
    studioCluster.add(headphonesGroup);

    const opticsGroup = createCinemaOpticsGroup(isSoftwareGl);
    opticsGroup.position.set(0.45, -1.15, 0.75);
    opticsGroup.scale.setScalar(0.82);
    opticsGroup.rotation.set(-0.22, -0.3, 0.1);
    studioCluster.add(opticsGroup);

    // Subtle atmospheric orbital halo ring framing the studio cluster
    const studioOrbitGeo = new THREE.TorusGeometry(2.65, 0.012, 16, 96);
    const studioOrbitMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: 0x4f46e5,
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.45,
      roughness: 0.2,
      metalness: 0.8,
    });
    const studioOrbitMesh = new THREE.Mesh(studioOrbitGeo, studioOrbitMat);
    studioOrbitMesh.rotation.set(1.15, 0.28, 0.2);
    studioCluster.add(studioOrbitMesh);

    // Subtle InstancedMesh floating light particles (single draw call)
    const particleCount = 48;
    const particleGeo = new THREE.OctahedronGeometry(0.032, 0);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      emissive: 0x8b5cf6,
      emissiveIntensity: 1.4,
      roughness: 0.2,
      metalness: 0.4,
    });
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particles.frustumCulled = false;
    const dummy = new THREE.Object3D();
    const particleSeeds = Array.from({ length: particleCount }, (_, i) => ({
      x: (Math.sin(i * 12.9898) * 0.5) * 7.2,
      y: (Math.cos(i * 78.233) * 0.5) * 4.8,
      z: (Math.sin(i * 39.425) * 0.5) * 3.8 - 0.5,
      speed: 0.35 + (i % 5) * 0.14,
      scale: 0.55 + (i % 4) * 0.25,
    }));
    particleSeeds.forEach((seed, idx) => {
      dummy.position.set(seed.x, seed.y, seed.z);
      dummy.scale.setScalar(seed.scale);
      dummy.updateMatrix();
      particles.setMatrixAt(idx, dummy.matrix);
    });
    particles.instanceMatrix.needsUpdate = true;
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer tracking for smooth parallax
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    mount.addEventListener('pointermove', handlePointerMove, { passive: true });
    mount.addEventListener('pointerleave', handlePointerLeave);

    // Resize observer
    const handleResize = () => {
      if (!mount) return;
      const nextW = mount.clientWidth || 640;
      const nextH = mount.clientHeight || 560;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);

    const clock = new THREE.Clock();
    let frameId = 0;
    let isDisposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const mode = focusModeRef.current;

      // Exponentially damped pointer parallax
      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 4.5, delta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 4.5, delta);

      studioCluster.rotation.y = THREE.MathUtils.damp(
        studioCluster.rotation.y,
        pointerCurrent.x * 0.24 + Math.sin(elapsed * 0.25) * 0.08,
        4,
        delta
      );
      studioCluster.rotation.x = THREE.MathUtils.damp(
        studioCluster.rotation.x,
        -pointerCurrent.y * 0.14,
        4,
        delta
      );

      // Focus camera/scale interpolation depending on selected object category
      let flaconTargetX = -1.3;
      let flaconTargetY = 0.25 + Math.sin(elapsed * 0.9) * 0.16;
      let flaconTargetScale = 1.0;

      let audioTargetX = 1.45;
      let audioTargetY = 0.7 + Math.sin(elapsed * 1.1 + 1.5) * 0.16;
      let audioTargetScale = 0.84;

      let opticsTargetX = 0.45;
      let opticsTargetY = -1.15 + Math.sin(elapsed * 0.95 + 3.0) * 0.14;
      let opticsTargetScale = 0.82;

      if (mode === 'beauty') {
        flaconTargetX = 0.0;
        flaconTargetY = 0.05 + Math.sin(elapsed * 0.9) * 0.1;
        flaconTargetScale = 1.24;
        audioTargetScale = 0.6;
        opticsTargetScale = 0.6;
      } else if (mode === 'audio') {
        audioTargetX = 0.0;
        audioTargetY = 0.1 + Math.sin(elapsed * 1.1) * 0.1;
        audioTargetScale = 1.15;
        flaconTargetScale = 0.62;
        opticsTargetScale = 0.62;
      } else if (mode === 'cinema') {
        opticsTargetX = 0.0;
        opticsTargetY = 0.05 + Math.sin(elapsed * 0.95) * 0.1;
        opticsTargetScale = 1.22;
        flaconTargetScale = 0.62;
        audioTargetScale = 0.62;
      }

      flaconGroup.position.x = THREE.MathUtils.damp(flaconGroup.position.x, flaconTargetX, 5, delta);
      flaconGroup.position.y = THREE.MathUtils.damp(flaconGroup.position.y, flaconTargetY, 5, delta);
      const fs = THREE.MathUtils.damp(flaconGroup.scale.x, flaconTargetScale, 5, delta);
      flaconGroup.scale.setScalar(fs);
      flaconGroup.rotation.y += delta * 0.28;

      headphonesGroup.position.x = THREE.MathUtils.damp(headphonesGroup.position.x, audioTargetX, 5, delta);
      headphonesGroup.position.y = THREE.MathUtils.damp(headphonesGroup.position.y, audioTargetY, 5, delta);
      const as = THREE.MathUtils.damp(headphonesGroup.scale.x, audioTargetScale, 5, delta);
      headphonesGroup.scale.setScalar(as);
      headphonesGroup.rotation.y -= delta * 0.22;

      opticsGroup.position.x = THREE.MathUtils.damp(opticsGroup.position.x, opticsTargetX, 5, delta);
      opticsGroup.position.y = THREE.MathUtils.damp(opticsGroup.position.y, opticsTargetY, 5, delta);
      const os = THREE.MathUtils.damp(opticsGroup.scale.x, opticsTargetScale, 5, delta);
      opticsGroup.scale.setScalar(os);
      opticsGroup.rotation.z += delta * 0.18;

      studioOrbitMesh.rotation.z += delta * 0.12;

      // Smoothly bob particles with zero allocations
      particles.rotation.y = elapsed * 0.04;
      _vec3.set(pointerCurrent.x * 0.35, -pointerCurrent.y * 0.2 + 0.15, 7.2);
      camera.position.lerp(_vec3, Math.min(1, delta * 3.5));
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      mount.removeEventListener('pointermove', handlePointerMove);
      mount.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      labelTexture.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, [onContextLostFallback]);

  const modes: { id: StudioFocusMode; label: string }[] = [
    { id: 'all', label: 'All CGI Objects' },
    { id: 'beauty', label: 'Serum Flacon' },
    { id: 'audio', label: 'Studio Audio' },
    { id: 'cinema', label: 'Optics Lens' },
  ];

  return (
    <div className="relative w-full h-full min-h-[460px] lg:min-h-[560px]">
      {/* Isolated empty mount ref for WebGL canvas */}
      <div
        ref={containerRef}
        aria-label="Interactive 3D CGI product studio scene featuring luxury serum flacon, wireless headphones, and optical lens"
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Unified bottom-center compact scene selector dock (no backdrop-blur over WebGL) */}
      {!contextLost && onFocusChange && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-2xl xl:rounded-full bg-[#090A12]/90 border border-white/15 shadow-2xl w-max max-w-[95%]">
          {modes.map((m) => {
            const active = focusMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onFocusChange(m.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] text-white font-semibold shadow-sm'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
