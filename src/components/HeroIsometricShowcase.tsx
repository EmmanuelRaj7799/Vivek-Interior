import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronUp,
  DoorOpen,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { IMAGES } from '../config/business';
import {
  buildIsometricInteriorModel,
  ISO_FINISH_THEMES,
  ISO_PART_INFO,
  type ClickablePartInfo,
  type IsoFinishTheme,
  type IsometricInteriorController,
} from '../three/isometricInteriorBuilder';
import { createProceduralTextureSet } from '../three/proceduralTextures';
import {
  createSoftwareAwareRenderer,
  detectSoftwareWebGL,
  disposeObjectTree,
  isWebGLAvailable,
  scheduleAfterSoftwareDraw,
} from '../three/webglUtils';

type CameraViewId = 'isometric' | 'front' | 'top' | 'side';

const CAMERA_VIEWS: Record<
  CameraViewId,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  isometric: { label: 'Isometric', pos: [6.4, 4.4, 7.2], target: [0, 1.15, 0] },
  front: { label: 'Front View', pos: [0.0, 2.2, 8.8], target: [0, 1.2, 0] },
  top: { label: 'Top Plan', pos: [0.1, 10.2, 3.2], target: [0, 0.8, 0] },
  side: { label: 'Window Side', pos: [8.8, 2.4, 2.6], target: [0, 1.15, 0] },
};

interface HeroIsometricShowcaseProps {
  onViewExperience: () => void;
}

export function HeroIsometricShowcase({
  onViewExperience,
}: HeroIsometricShowcaseProps) {
  const [selectedTheme, setSelectedTheme] = useState<IsoFinishTheme['id']>('walnut');
  const [explodePct, setExplodePct] = useState(0);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [viewsOpen, setViewsOpen] = useState(false);
  const [selectedPart, setSelectedPart] = useState<ClickablePartInfo>(ISO_PART_INFO.overview);
  const [touchOrbit, setTouchOrbit] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const ctrlRef = useRef<IsometricInteriorController | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const targetExplodeRef = useRef(0);
  const currentExplodeRef = useRef(0);
  const targetDoorsRef = useRef(0);
  const currentDoorsRef = useRef(0);
  const autoRotateRef = useRef(true);
  const camGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
  } | null>(null);

  autoRotateRef.current = autoRotate;
  targetExplodeRef.current = explodePct / 100;
  targetDoorsRef.current = doorsOpen ? 1 : 0;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!isWebGLAvailable()) {
      setWebglFailed(true);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createSoftwareAwareRenderer(container, isSoftwareGl, true);
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const getFramingDist = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      if (aspect < 0.9) return 1.25;
      if (aspect < 1.15) return 1.12;
      return 1.0;
    };

    const initW = Math.max(container.clientWidth, 1);
    const initH = Math.max(container.clientHeight, 1);
    const initScale = getFramingDist(initW, initH);

    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 60);
    camera.position.set(6.4 * initScale, 4.4 * initScale, 7.2 * initScale);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.15, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 5.2;
    controls.maxDistance = 16;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minPolarAngle = 0.15;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 0.65;
    controls.update();
    controlsRef.current = controls;

    // Cancel camera tween if user manually interacts
    const onControlStart = () => {
      camGoalRef.current = null;
    };
    controls.addEventListener('start', onControlStart);

    // Three-point luxury architectural lighting
    const hemi = new THREE.HemisphereLight(0xeef2f7, 0x4b3b2d, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe6bd, 2.25);
    keyLight.position.set(8, 10, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc5d8f0, 0.72);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const textures = createProceduralTextureSet(renderer.capabilities.getMaxAnisotropy());
    const model = buildIsometricInteriorModel(textures);
    scene.add(model.polarGrid);
    scene.add(model.root);
    ctrlRef.current = model;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for Clickable Parts
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      // Ignore drags
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(model.interactiveMeshes, false);
      if (hits.length > 0) {
        const partId = hits[0].object.userData.partId as string;
        if (partId && ISO_PART_INFO[partId]) {
          setSelectedPart(ISO_PART_INFO[partId]);
          if (partId === 'doors') {
            setDoorsOpen((prev) => !prev);
          }
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let disposed = false;
    let isVisible = true;
    let frameId = 0;
    let timerId = 0;
    const clock = new THREE.Clock();

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(container);

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (isVisible) {
        const damp = 1 - Math.exp(-7.5 * dt);
        currentExplodeRef.current += (targetExplodeRef.current - currentExplodeRef.current) * damp;
        currentDoorsRef.current += (targetDoorsRef.current - currentDoorsRef.current) * damp;
        model.setExplode(currentExplodeRef.current);
        model.setDoorsOpen(currentDoorsRef.current);
        model.setPulse(elapsed);

        controls.autoRotate = !isSoftwareGl && autoRotateRef.current && !camGoalRef.current;

        if (camGoalRef.current) {
          camera.position.lerp(camGoalRef.current.pos, damp);
          controls.target.lerp(camGoalRef.current.target, damp);
          if (camera.position.distanceTo(camGoalRef.current.pos) < 0.05) {
            camGoalRef.current = null;
          }
        }

        controls.update();
        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        scheduleAfterSoftwareDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
      obs.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      disposeObjectTree(scene);
      textures.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    ctrlRef.current?.setTheme(selectedTheme);
  }, [selectedTheme]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    controls.enabled = isDesktop || touchOrbit;
  }, [touchOrbit]);

  const jumpToView = (viewId: CameraViewId) => {
    const v = CAMERA_VIEWS[viewId];
    camGoalRef.current = {
      pos: new THREE.Vector3(...v.pos),
      target: new THREE.Vector3(...v.target),
    };
    setViewsOpen(false);
  };

  const resetAll = () => {
    setSelectedTheme('walnut');
    setExplodePct(0);
    setDoorsOpen(false);
    setSelectedPart(ISO_PART_INFO.overview);
    setAutoRotate(true);
    jumpToView('isometric');
  };

  return (
    <div className="relative flex w-full flex-col overflow-hidden border border-[#C6A477]/45 bg-[#141414]/42 shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
      {/* Subtle architectural corner brackets matching the luxury blueprint frame */}
      <span className="pointer-events-none absolute left-2.5 top-2.5 z-20 h-4 w-4 border-l border-t border-[#C6A477]/90" />
      <span className="pointer-events-none absolute right-2.5 top-2.5 z-20 h-4 w-4 border-r border-t border-[#C6A477]/90" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-4 w-4 border-b border-l border-[#C6A477]/90" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 h-4 w-4 border-b border-r border-[#C6A477]/90" />

      {/* Top Info Bar inside Frame */}
      <div className="relative z-20 flex flex-wrap items-start justify-between gap-3 px-4 pt-4 sm:px-5 sm:pt-4">
        <div className="max-w-[290px] border border-[#F5F1E8]/18 bg-[#141414]/88 px-3.5 py-2 sm:max-w-sm">
          <div className="text-[10px] font-medium tracking-[0.18em] text-[#C6A477]">
            {selectedPart.kicker}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-xs font-semibold text-[#F5F1E8] sm:text-sm">
              {selectedPart.name}
            </span>
            <button
              type="button"
              onClick={onViewExperience}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#C6A477] hover:text-[#F5F1E8]"
            >
              View
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <p className="mt-1 hidden text-[11px] leading-snug text-[#D8CBB8]/75 sm:block">
            {selectedPart.detail}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTouchOrbit((v) => !v)}
            className={`cursor-pointer border px-2.5 py-1.5 text-[11px] font-medium md:hidden ${
              touchOrbit
                ? 'border-[#C6A477] bg-[#C6A477] text-[#141414]'
                : 'border-[#F5F1E8]/20 bg-[#141414]/90 text-[#F5F1E8]'
            }`}
          >
            {touchOrbit ? 'Lock Scroll' : 'Rotate 3D'}
          </button>
          <span className="hidden border border-[#F5F1E8]/14 bg-[#141414]/88 px-3 py-1.5 text-[11px] tracking-wide text-[#D8CBB8] md:inline-block">
            360° Drag · Click Parts
          </span>
        </div>
      </div>

      {/* 3D Isometric Cutaway Viewport */}
      <div className="relative h-[265px] w-full sm:h-[325px] lg:h-[350px] xl:h-[390px]">
        {webglFailed ? (
          <img
            src={IMAGES.afterRoom}
            alt="Conceptual isometric interior design preview"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover p-4"
          />
        ) : (
          <div
            ref={mountRef}
            className={`h-full w-full md:cursor-grab md:active:cursor-grabbing ${
              touchOrbit ? 'touch-none' : 'touch-pan-y'
            }`}
            aria-label="Interactive 3D cutaway luxury interior pavilion model"
          />
        )}
      </div>

      {/* Bottom Consolidated Control Dock (Matches Reference!) */}
      <div className="relative z-20 mx-3 mb-3 flex flex-wrap items-center justify-between gap-2.5 border border-[#F5F1E8]/14 bg-[#141414]/95 px-3 py-2.5 sm:mx-4 sm:mb-4 sm:px-4">
        {/* Finish Color Swatches */}
        <div className="flex items-center gap-2" role="group" aria-label="Material finish theme">
          {ISO_FINISH_THEMES.map((t) => {
            const active = selectedTheme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTheme(t.id)}
                title={t.name}
                aria-label={`Select ${t.name} finish`}
                className={`h-5 w-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 sm:h-6 sm:w-6 ${
                  active ? 'border-[#C6A477] ring-1 ring-[#C6A477]/50' : 'border-white/25'
                }`}
                style={{ backgroundColor: t.swatch }}
              />
            );
          })}
        </div>

        {/* Exploded Layers Slider */}
        <div className="flex min-w-[125px] flex-1 items-center gap-2 px-1 sm:max-w-[180px]">
          <Layers className="h-3.5 w-3.5 shrink-0 text-[#C6A477]" aria-hidden="true" />
          <input
            type="range"
            min={0}
            max={100}
            value={explodePct}
            onChange={(e) => setExplodePct(Number(e.target.value))}
            aria-label="Exploded interior layers percentage"
            className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-[#F5F1E8]/20 accent-[#C6A477]"
          />
          <span className="w-8 text-right text-[11px] font-medium tabular-nums text-[#F5F1E8]">
            {explodePct}%
          </span>
        </div>

        {/* Right Actions: Doors | Views | Play/Pause | Reset */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDoorsOpen((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
              doorsOpen
                ? 'border-[#C6A477] bg-[#C6A477] text-[#141414]'
                : 'border-[#F5F1E8]/18 bg-[#1D1B18] text-[#F5F1E8] hover:border-[#C6A477]'
            }`}
            aria-pressed={doorsOpen}
          >
            <DoorOpen className="h-3.5 w-3.5" />
            <span>Doors</span>
          </button>

          {/* Views Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setViewsOpen((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1 border border-[#F5F1E8]/18 bg-[#1D1B18] px-2.5 py-1.5 text-[11px] font-medium text-[#F5F1E8] hover:border-[#C6A477]"
              aria-expanded={viewsOpen}
            >
              Views
              <ChevronUp className={`h-3 w-3 transition-transform ${viewsOpen ? 'rotate-180' : ''}`} />
            </button>
            {viewsOpen && (
              <div className="absolute bottom-9 right-0 z-30 w-36 border border-[#C6A477]/35 bg-[#141414] py-1 shadow-xl">
                {(Object.keys(CAMERA_VIEWS) as CameraViewId[]).map((vid) => (
                  <button
                    key={vid}
                    type="button"
                    onClick={() => jumpToView(vid)}
                    className="block w-full cursor-pointer px-3 py-1.5 text-left text-[11px] text-[#D8CBB8] hover:bg-[#C6A477]/15 hover:text-[#F5F1E8]"
                  >
                    {CAMERA_VIEWS[vid].label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[#F5F1E8]/18 bg-[#1D1B18] text-[#C6A477] hover:border-[#C6A477]"
            aria-label={autoRotate ? 'Pause rotation' : 'Resume rotation'}
            title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
          >
            {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={resetAll}
            className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[#F5F1E8]/18 bg-[#1D1B18] text-[#D8CBB8] hover:border-[#C6A477] hover:text-[#F5F1E8]"
            aria-label="Reset 3D model view"
            title="Reset view"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
