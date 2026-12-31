import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Camera,
  Maximize2,
  Minimize2,
  RotateCcw,
  Layers,
  Eye,
  Box,
  Play,
  Compass,
  Power,
} from 'lucide-react';
import {
  CAMERA_PRESETS,
  COMPONENT_FOCUS_VIEWS,
  FRONT_TO_BACK_TOUR,
} from '../utils/cameraPresets.js';
import { EXPLODED_OFFSETS, CUTAWAY_TRANSLUCENT } from '../utils/explodedOffsets.js';
import { MESH_TO_COMPONENT_ID, getComponentById } from '../data/componentsData.js';
import { getHalfCycleInfo } from '../animations/componentAnimations.js';
import { UI_TEXT, getLocalizedPart } from '../data/translations.js';

// Approximate 3D closed-circuit wire paths in Three.js space for animated current pulses
// Matches Blender create_generator.py with (x, y, z)_B -> (x, z, -y)_Three
const WIRE_PATH_POINTS = [
  new THREE.Vector3(-0.78, 1.45, 1.18), // Brush 1
  new THREE.Vector3(-1.12, 1.14, 1.32),
  new THREE.Vector3(-1.35, 0.72, 1.62),
  new THREE.Vector3(-1.42, 0.34, 2.02),
  new THREE.Vector3(-1.25, 0.24, 2.38), // Terminal A
  new THREE.Vector3(-1.55, 0.20, 2.58),
  new THREE.Vector3(-1.52, 0.21, 2.88), // Switch Left
  new THREE.Vector3(-0.92, 0.21, 2.88), // Switch Right
  new THREE.Vector3(-0.30, 0.16, 2.88), // Bulb Left
  new THREE.Vector3(0.0, 0.65, 2.88),   // Through Filament
  new THREE.Vector3(0.30, 0.16, 2.88),  // Bulb Right
  new THREE.Vector3(0.84, 0.14, 2.88),
  new THREE.Vector3(0.98, 0.78, 2.74),  // Galv Left
  new THREE.Vector3(1.50, 0.78, 2.74),  // Galv Right
  new THREE.Vector3(1.50, 0.44, 2.50),
  new THREE.Vector3(1.25, 0.24, 2.38),  // Terminal B
  new THREE.Vector3(1.38, 0.44, 2.08),
  new THREE.Vector3(1.26, 0.85, 1.80),
  new THREE.Vector3(0.78, 1.45, 1.68),  // Brush 2
];

function createGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 244, 196, 1.0)');
  grad.addColorStop(0.28, 'rgba(255, 200, 88, 0.78)');
  grad.addColorStop(0.65, 'rgba(255, 160, 42, 0.20)');
  grad.addColorStop(1, 'rgba(255, 140, 20, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function GeneratorViewport({
  selectedId,
  onSelectComponent,
  isPlaying,
  speed,
  circuitClosed,
  onToggleCircuit,
  viewMode,
  onChangeViewMode,
  cameraRequest,
  onAngleUpdate,
  angleRef,
  compact = false,
  minimalMode = false,
  onClickEmpty,
  lang = 'en',
}) {
  const t = UI_TEXT[lang] || UI_TEXT.en;
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [tourLabel, setTourLabel] = useState('');
  const [hudAngleDeg, setHudAngleDeg] = useState(0);
  const [hoveredName, setHoveredName] = useState('');

  // Keep reactive props in refs for the single rAF loop
  const propsRef = useRef({
    selectedId,
    isPlaying,
    speed,
    circuitClosed,
    viewMode,
    onSelectComponent,
    onClickEmpty,
    onAngleUpdate,
  });
  propsRef.current = {
    selectedId,
    isPlaying,
    speed,
    circuitClosed,
    viewMode,
    onSelectComponent,
    onClickEmpty,
    onAngleUpdate,
  };

  // Imperative camera transition state
  const camAnimRef = useRef({
    active: false,
    startPos: new THREE.Vector3(),
    endPos: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
    t: 0,
    duration: 0.9,
  });

  const tourRef = useRef({
    active: false,
    segment: 0,
    t: 0,
  });

  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const sceneObjectsRef = useRef({
    namedGroups: {},
    basePositions: {},
    originalMaterials: new Map(),
    meshesByCompId: {},
    allClickableMeshes: [],
    rotor: null,
    switchLever: null,
    galvNeedle: null,
    filamentMeshes: [],
    bulbLight: null,
    bulbHalo: null,
    pulseGroup: null,
    pulseMeshes: [],
    wireCurve: null,
    fieldLinesGroup: null,
    fieldMat: null,
  });

  const triggerCameraTransition = (pos, target, duration = 0.85) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    tourRef.current.active = false;
    setTourActive(false);
    setTourLabel('');
    camAnimRef.current = {
      active: true,
      startPos: cam.position.clone(),
      endPos: new THREE.Vector3(...pos),
      startTarget: ctrl.target.clone(),
      endTarget: new THREE.Vector3(...target),
      t: 0,
      duration,
    };
  };

  const handlePreset = (presetKey) => {
    const p = CAMERA_PRESETS[presetKey];
    if (p) triggerCameraTransition(p.position, p.target, 0.8);
  };

  const startFrontToBackTour = () => {
    if (tourRef.current.active) {
      tourRef.current.active = false;
      setTourActive(false);
      setTourLabel('');
      return;
    }
    camAnimRef.current.active = false;
    tourRef.current = { active: true, segment: 0, t: 0 };
    setTourActive(true);
    setTourLabel(FRONT_TO_BACK_TOUR[0].name);
  };

  const toggleFullscreen = async () => {
    const el = wrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on restricted browsers
    }
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // Respond to external camera preset/focus requests (Guided Learning, Working Stages, Explorer)
  useEffect(() => {
    if (!cameraRequest) return;
    if (cameraRequest.action === 'tour') {
      startFrontToBackTour();
    } else if (cameraRequest.preset && CAMERA_PRESETS[cameraRequest.preset]) {
      const p = CAMERA_PRESETS[cameraRequest.preset];
      triggerCameraTransition(p.position, p.target, 0.85);
    } else if (cameraRequest.componentId && COMPONENT_FOCUS_VIEWS[cameraRequest.componentId]) {
      const v = COMPONENT_FOCUS_VIEWS[cameraRequest.componentId];
      triggerCameraTransition(v.position, v.target, 0.85);
    }
  }, [cameraRequest]);

  // Main Three.js scene lifecycle (runs once)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#060f20');
    scene.fog = new THREE.Fog('#060f20', 18, 38);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.iso.position);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Realistic studio reflections via RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;
    roomEnv.dispose();
    pmrem.dispose();

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.iso.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.minDistance = 2.4;
    controls.maxDistance = 19.0;
    controls.maxPolarAngle = Math.PI * 0.92;
    controls.update();
    controlsRef.current = controls;

    // Cancel auto-tour / transition if user drags manually
    const cancelAuto = () => {
      camAnimRef.current.active = false;
      if (tourRef.current.active) {
        tourRef.current.active = false;
        setTourActive(false);
        setTourLabel('');
      }
    };
    controls.addEventListener('start', cancelAuto);

    // Lighting rig matching our Blender studio look
    const hemi = new THREE.HemisphereLight('#bfd9ff', '#0b152a', 0.55);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#fff5e6', 2.0);
    keyLight.position.set(-5.5, 8.0, 7.0);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 26;
    const d = 6.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#93c5fd', 0.85);
    fillLight.position.set(6.5, 4.5, 5.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#38bdf8', 1.35);
    rimLight.position.set(0.5, 5.5, -7.5);
    scene.add(rimLight);

    // Subtle lab bench grid floor
    const grid = new THREE.GridHelper(22, 22, '#1d3a66', '#102242');
    grid.position.y = -0.43;
    scene.add(grid);

    const floorGeo = new THREE.CircleGeometry(11.5, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#071226',
      roughness: 0.78,
      metalness: 0.18,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.44;
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle cyan lab ring accent under plinth
    const ringGeo = new THREE.RingGeometry(4.55, 4.62, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.set(0, -0.425, 0.35);
    scene.add(floorRing);

    // Bulb dynamic point light & halo sprite
    const bulbLight = new THREE.PointLight('#ffca58', 0, 7.5, 1.8);
    bulbLight.position.set(0, 0.74, 2.88);
    scene.add(bulbLight);

    const glowTex = createGlowTexture();
    const haloMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: '#ffd270',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bulbHalo = new THREE.Sprite(haloMat);
    bulbHalo.position.set(0, 0.74, 2.88);
    bulbHalo.scale.set(1.25, 1.25, 1);
    scene.add(bulbHalo);

    // Animated luminous AC current-flow pulses along the connecting wires
    const wireCurve = new THREE.CatmullRomCurve3(WIRE_PATH_POINTS, false, 'centripetal', 0.25);
    const pulseGroup = new THREE.Group();
    const pulseGeo = new THREE.SphereGeometry(0.052, 12, 12);
    const pulseMatPos = new THREE.MeshBasicMaterial({ color: '#4ade80' });
    const pulseMatNeg = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
    const pulseMeshes = [];
    const numPulses = 16;
    for (let i = 0; i < numPulses; i++) {
      const m = new THREE.Mesh(pulseGeo, pulseMatPos);
      pulseGroup.add(m);
      pulseMeshes.push({ mesh: m, offset: i / numPulses });
    }
    scene.add(pulseGroup);

    const refs = sceneObjectsRef.current;
    refs.bulbLight = bulbLight;
    refs.bulbHalo = bulbHalo;
    refs.pulseGroup = pulseGroup;
    refs.pulseMeshes = pulseMeshes;
    refs.wireCurve = wireCurve;

    // Load Blender GLB model
    const loader = new GLTFLoader();
    loader.load(
      '/models/ac_generator.glb',
      (gltf) => {
        const root = gltf.scene;
        scene.add(root);

        const namedGroups = {};
        const basePositions = {};
        const meshesByCompId = {};
        const allClickableMeshes = [];
        const filamentMeshes = [];
        const originalMaterials = new Map();

        // First collect top-level named Blender objects inside GLTF hierarchy
        root.traverse((obj) => {
          if (obj.name && Object.prototype.hasOwnProperty.call(EXPLODED_OFFSETS, obj.name)) {
            namedGroups[obj.name] = obj;
            basePositions[obj.name] = obj.position.clone();
          }
          if (obj.name === 'Rotor_Assembly') refs.rotor = obj;
          if (obj.name === 'Switch_Lever') refs.switchLever = obj;
          if (obj.name === 'Galvanometer_Needle') refs.galvNeedle = obj;
          if (obj.name === 'Magnetic_Field_Lines') refs.fieldLinesGroup = obj;

          if (obj.isMesh) {
            // Find owning Blender component name (walk up parent if glTF split multi-material mesh into primitives!)
            let owner = obj;
            let compId = null;
            while (owner && owner !== root) {
              if (MESH_TO_COMPONENT_ID[owner.name]) {
                compId = MESH_TO_COMPONENT_ID[owner.name];
                break;
              }
              owner = owner.parent;
            }
            const ownerName = owner ? owner.name : obj.name;

            // Clone material so highlight/cutaway modifications stay isolated per mesh
            if (obj.material) {
              const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
              const cloned = mats.map((m) => {
                const c = m.clone();
                if (ownerName === 'Magnetic_Field') {
                  c.transparent = true;
                  c.opacity = 0.065;
                  c.depthWrite = false;
                  c.roughness = 0.25;
                  c.emissive = new THREE.Color('#0ea5e9');
                  c.emissiveIntensity = 0.35;
                  refs.fieldMat = c;
                } else if (ownerName === 'Bulb_Glass') {
                  const phys = new THREE.MeshPhysicalMaterial({
                    color: '#f8fafc',
                    transparent: true,
                    opacity: 0.22,
                    roughness: 0.06,
                    metalness: 0.0,
                    clearcoat: 1.0,
                    clearcoatRoughness: 0.04,
                    reflectivity: 0.9,
                    depthWrite: false,
                  });
                  return phys;
                } else if (ownerName === 'Bulb_Filament') {
                  c.emissive = new THREE.Color('#ffaa22');
                  c.emissiveIntensity = 5.0;
                  filamentMeshes.push(c);
                } else if (ownerName === 'Magnetic_Field_Lines') {
                  c.emissive = new THREE.Color('#22d3ee');
                  c.emissiveIntensity = 1.45;
                }
                return c;
              });
              obj.material = Array.isArray(obj.material) ? cloned : cloned[0];
              originalMaterials.set(obj, cloned.map((c) => ({
                emissive: c.emissive ? c.emissive.clone() : new THREE.Color('#000000'),
                emissiveIntensity: c.emissiveIntensity ?? 0,
                opacity: c.opacity ?? 1,
                transparent: Boolean(c.transparent),
                depthWrite: c.depthWrite !== false,
              })));
            }

            if (ownerName !== 'Magnetic_Field' && ownerName !== 'Bulb_Glass' && ownerName !== 'Magnetic_Field_Lines') {
              obj.castShadow = true;
              obj.receiveShadow = true;
            }

            if (compId) {
              obj.userData.componentId = compId;
              obj.userData.ownerName = ownerName;
              allClickableMeshes.push(obj);
              if (!meshesByCompId[compId]) meshesByCompId[compId] = [];
              meshesByCompId[compId].push(obj);
            }
          }
        });

        refs.namedGroups = namedGroups;
        refs.basePositions = basePositions;
        refs.meshesByCompId = meshesByCompId;
        refs.allClickableMeshes = allClickableMeshes;
        refs.filamentMeshes = filamentMeshes;
        refs.originalMaterials = originalMaterials;

        setLoading(false);
      },
      (xhr) => {
        if (xhr.total > 0) {
          setLoadProgress(Math.round((xhr.loaded / xhr.total) * 100));
        }
      },
      (err) => {
        console.error('Failed to load GLB:', err);
        setErrorMsg('Could not load /models/ac_generator.glb. Check that the model file exists and refresh.');
        setLoading(false);
      }
    );

    // Pointer raycasting for clicking & hovering 3D components
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const getIntersections = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(refs.allClickableMeshes, false);
      // Prefer non-translucent solid parts over the Magnetic_Field volume box
      const solidHit = hits.find((h) => h.object.userData.ownerName !== 'Magnetic_Field');
      return solidHit || hits[0] || null;
    };

    const onPointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // User was orbiting, not clicking
      const hit = getIntersections(e);
      if (hit && hit.object.userData.componentId) {
        const cid = hit.object.userData.componentId;
        propsRef.current.onSelectComponent?.(cid);
        if (COMPONENT_FOCUS_VIEWS[cid]) {
          const v = COMPONENT_FOCUS_VIEWS[cid];
          triggerCameraTransition(v.position, v.target, 0.8);
        }
      } else {
        propsRef.current.onClickEmpty?.();
      }
    };

    const onPointerMove = (e) => {
      const hit = getIntersections(e);
      if (hit && hit.object.userData.componentId) {
        renderer.domElement.style.cursor = 'pointer';
        setHoveredName(hit.object.userData.componentId);
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoveredName('');
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Single synchronized requestAnimationFrame loop
    let rafId = 0;
    let lastTime = performance.now();
    let pulsePhase = 0;
    let hudTimer = 0;
    let currentSwitchAngle = 0;
    let currentNeedleAngle = 0;
    const tempVec = new THREE.Vector3();

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const {
        selectedId: curSelected,
        isPlaying: playing,
        speed: spd,
        circuitClosed: closed,
        viewMode: mode,
        onAngleUpdate: emitAngle,
      } = propsRef.current;

      // 1. Advance rotor angle (radians)
      if (playing) {
        const angularVel = 1.65 * spd; // rad/s (~0.26 rev/s normal, ~0.08 slow motion)
        angleRef.current = (angleRef.current + angularVel * dt) % (Math.PI * 2);
      }
      const theta = angleRef.current;
      const emf = Math.sin(theta);

      if (refs.rotor) {
        refs.rotor.rotation.z = theta;
      }

      // Throttle React state updates for HUD & waveform
      hudTimer += dt;
      if (hudTimer >= 0.04) {
        hudTimer = 0;
        setHudAngleDeg(Math.round(((theta * 180) / Math.PI) % 360));
        emitAngle?.(theta);
      }

      // 2. Smooth Knife Switch Pivot (0 rad = closed, +0.72 rad = open upward into +Y)
      const targetSw = closed ? 0.0 : 0.72;
      currentSwitchAngle += (targetSw - currentSwitchAngle) * Math.min(1, dt * 8);
      if (refs.switchLever) {
        refs.switchLever.rotation.z = currentSwitchAngle;
      }

      // 3. Center-Zero Galvanometer Needle (tracks sin(theta) when closed, 0 when open)
      const targetNeedle = closed ? emf * 0.65 : 0;
      currentNeedleAngle += (targetNeedle - currentNeedleAngle) * Math.min(1, dt * 10);
      if (refs.galvNeedle) {
        refs.galvNeedle.rotation.z = -currentNeedleAngle;
      }

      // 4. Incandescent Bulb Filament + Point Light + Halo
      const glowFactor = closed ? 0.14 + 0.86 * (emf * emf) : 0.0;
      for (const fm of refs.filamentMeshes) {
        fm.emissiveIntensity = closed ? 1.2 + glowFactor * 9.5 : 0.0;
        if (!closed) {
          fm.color.set('#3f4654');
        } else {
          fm.color.set('#ffd27d');
        }
      }
      if (refs.bulbLight) {
        refs.bulbLight.intensity = closed ? 0.35 + glowFactor * 4.2 : 0.0;
      }
      if (refs.bulbHalo) {
        refs.bulbHalo.material.opacity = closed ? 0.18 + glowFactor * 0.72 : 0.0;
        const hs = 0.95 + glowFactor * 0.55;
        refs.bulbHalo.scale.set(hs, hs, 1);
      }

      // 5. Animated Current-Flow Pulses along the connecting wires (reverse every 180°!)
      if (refs.pulseGroup && refs.wireCurve) {
        const showPulses = closed && Math.abs(emf) > 0.06 && mode !== 'exploded';
        refs.pulseGroup.visible = showPulses;
        if (showPulses) {
          pulsePhase += emf * dt * 0.42 * (playing ? spd : 0.35);
          const pMat = emf >= 0 ? pulseMatPos : pulseMatNeg;
          for (const p of refs.pulseMeshes) {
            const u = (((p.offset + pulsePhase) % 1) + 1) % 1;
            refs.wireCurve.getPointAt(u, p.mesh.position);
            p.mesh.material = pMat;
            const sc = 0.75 + 0.45 * Math.abs(emf);
            p.mesh.scale.setScalar(sc);
          }
        }
      }

      // 6. Smooth Exploded View & Cutaway View interpolation
      const explodeFactor = mode === 'exploded' ? 1.0 : 0.0;
      const cosT = Math.cos(-theta);
      const sinT = Math.sin(-theta);
      for (const [name, obj] of Object.entries(refs.namedGroups)) {
        const base = refs.basePositions[name];
        const off = EXPLODED_OFFSETS[name];
        if (base && off) {
          let ox = off[0];
          let oy = off[1];
          const oz = off[2];
          // Keep rotor-child exploded lifts aligned vertically in world space even while spinning
          if (refs.rotor && obj.parent === refs.rotor) {
            ox = off[0] * cosT - off[1] * sinT;
            oy = off[0] * sinT + off[1] * cosT;
          }
          tempVec.set(
            base.x + ox * explodeFactor,
            base.y + oy * explodeFactor,
            base.z + oz * explodeFactor
          );
          obj.position.lerp(tempVec, Math.min(1, dt * 6.5));
        }
      }

      // Update bulb light/halo to follow exploded Bulb height
      if (refs.namedGroups.Bulb && refs.bulbLight && refs.bulbHalo) {
        const bx = refs.namedGroups.Bulb.position.x;
        const by = refs.namedGroups.Bulb.position.y + 0.32;
        const bz = refs.namedGroups.Bulb.position.z;
        refs.bulbLight.position.set(bx, by, bz);
        refs.bulbHalo.position.set(bx, by, bz);
      }

      // 7. Highlight selected component & apply Cutaway translucency
      const pulse = 0.55 + 0.45 * Math.sin(now * 0.005);
      for (const [mesh, origList] of refs.originalMaterials.entries()) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        const isSelected = mesh.userData.componentId === curSelected;
        const ownerName = mesh.userData.ownerName;
        const isCutawayPart = mode === 'cutaway' && CUTAWAY_TRANSLUCENT.has(ownerName);

        mats.forEach((m, idx) => {
          const orig = origList[idx];
          if (!orig) return;

          if (isSelected && ownerName !== 'Bulb_Glass' && ownerName !== 'Bulb_Filament') {
            if (m.emissive) {
              m.emissive.set('#facc15');
              m.emissiveIntensity = 0.32 + 0.22 * pulse;
            }
          } else {
            if (m.emissive && ownerName !== 'Bulb_Filament') {
              m.emissive.copy(orig.emissive);
              m.emissiveIntensity = orig.emissiveIntensity;
            }
          }

          if (ownerName === 'Magnetic_Field') {
            m.transparent = true;
            m.depthWrite = false;
            m.opacity = isSelected ? 0.16 + 0.06 * pulse : mode === 'cutaway' ? 0.04 : 0.065;
          } else if (ownerName === 'Bulb_Glass') {
            m.transparent = true;
            m.depthWrite = false;
            m.opacity = 0.22;
          } else if (isCutawayPart) {
            m.transparent = true;
            m.depthWrite = false;
            m.opacity = ownerName === 'Armature' ? 0.26 : 0.18;
          } else {
            m.transparent = orig.transparent;
            m.depthWrite = orig.depthWrite;
            m.opacity = orig.opacity;
          }
        });
      }

      // 8. One-shot smooth camera transitions
      if (camAnimRef.current.active) {
        const ca = camAnimRef.current;
        ca.t += dt / ca.duration;
        const u = Math.min(ca.t, 1);
        const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        camera.position.lerpVectors(ca.startPos, ca.endPos, ease);
        controls.target.lerpVectors(ca.startTarget, ca.endTarget, ease);
        if (u >= 1) ca.active = false;
      }

      // 9. Cinematic Front-to-Back 3D Tour
      if (tourRef.current.active) {
        const tr = tourRef.current;
        const fromWp = FRONT_TO_BACK_TOUR[tr.segment];
        const toWp = FRONT_TO_BACK_TOUR[tr.segment + 1];
        if (!toWp) {
          tr.active = false;
          setTourActive(false);
          setTourLabel('');
        } else {
          tr.t += dt / 2.2;
          const u = Math.min(tr.t, 1);
          const ease = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          camera.position.set(
            THREE.MathUtils.lerp(fromWp.position[0], toWp.position[0], ease),
            THREE.MathUtils.lerp(fromWp.position[1], toWp.position[1], ease),
            THREE.MathUtils.lerp(fromWp.position[2], toWp.position[2], ease)
          );
          controls.target.set(
            THREE.MathUtils.lerp(fromWp.target[0], toWp.target[0], ease),
            THREE.MathUtils.lerp(fromWp.target[1], toWp.target[1], ease),
            THREE.MathUtils.lerp(fromWp.target[2], toWp.target[2], ease)
          );
          if (u >= 1) {
            tr.segment += 1;
            tr.t = 0;
            const next = FRONT_TO_BACK_TOUR[tr.segment];
            if (next) setTourLabel(next.name);
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', cancelAuto);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      envTarget.dispose();
      glowTex.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pulseGeo.dispose();
      pulseMatPos.dispose();
      pulseMatNeg.dispose();
      renderer.dispose();
    };
  }, []);

  const cycle = getHalfCycleInfo((hudAngleDeg * Math.PI) / 180);
  const dirText =
    cycle.polarity === 'positive'
      ? t.wfDirPos
      : cycle.polarity === 'negative'
        ? t.wfDirNeg
        : t.wfDirZero;
  const hoveredComp = hoveredName ? getComponentById(hoveredName) : null;
  const hoveredDisplay = hoveredComp ? getLocalizedPart(hoveredComp, lang).name : '';

  return (
    <div className={`viewport-wrapper ${compact ? 'compact' : ''} ${minimalMode ? 'minimal' : ''}`} ref={wrapperRef}>
      {!minimalMode && (
        <>
          {/* Top Overlay Toolbar: View Modes + Front-to-Back Tour + Fullscreen */}
          <div className="vp-topbar">
            <div className="vp-group">
              <button
                className={`vp-pill ${viewMode === 'normal' ? 'active' : ''}`}
                onClick={() => onChangeViewMode('normal')}
                title={t.normalView}
              >
                <Box size={14} /> {t.normalView}
              </button>
              <button
                className={`vp-pill ${viewMode === 'exploded' ? 'active' : ''}`}
                onClick={() => onChangeViewMode('exploded')}
                title={t.explodedView}
              >
                <Layers size={14} /> {t.explodedView}
              </button>
              <button
                className={`vp-pill ${viewMode === 'cutaway' ? 'active' : ''}`}
                onClick={() => onChangeViewMode('cutaway')}
                title={t.cutawayView}
              >
                <Eye size={14} /> {t.cutawayView}
              </button>
            </div>

            <div className="vp-group">
              <button
                className={`vp-pill accent-tour ${tourActive ? 'active' : ''}`}
                onClick={startFrontToBackTour}
                title={t.tourStart}
              >
                <Compass size={14} /> {tourActive ? t.tourStop : t.tourStart}
              </button>
              <button
                className={`vp-pill circuit-btn ${circuitClosed ? 'closed' : 'open'}`}
                onClick={onToggleCircuit}
                title={circuitClosed ? t.circuitClosed : t.circuitOpen}
              >
                <Power size={14} /> {circuitClosed ? t.circuitClosed : t.circuitOpen}
              </button>
              <button
                className="vp-icon-btn"
                onClick={() => handlePreset('iso')}
                title="Reset Camera"
                aria-label="Reset Camera"
              >
                <RotateCcw size={15} />
              </button>
              <button
                className="vp-icon-btn"
                onClick={toggleFullscreen}
                title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                aria-label="Toggle Fullscreen"
              >
                {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
            </div>
          </div>

          {/* Live Status Badges */}
          <div className="vp-status-row">
            <span className={`status-chip ${circuitClosed ? 'green' : 'red'}`}>
              {circuitClosed ? t.currentFlow : t.noCurrent}
            </span>
            <span className="status-chip blue">
              θ = {String(hudAngleDeg).padStart(3, '0')}° · {dirText}
            </span>
            {tourActive && tourLabel && (
              <span className="status-chip yellow">
                <Play size={11} /> {tourLabel}
              </span>
            )}
            {hoveredDisplay && !tourActive && (
              <span className="status-chip yellow">{t.clickLabel}: {hoveredDisplay}</span>
            )}
          </div>
        </>
      )}

      {/* Subtle hover pill in minimal mode */}
      {minimalMode && hoveredDisplay && (
        <div className="minimal-hover-chip">
          <span className="mh-dot" style={{ background: hoveredComp?.color || '#facc15' }} />
          {hoveredDisplay}
        </div>
      )}

      {/* 3D Canvas Host */}
      <div className="vp-canvas" ref={containerRef} />

      {/* Loading Overlay */}
      {loading && (
        <div className="vp-overlay">
          <div className="loader-spinner" />
          <div className="loader-title">{t.loadingTitle}</div>
          <div className="loader-bar">
            <div className="loader-fill" style={{ width: `${Math.max(loadProgress, 12)}%` }} />
          </div>
          <div className="loader-sub">{loadProgress}%</div>
        </div>
      )}

      {/* Error Overlay */}
      {errorMsg && (
        <div className="vp-overlay error">
          <div className="loader-title">3D Scene Error</div>
          <div className="loader-sub">{errorMsg}</div>
        </div>
      )}

      {/* Bottom Camera Preset Bar */}
      {!minimalMode && (
        <div className="vp-bottombar">
          <span className="cam-label">
            <Camera size={13} /> {t.viewsLabel}
          </span>
          <div className="cam-buttons">
            {Object.entries(CAMERA_PRESETS).map(([key, preset]) => (
              <button key={key} className="cam-btn" onClick={() => handlePreset(key)}>
                {t.presets[key] || preset.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
