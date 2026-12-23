"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Grid,
  Lightformer,
  MeshReflectorMaterial,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { getArchitecturalTexturePack } from "@/lib/proceduralTextures";
import {
  CAMERA_PRESETS,
  type CameraPresetId,
  type WalkState,
  type CameraPresetConfig,
} from "@/lib/pavilionConfig";

export { CAMERA_PRESETS, type CameraPresetId, type WalkState, type CameraPresetConfig };

const PIN_KEYS = Object.keys(CAMERA_PRESETS) as CameraPresetId[];

function getStructuralTier(meshName: string): number {
  if (meshName.startsWith("Tier3_")) return 3;
  if (meshName.startsWith("Tier2_")) return 2;
  if (meshName.startsWith("Tier1_")) return 1;
  return 0;
}

function SkyDome({ sunHour }: { sunHour: number }) {
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color("#1f2730") },
      uHorizon: { value: new THREE.Color("#6b513b") },
    }),
    []
  );

  const isTwilight = sunHour >= 18 || sunHour <= 6.5;
  const isGolden = (sunHour > 6.5 && sunHour < 8.5) || (sunHour >= 16.5 && sunHour < 18);

  useEffect(() => {
    if (!materialRef.current) return;
    if (isTwilight) {
      materialRef.current.uniforms.uTop.value.set("#0f131a");
      materialRef.current.uniforms.uHorizon.value.set("#252d36");
    } else if (isGolden) {
      materialRef.current.uniforms.uTop.value.set("#1f2730");
      materialRef.current.uniforms.uHorizon.value.set("#6b513b");
    } else {
      materialRef.current.uniforms.uTop.value.set("#263038");
      materialRef.current.uniforms.uHorizon.value.set("#4a554c");
    }
  }, [isTwilight, isGolden]);

  return (
    <mesh scale={[95, 95, 95]}>
      <sphereGeometry args={[1, 24, 16]} />
      <shaderMaterial
        ref={materialRef}
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vPos;
          void main() {
            vPos = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform vec3 uTop;
          uniform vec3 uHorizon;
          varying vec3 vPos;
          void main() {
            float h = clamp(vPos.y * 1.4 + 0.1, 0.0, 1.0);
            gl_FragColor = vec4(mix(uHorizon, uTop, pow(h, 0.72)), 1.0);
          }
        `}
      />
    </mesh>
  );
}

function ReflectivePoolWaters({ sunHour }: { sunHour: number }) {
  const isTwilight = sunHour >= 18 || sunHour <= 6.5;
  const texPack = useMemo(() => getArchitecturalTexturePack(), []);
  const waterNormal = texPack?.waterNormal ?? null;
  const normalScaleVec = useMemo(() => new THREE.Vector2(0.16, 0.16), []);

  useFrame((_, delta) => {
    if (!waterNormal) return;
    const dt = Math.min(delta, 0.05);
    waterNormal.offset.x = (waterNormal.offset.x + dt * 0.022) % 1;
    waterNormal.offset.y = (waterNormal.offset.y + dt * 0.014) % 1;
  });

  const waterColor = isTwilight ? "#102124" : "#1a3c40";

  return (
    <group>
      {/* Main Infinity Swimming Pool Real-Time Mirror Water (single unblurred pass) */}
      <mesh position={[3.3, 0.295, 4.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12.34, 4.4]} />
        <MeshReflectorMaterial
          resolution={256}
          blur={0}
          mixBlur={0}
          mixStrength={1.55}
          roughness={0.14}
          depthScale={0}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color={waterColor}
          metalness={0.42}
          mirror={0.62}
          normalMap={waterNormal}
          normalScale={normalScaleVec}
        />
      </mesh>

      {/* Arrival Water Court Gloss Surface (avoids duplicate mirror pass) */}
      <mesh position={[-6.4, 0.255, 4.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[4.4, 5.0]} />
        <meshStandardMaterial
          color={waterColor}
          roughness={0.08}
          metalness={0.8}
          normalMap={waterNormal}
          normalScale={normalScaleVec}
        />
      </mesh>
    </group>
  );
}

function DistantHorizonRidges({ isTwilight }: { isTwilight: boolean }) {
  const ridgeColor = isTwilight ? "#181d1a" : "#283029";
  const farRidgeColor = isTwilight ? "#141815" : "#222923";

  return (
    <group>
      <mesh position={[-12, 2.2, 46]} rotation={[0, 0.15, 0]}>
        <coneGeometry args={[22, 8.5, 5]} />
        <meshStandardMaterial color={ridgeColor} roughness={0.95} />
      </mesh>
      <mesh position={[14, 3.1, 48]} rotation={[0, -0.2, 0]}>
        <coneGeometry args={[26, 10.5, 6]} />
        <meshStandardMaterial color={farRidgeColor} roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.5, 42]} rotation={[0, 0.4, 0]}>
        <coneGeometry args={[18, 6.2, 5]} />
        <meshStandardMaterial color={ridgeColor} roughness={0.95} />
      </mesh>
      <mesh position={[-8, 3.2, -48]} rotation={[0, 0.3, 0]}>
        <coneGeometry args={[28, 11, 6]} />
        <meshStandardMaterial color={farRidgeColor} roughness={0.95} />
      </mesh>
    </group>
  );
}

function PavilionModel({
  sunHour,
  explodeAmount,
}: {
  sunHour: number;
  explodeAmount: number;
}) {
  const { scene } = useGLTF("/models/aurel-pavilion.glb");
  const cloned = useMemo(() => scene.clone(), [scene]);
  const meshMetaRef = useRef<Array<{ mesh: THREE.Mesh; baseY: number; tier: number }>>([]);

  const isTwilight = sunHour >= 18 || sunHour <= 6.5;

  useEffect(() => {
    const texPack = getArchitecturalTexturePack();
    const entries: Array<{ mesh: THREE.Mesh; baseY: number; tier: number }> = [];

    cloned.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        const tier = getStructuralTier(obj.name);
        entries.push({ mesh: obj, baseY: obj.position.y, tier });

        if (obj.name.includes("Water")) {
          // Replaced by real-time MeshReflectorMaterial water planes
          obj.visible = false;
        } else if (obj.name.includes("Glass")) {
          obj.castShadow = false;
          obj.receiveShadow = false;
        } else {
          obj.castShadow = true;
          obj.receiveShadow = true;
          if (obj.material instanceof THREE.MeshStandardMaterial) {
            const mat = obj.material.clone();
            if (texPack) {
              if (mat.name === "HonedTravertine" || mat.name === "WarmLimestone") {
                mat.map = texPack.travertineMap;
                mat.bumpMap = texPack.travertineBump;
                mat.bumpScale = 0.018;
              } else if (mat.name === "BurmeseTeak" || mat.name === "DarkWalnut") {
                mat.map = texPack.teakMap;
                mat.bumpMap = texPack.teakBump;
                mat.bumpScale = 0.022;
              } else if (mat.name === "HonedBasalt") {
                mat.map = texPack.basaltMap;
                mat.bumpMap = texPack.basaltBump;
                mat.bumpScale = 0.028;
              } else if (
                mat.name === "NaturalLinen" ||
                mat.name === "ChampagneAccentLinen" ||
                mat.name === "WovenJuteRug"
              ) {
                mat.bumpMap = texPack.linenBump;
                mat.bumpScale = 0.014;
              }
            }
            mat.needsUpdate = true;
            obj.material = mat;
          }
        }
      }
    });

    meshMetaRef.current = entries;
  }, [cloned]);

  useEffect(() => {
    const glowIntensity =
      sunHour >= 18 ? 0.95 : sunHour >= 16.5 ? 0.56 : sunHour <= 7 ? 0.62 : 0.18;

    cloned.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        if (obj.material.name === "WarmInteriorCove") {
          obj.material.emissiveIntensity = glowIntensity;
        } else if (obj.material.name === "PoolUnderwaterGlow") {
          obj.material.emissiveIntensity = isTwilight ? 0.95 : 0.28;
        }
      }
    });
  }, [cloned, sunHour, isTwilight]);

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    meshMetaRef.current.forEach(({ mesh, baseY, tier }) => {
      const targetY = baseY + tier * explodeAmount * 2.25;
      if (Math.abs(mesh.position.y - targetY) > 0.001) {
        mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 6.0, clampedDelta);
      }
    });
  });

  return <primitive object={cloned} />;
}

function PinProjector({
  pinRefs,
  explodeAmount,
  visible,
}: {
  pinRefs: MutableRefObject<Partial<Record<CameraPresetId, HTMLButtonElement | null>>>;
  explodeAmount: number;
  visible: boolean;
}) {
  const { camera, size } = useThree();
  const projectedVec = useMemo(() => new THREE.Vector3(), []);
  const animatedExplode = useRef(explodeAmount);
  const lastCoords = useRef<Partial<Record<CameraPresetId, { x: number; y: number; ok: boolean }>>>(
    {}
  );

  useFrame((_, delta) => {
    animatedExplode.current = THREE.MathUtils.damp(
      animatedExplode.current,
      explodeAmount,
      6.0,
      Math.min(delta, 0.05)
    );

    for (const key of PIN_KEYS) {
      const el = pinRefs.current[key];
      if (!el) continue;

      if (!visible) {
        if (lastCoords.current[key]?.ok !== false) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          lastCoords.current[key] = { x: 0, y: 0, ok: false };
        }
        continue;
      }

      const cfg = CAMERA_PRESETS[key];
      projectedVec.set(
        cfg.pinPosition[0],
        cfg.pinPosition[1] + cfg.pinTier * animatedExplode.current * 2.25,
        cfg.pinPosition[2]
      );
      projectedVec.project(camera);

      const inFront = projectedVec.z >= -1 && projectedVec.z < 1;
      const x = (projectedVec.x * 0.5 + 0.5) * size.width;
      const y = (-projectedVec.y * 0.5 + 0.5) * size.height;
      const ok = inFront && x >= 24 && x <= size.width - 24 && y >= 48 && y <= size.height - 64;

      const prev = lastCoords.current[key];
      if (ok) {
        if (!prev || !prev.ok || Math.abs(x - prev.x) > 0.35 || Math.abs(y - prev.y) > 0.35) {
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
          el.style.opacity = "1";
          el.style.pointerEvents = "auto";
          lastCoords.current[key] = { x, y, ok: true };
        }
      } else if (!prev || prev.ok) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        lastCoords.current[key] = { x: 0, y: 0, ok: false };
      }
    }
  });

  return null;
}

function CameraRig({
  preset,
  idleOrbit,
  walkStateRef,
  onUserMove,
}: {
  preset: CameraPresetId;
  idleOrbit: boolean;
  walkStateRef: MutableRefObject<WalkState>;
  onUserMove: () => void;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const desiredPos = useMemo(() => new THREE.Vector3(...CAMERA_PRESETS[preset].position), [preset]);
  const desiredTarget = useMemo(() => new THREE.Vector3(...CAMERA_PRESETS[preset].target), [preset]);
  const desiredFov = CAMERA_PRESETS[preset].fov;
  const [isTransitioning, setIsTransitioning] = useState(true);

  const forwardVec = useMemo(() => new THREE.Vector3(), []);
  const rightVec = useMemo(() => new THREE.Vector3(), []);
  const moveDelta = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    setIsTransitioning(true);
  }, [preset]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const w = walkStateRef.current;
    const isWalking = w.forward || w.backward || w.left || w.right || w.zoomIn || w.zoomOut;

    if (isWalking && controlsRef.current) {
      if (isTransitioning) {
        setIsTransitioning(false);
        onUserMove();
      }

      // Compute horizontal walk vectors from camera look direction
      camera.getWorldDirection(forwardVec);
      forwardVec.y = 0;
      if (forwardVec.lengthSq() > 0.0001) forwardVec.normalize();
      rightVec.crossVectors(forwardVec, camera.up).normalize();

      const walkSpeed = 6.5 * dt;
      moveDelta.set(0, 0, 0);
      if (w.forward) moveDelta.addScaledVector(forwardVec, walkSpeed);
      if (w.backward) moveDelta.addScaledVector(forwardVec, -walkSpeed);
      if (w.right) moveDelta.addScaledVector(rightVec, walkSpeed);
      if (w.left) moveDelta.addScaledVector(rightVec, -walkSpeed);

      if (moveDelta.lengthSq() > 0) {
        camera.position.add(moveDelta);
        controlsRef.current.target.add(moveDelta);

        // Clamp comfortably within estate & sky arena
        camera.position.x = THREE.MathUtils.clamp(camera.position.x, -26, 26);
        camera.position.z = THREE.MathUtils.clamp(camera.position.z, -26, 26);
      }

      // Smooth dolly zoom in/out along view vector
      if (w.zoomIn || w.zoomOut) {
        const dolly = (w.zoomIn ? 1 : -1) * 7.5 * dt;
        camera.getWorldDirection(forwardVec);
        const dist = camera.position.distanceTo(controlsRef.current.target);
        if ((w.zoomIn && dist > 0.65) || (w.zoomOut && dist < 42)) {
          camera.position.addScaledVector(forwardVec, dolly);
        } else if (w.zoomIn) {
          // If already close to target (interior view), push target forward too so you walk through!
          camera.position.addScaledVector(forwardVec, dolly);
          controlsRef.current.target.addScaledVector(forwardVec, dolly);
        }
      }
      camera.position.y = THREE.MathUtils.clamp(camera.position.y, 1.15, 34);
    } else if (isTransitioning) {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredPos.x, 4.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredPos.y, 4.5, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos.z, 4.5, dt);

      if (controlsRef.current) {
        controlsRef.current.target.x = THREE.MathUtils.damp(
          controlsRef.current.target.x,
          desiredTarget.x,
          4.5,
          dt
        );
        controlsRef.current.target.y = THREE.MathUtils.damp(
          controlsRef.current.target.y,
          desiredTarget.y,
          4.5,
          dt
        );
        controlsRef.current.target.z = THREE.MathUtils.damp(
          controlsRef.current.target.z,
          desiredTarget.z,
          4.5,
          dt
        );
      }

      if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - desiredFov) > 0.05) {
        camera.fov = THREE.MathUtils.damp(camera.fov, desiredFov, 4.5, dt);
        camera.updateProjectionMatrix();
      }

      if (camera.position.distanceTo(desiredPos) < 0.06) {
        camera.position.copy(desiredPos);
        if (controlsRef.current) {
          controlsRef.current.target.copy(desiredTarget);
        }
        setIsTransitioning(false);
      }
    }
  }, -1);

  const isInside =
    preset === "living_out" || preset === "suite_out" || preset === "dining";

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan
      screenSpacePanning={false}
      enableZoom={false}
      enableDamping
      dampingFactor={0.07}
      autoRotate={idleOrbit && !isInside && !isTransitioning}
      autoRotateSpeed={0.42}
      minPolarAngle={0.14}
      maxPolarAngle={isInside ? Math.PI * 0.56 : Math.PI / 2 - 0.05}
      onStart={() => {
        setIsTransitioning(false);
        onUserMove();
      }}
    />
  );
}

export default function PavilionCanvas({
  preset,
  sunHour,
  explodeAmount,
  idleOrbit,
  showPins,
  walkStateRef,
  onSelectPreset,
  onUserMove,
}: {
  preset: CameraPresetId;
  sunHour: number;
  explodeAmount: number;
  idleOrbit: boolean;
  showPins: boolean;
  walkStateRef: MutableRefObject<WalkState>;
  onSelectPreset: (preset: CameraPresetId) => void;
  onUserMove: () => void;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [isPageScrolling, setIsPageScrolling] = useState(false);
  const pinRefs = useRef<Partial<Record<CameraPresetId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  // Pause 3D render loop both when offscreen AND momentarily during active page scroll
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: "40px", threshold: 0.02 }
    );
    obs.observe(el);

    let scrollTimer = 0;
    const onWindowScroll = () => {
      setIsPageScrolling(true);
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        setIsPageScrolling(false);
      }, 110);
    };
    window.addEventListener("scroll", onWindowScroll, { passive: true });

    return () => {
      obs.disconnect();
      window.clearTimeout(scrollTimer);
      window.removeEventListener("scroll", onWindowScroll);
    };
  }, []);

  if (!webglSupported) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#151713] p-8 text-center text-sm text-[#85877E]">
        Interactive 3D viewport is unavailable on this device. Switch to Cinema Sequence mode to
        explore every architectural angle.
      </div>
    );
  }

  const normalizedDay = THREE.MathUtils.clamp((sunHour - 6) / 14, 0, 1);
  const sunAngle = normalizedDay * Math.PI;
  const sunX = Math.cos(sunAngle) * -28;
  const sunY = Math.max(4, Math.sin(sunAngle) * 26);
  const sunZ = 16;

  const isTwilight = sunHour >= 18 || sunHour <= 6.5;
  const isGolden = (sunHour > 6.5 && sunHour < 8.5) || (sunHour >= 16.5 && sunHour < 18);

  const bgColor = isTwilight ? "#141612" : isGolden ? "#1E1D18" : "#22251F";
  const sunColor = isTwilight ? "#9bb0c9" : isGolden ? "#ffbd78" : "#fff1da";
  const sunIntensity = isTwilight ? 1.15 : isGolden ? 2.75 : 3.35;

  const isInteriorView =
    preset === "living_out" || preset === "suite_out" || preset === "dining";
  const pinsVisible = showPins && !isInteriorView;
  const renderActive = isInView && !isPageScrolling;

  return (
    <div ref={wrapperRef} className="relative h-full w-full overflow-hidden">
      <Canvas
        shadows
        frameloop={renderActive ? "always" : "demand"}
        dpr={[1, 1.25]}
        camera={{ position: CAMERA_PRESETS.overall.position, fov: 36, near: 0.3, far: 160 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: isTwilight ? 1.08 : 1.18,
        }}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      >
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[bgColor, 34, 88]} />
        <SkyDome sunHour={sunHour} />

        <ambientLight
          intensity={isTwilight ? 0.38 : 0.64}
          color={isTwilight ? "#cfd5db" : "#f7ebd6"}
        />
        <hemisphereLight
          args={[isTwilight ? "#758596" : "#ffe6be", "#1c1a15", isTwilight ? 0.48 : 0.85]}
        />
        <directionalLight
          position={[sunX, sunY, sunZ]}
          intensity={sunIntensity}
          color={sunColor}
          castShadow
          shadow-mapSize={[512, 512]}
          shadow-bias={-0.0005}
          shadow-normalBias={0.04}
          shadow-camera-near={4}
          shadow-camera-far={70}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />

        <pointLight
          position={[1.5, 2.5, -2.0]}
          intensity={isTwilight ? 24 : isGolden ? 12 : 4}
          distance={18}
          color="#ffc982"
        />
        <pointLight
          position={[5.3, 2.4, -1.85]}
          intensity={isTwilight ? 16 : isGolden ? 8 : 3}
          distance={14}
          color="#ffd294"
        />
        <pointLight
          position={[-2.0, 5.4, -2.2]}
          intensity={isTwilight ? 18 : isGolden ? 9 : 3}
          distance={15}
          color="#ffd091"
        />

        <Environment resolution={64}>
          <Lightformer
            form="rect"
            intensity={isTwilight ? 1.3 : 2.1}
            color={sunColor}
            scale={[16, 6, 1]}
            position={[12, 10, 12]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.0}
            color={isTwilight ? "#7d92a1" : "#f2e5ce"}
            scale={[24, 8, 1]}
            position={[-14, 12, -10]}
            target={[0, 0, 0]}
          />
        </Environment>

        <Suspense fallback={null}>
          <PavilionModel sunHour={sunHour} explodeAmount={explodeAmount} />
          <ReflectivePoolWaters sunHour={sunHour} />
          <DistantHorizonRidges isTwilight={isTwilight} />
          <Grid
            position={[0, -0.43, 0]}
            args={[72, 72]}
            cellSize={2}
            cellThickness={0.35}
            cellColor="#85877E"
            sectionSize={8}
            sectionThickness={0.7}
            sectionColor="#B7A17A"
            fadeDistance={44}
            fadeStrength={1.6}
          />
          <ContactShadows
            frames={1}
            resolution={256}
            position={[0, -0.41, 0]}
            opacity={0.42}
            scale={42}
            blur={2.0}
            far={10}
            color="#0a0b09"
          />
        </Suspense>

        <PinProjector pinRefs={pinRefs} explodeAmount={explodeAmount} visible={pinsVisible} />
        <CameraRig
          preset={preset}
          idleOrbit={idleOrbit}
          walkStateRef={walkStateRef}
          onUserMove={onUserMove}
        />
      </Canvas>

      <div
        aria-hidden={!pinsVisible}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        {PIN_KEYS.map((key) => {
          const item = CAMERA_PRESETS[key];
          const selected = preset === key;
          return (
            <button
              key={key}
              ref={(el) => {
                pinRefs.current[key] = el;
              }}
              type="button"
              onClick={() => onSelectPreset(key)}
              style={{ opacity: 0, pointerEvents: "none" }}
              className={`absolute top-0 left-0 flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-200 ${
                selected
                  ? "border-[#B7A17A] bg-[#B7A17A] text-[#151713] shadow-lg"
                  : "border-[#F2F0E9]/35 bg-[#151713]/92 text-[#F2F0E9] hover:border-[#B7A17A]"
              }`}
            >
              <span>{item.code}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
