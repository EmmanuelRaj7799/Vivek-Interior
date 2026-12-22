import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Info, MessageCircle, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  buildWhatsAppUrl,
  ROOM_MATERIAL_PALETTES,
  type RoomMaterialKey,
} from '../config/business';
import { createProceduralTextureSet } from '../three/proceduralTextures';
import {
  buildLuxuryRoomScene,
  ROOM_HOTSPOTS,
  type HotspotDef,
  type LuxuryRoomController,
  type RoomPresetId,
} from '../three/roomBuilder';
import {
  createSoftwareAwareRenderer,
  detectSoftwareWebGL,
  disposeObjectTree,
  isWebGLAvailable,
  scheduleAfterSoftwareDraw,
} from '../three/webglUtils';

const ROOM_OPTIONS: { id: RoomPresetId; label: string }[] = [
  { id: 'living', label: 'Living Room' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'dining', label: 'Dining Room' },
  { id: 'office', label: 'Home Office' },
  { id: 'apartment', label: 'Luxury Apartment' },
];

export function RoomExplorer3D() {
  const [selectedRoom, setSelectedRoom] = useState<RoomPresetId>('living');
  const [selectedMaterial, setSelectedMaterial] = useState<RoomMaterialKey>('walnut');
  const [activeHotspot, setActiveHotspot] = useState<HotspotDef | null>(ROOM_HOTSPOTS.living[0]);
  const [dockOpen, setDockOpen] = useState(true);
  const [touchOrbitEnabled, setTouchOrbitEnabled] = useState(true);
  const [projectedSpots, setProjectedSpots] = useState<
    Array<{ def: HotspotDef; x: number; y: number; visible: boolean }>
  >([]);
  const [webglFailed, setWebglFailed] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const roomCtrlRef = useRef<LuxuryRoomController | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const selectedRoomRef = useRef<RoomPresetId>(selectedRoom);

  selectedRoomRef.current = selectedRoom;

  const getExplorerFraming = (w: number, h: number) => {
    const aspect = Math.max(w / Math.max(h, 1), 0.5);
    const target = new THREE.Vector3(0, 1.35, -1.0);
    const fov = aspect < 0.9 ? 62 : aspect < 1.3 ? 58 : 50;
    const tanV = Math.tan(THREE.MathUtils.degToRad(fov * 0.5));
    // Ensure the full 8.4m room width and 3.85m height fit inside view with breathing room
    const distForHeight = 2.48 / tanV;
    const distForWidth = 4.75 / (tanV * aspect);
    const dist = Math.min(Math.max(distForHeight, distForWidth, 6.2), 14.5);
    const angleX = aspect < 1.1 ? -0.14 : -0.2;
    const pos = new THREE.Vector3(
      target.x + Math.sin(angleX) * dist,
      2.28 + Math.max(0, (dist - 7) * 0.14),
      target.z + Math.cos(angleX) * dist
    );
    return { fov, pos, target };
  };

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
      renderer = createSoftwareAwareRenderer(container, isSoftwareGl);
    } catch {
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1b1815);
    scene.fog = new THREE.Fog(0x1b1815, 13, 25);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const initW = Math.max(container.clientWidth, 1);
    const initH = Math.max(container.clientHeight, 1);
    const framing = getExplorerFraming(initW, initH);

    const camera = new THREE.PerspectiveCamera(framing.fov, initW / initH, 0.1, 50);
    camera.position.copy(framing.pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(framing.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.6;
    controls.maxDistance = 16;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minPolarAngle = 0.25;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    controls.update();
    controlsRef.current = controls;

    const hemi = new THREE.HemisphereLight(0xdfe8f2, 0x5c4632, 0.78);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffdfad, 2.15);
    sun.position.set(7, 5, 2.5);
    sun.castShadow = !isSoftwareGl;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.02;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xc2d4e8, 0.52);
    fill.position.set(-5, 3, 4);
    scene.add(fill);

    const textures = createProceduralTextureSet(renderer.capabilities.getMaxAnisotropy());
    const roomCtrl = buildLuxuryRoomScene(textures, 'living', 'walnut');
    roomCtrl.setStageProgress(1);
    scene.add(roomCtrl.root);
    roomCtrlRef.current = roomCtrl;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const tempVec = new THREE.Vector3();
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let frameId = 0;
    let timerId = 0;

    const updateHotspotProjections = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      const spots = ROOM_HOTSPOTS[selectedRoomRef.current] || [];
      const projected = spots.map((def) => {
        tempVec.set(def.position[0], def.position[1], def.position[2]);
        tempVec.project(camera);
        const visible =
          tempVec.z < 1 &&
          tempVec.x > -0.92 &&
          tempVec.x < 0.92 &&
          tempVec.y > -0.88 &&
          tempVec.y < 0.88;
        return {
          def,
          x: (tempVec.x * 0.5 + 0.5) * w,
          y: (-tempVec.y * 0.5 + 0.5) * h,
          visible,
        };
      });
      setProjectedSpots(projected);
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        controls.update();
        renderer.render(scene, camera);
        updateHotspotProjections();

        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (isSoftwareGl) {
          scheduleAfterSoftwareDraw(renderer, done, (id) => {
            timerId = id;
          });
        } else {
          done();
        }
      });
    };
    requestRenderRef.current = requestRender;

    controls.addEventListener('change', requestRender);

    const handleResize = () => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      const next = getExplorerFraming(w, h);
      camera.fov = next.fov;
      camera.aspect = w / h;
      camera.position.copy(next.pos);
      camera.updateProjectionMatrix();
      controls.target.copy(next.target);
      controls.update();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
      controls.removeEventListener('change', requestRender);
      controls.dispose();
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
    roomCtrlRef.current?.setRoomPreset(selectedRoom);
    setActiveHotspot(ROOM_HOTSPOTS[selectedRoom]?.[0] || null);
    requestRenderRef.current?.();
  }, [selectedRoom]);

  useEffect(() => {
    roomCtrlRef.current?.setMaterialTheme(selectedMaterial);
    requestRenderRef.current?.();
  }, [selectedMaterial]);

  // Allow smooth vertical page scrolling on mobile unless user toggles Touch Orbit
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    controls.enabled = isDesktop || touchOrbitEnabled;
  }, [touchOrbitEnabled]);

  const resetCamera = () => {
    const container = mountRef.current;
    if (!cameraRef.current || !controlsRef.current || !container) return;
    const framing = getExplorerFraming(container.clientWidth, container.clientHeight);
    cameraRef.current.fov = framing.fov;
    cameraRef.current.position.copy(framing.pos);
    cameraRef.current.updateProjectionMatrix();
    controlsRef.current.target.copy(framing.target);
    controlsRef.current.update();
    requestRenderRef.current?.();
  };

  const currentRoomLabel = ROOM_OPTIONS.find((r) => r.id === selectedRoom)?.label || selectedRoom;
  const currentMaterialLabel = ROOM_MATERIAL_PALETTES[selectedMaterial].name;

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Viveks Interior Designer, I explored your interactive 3D Room Explorer and would like to enquire about the ${currentRoomLabel} concept with a ${currentMaterialLabel} material palette.`
  );

  return (
    <section
      id="experience"
      className="relative bg-[#141414] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C6A477]">
              Interactive 3D Showroom
            </p>
            <h2
              className="mt-2 font-serif text-[#F5F1E8]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              Interactive 3D Room Explorer
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#D8CBB8] sm:text-base">
              Rotate the perspective, tap numbered hotspots to inspect finishes, and switch material palettes in real time.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={resetCamera}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#F5F1E8]/20 px-4 py-2 text-xs text-[#D8CBB8] transition-colors hover:border-[#C6A477] hover:text-[#C6A477]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset View
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C6A477] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#141414] transition-colors hover:bg-[#D9BE98] sm:px-5"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Enquire About This Design
            </a>
          </div>
        </div>

        {/* Dedicated 3D Viewport Container */}
        <div className="overflow-hidden border border-[#C6A477]/25 bg-[#1B1815]">
          <div className="relative h-[370px] w-full sm:h-[460px] md:h-[600px]">
            {webglFailed ? (
              <div className="flex h-full w-full items-center justify-center p-8 text-center text-sm text-[#D8CBB8]">
                Interactive 3D WebGL is unavailable on this browser. Please enquire on WhatsApp to discuss {currentRoomLabel} concepts with {currentMaterialLabel} finishes.
              </div>
            ) : (
              <div
                ref={mountRef}
                className={`h-full w-full md:cursor-grab md:active:cursor-grabbing ${
                  touchOrbitEnabled ? 'touch-none' : 'touch-pan-y'
                }`}
              />
            )}

            {/* Top-left subtle spec caption */}
            <div className="pointer-events-none absolute left-3 top-3 border border-[#C6A477]/30 bg-[#141414]/92 px-3 py-1.5 text-[11px] sm:left-4 sm:top-4 sm:px-3.5 sm:py-2 sm:text-xs">
              <span className="text-[#C6A477]">{currentRoomLabel}</span>
              <span className="mx-1.5 text-[#F5F1E8]/30 sm:mx-2">·</span>
              <span className="text-[#F5F1E8]">{currentMaterialLabel}</span>
            </div>

            {/* Mobile Touch Orbit Toggle (prevents trapping scroll on phones) */}
            {!webglFailed && (
              <button
                type="button"
                onClick={() => setTouchOrbitEnabled((v) => !v)}
                className={`absolute right-3 top-3 z-10 cursor-pointer border px-3 py-1.5 text-[11px] font-medium transition-colors md:hidden ${
                  touchOrbitEnabled
                    ? 'border-[#C6A477] bg-[#C6A477] text-[#141414]'
                    : 'border-[#C6A477]/45 bg-[#141414]/92 text-[#F5F1E8]'
                }`}
              >
                {touchOrbitEnabled ? 'Lock View' : 'Rotate 3D'}
              </button>
            )}

            {/* Interactive 3D Projected Hotspots */}
            {!webglFailed &&
              projectedSpots.map(({ def, x, y, visible }, idx) =>
                visible ? (
                  <button
                    key={def.id}
                    type="button"
                    onClick={() => setActiveHotspot(def)}
                    style={{
                      transform: `translate3d(${Math.round(x - 14)}px, ${Math.round(y - 14)}px, 0)`,
                    }}
                    className={`absolute left-0 top-0 z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border text-[11px] font-semibold transition-colors ${
                      activeHotspot?.id === def.id
                        ? 'border-[#F5F1E8] bg-[#C6A477] text-[#141414]'
                        : 'border-[#C6A477] bg-[#141414]/92 text-[#F5F1E8] hover:bg-[#C6A477] hover:text-[#141414]'
                    }`}
                    aria-label={`Inspect ${def.label}`}
                  >
                    {idx + 1}
                  </button>
                ) : null
              )}

            {/* Desktop-only floating hotspot detail card */}
            {activeHotspot && (
              <div className="hidden lg:absolute lg:left-4 lg:top-16 lg:z-10 lg:block lg:max-w-[270px] lg:border lg:border-[#C6A477]/30 lg:bg-[#141414]/92 lg:p-3.5">
                <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#C6A477]">
                  <Info className="h-3 w-3" />
                  {activeHotspot.category}
                </div>
                <p className="mt-1 font-serif text-lg text-[#F5F1E8]">
                  {activeHotspot.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#D8CBB8]">
                  {activeHotspot.description}
                </p>
              </div>
            )}

            {/* Desktop Collapsible Bottom Control Dock */}
            <div className="hidden md:absolute md:bottom-3 md:left-1/2 md:z-20 md:block md:w-[min(940px,95%)] md:-translate-x-1/2">
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setDockOpen((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-b-0 border-[#C6A477]/35 bg-[#141414]/94 px-3 py-1 text-[11px] tracking-wider text-[#D8CBB8] hover:text-[#C6A477]"
                >
                  {dockOpen ? (
                    <>
                      <ChevronDown className="h-3.5 w-3.5" />
                      Hide Controls
                    </>
                  ) : (
                    <>
                      <ChevronUp className="h-3.5 w-3.5" />
                      Show Controls
                    </>
                  )}
                </button>
              </div>

              {dockOpen && (
                <div className="flex flex-wrap items-center justify-between gap-3 border border-[#C6A477]/35 bg-[#141414]/95 px-4 py-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {ROOM_OPTIONS.map((room) => (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoom(room.id)}
                        className={`cursor-pointer whitespace-nowrap px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                          selectedRoom === room.id
                            ? 'bg-[#C6A477] text-[#141414]'
                            : 'bg-[#F5F1E8]/8 text-[#D8CBB8] hover:bg-[#F5F1E8]/15 hover:text-[#F5F1E8]'
                        }`}
                      >
                        {room.label}
                      </button>
                    ))}
                  </div>

                  <div className="h-6 w-px bg-[#F5F1E8]/15" />

                  <div className="flex flex-wrap items-center gap-2">
                    {(Object.keys(ROOM_MATERIAL_PALETTES) as RoomMaterialKey[]).map((key) => {
                      const mat = ROOM_MATERIAL_PALETTES[key];
                      const active = selectedMaterial === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSelectedMaterial(key)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 border px-2 py-1 text-[11px] transition-colors ${
                            active
                              ? 'border-[#C6A477] bg-[#C6A477]/15 text-[#F5F1E8]'
                              : 'border-[#F5F1E8]/15 text-[#D8CBB8] hover:border-[#C6A477]/50'
                          }`}
                          title={mat.name}
                        >
                          <span
                            className="h-3 w-3 shrink-0 rounded-full border border-white/20"
                            style={{ backgroundColor: mat.swatch }}
                          />
                          <span>{mat.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Landscape mobile / tablet selected hotspot info (keeps 3D canvas unobstructed) */}
          {activeHotspot && (
            <div className="hidden border-t border-[#C6A477]/25 bg-[#161412] px-5 py-3.5 md:flex md:items-start md:justify-between md:gap-4 lg:hidden">
              <div>
                <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#C6A477]">
                  <Info className="h-3 w-3" />
                  {activeHotspot.category}
                </div>
                <p className="mt-0.5 font-serif text-lg text-[#F5F1E8]">
                  {activeHotspot.label}
                </p>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#D8CBB8]">
                {activeHotspot.description}
              </p>
            </div>
          )}

          {/* Mobile Clean Stacked Controls & Selected Hotspot Info (Zero Overlap!) */}
          <div className="space-y-4 border-t border-[#C6A477]/25 bg-[#161412] p-4 md:hidden">
            <div>
              <p className="mb-2 text-[11px] tracking-[0.16em] text-[#C6A477]">
                Select Room
              </p>
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {ROOM_OPTIONS.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setSelectedRoom(room.id)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap px-3 py-2 text-xs font-medium transition-colors ${
                      selectedRoom === room.id
                        ? 'bg-[#C6A477] text-[#141414]'
                        : 'border border-[#F5F1E8]/15 bg-[#1D1B18] text-[#D8CBB8]'
                    }`}
                  >
                    {room.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.16em] text-[#C6A477]">
                Material Palette
              </p>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {(Object.keys(ROOM_MATERIAL_PALETTES) as RoomMaterialKey[]).map((key) => {
                  const mat = ROOM_MATERIAL_PALETTES[key];
                  const active = selectedMaterial === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedMaterial(key)}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#C6A477] bg-[#C6A477]/15 text-[#F5F1E8]'
                          : 'border-[#F5F1E8]/15 bg-[#1D1B18] text-[#D8CBB8]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-full border border-white/25"
                        style={{ backgroundColor: mat.swatch }}
                      />
                      <span className="whitespace-nowrap">{mat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeHotspot && (
              <div className="border-t border-[#F5F1E8]/12 pt-3">
                <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#C6A477]">
                  <Info className="h-3 w-3" />
                  {activeHotspot.category}
                </div>
                <p className="mt-1 font-serif text-lg text-[#F5F1E8]">
                  {activeHotspot.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#D8CBB8]">
                  {activeHotspot.description}
                </p>
              </div>
            )}
          </div>
        </div>
        <p className="mt-3 text-right text-[11px] text-[#D8CBB8]/60">
          Interactive 3D concepts are illustrative design visualisations for exploring layouts and finish combinations.
        </p>
      </div>
    </section>
  );
}
