import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { IMAGES } from '../config/business';
import { createProceduralTextureSet } from '../three/proceduralTextures';
import { buildLuxuryRoomScene } from '../three/roomBuilder';
import {
  createSoftwareAwareRenderer,
  detectSoftwareWebGL,
  disposeObjectTree,
  isWebGLAvailable,
  scheduleAfterSoftwareDraw,
} from '../three/webglUtils';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    step: '01',
    title: 'The Empty Space',
    caption: 'Every Beautiful Space Begins With a Vision.',
    detail:
      'Bare plastered walls, raw concrete slab, and natural daylight reveal the architectural proportions before a single finish is applied.',
    progress: 0.06,
  },
  {
    step: '02',
    title: 'The Architectural Blueprint',
    caption: 'Where Imagination Meets Thoughtful Planning.',
    detail:
      'Golden datum grids, room measurements, wireframe furniture footprints, and recessed ceiling layouts map out how every zone works.',
    progress: 0.25,
  },
  {
    step: '03',
    title: 'Materials and Finishes',
    caption: 'Every Detail Makes a Difference.',
    detail:
      'Fluted walnut panelling, veined white marble flooring, brass inlays, and multi-tier false ceilings transform the raw structure.',
    progress: 0.46,
  },
  {
    step: '04',
    title: 'Furniture Assembly',
    caption: 'Designed Around the Way You Live.',
    detail:
      'Modular boucle sofa, floating TV unit, sculpted marble coffee table, tall storage cabinetry, curtains, and indoor greenery settle naturally.',
    progress: 0.68,
  },
  {
    step: '05',
    title: 'Lighting and Styling',
    caption: 'Bringing Warmth, Character and Life Into Your Home.',
    detail:
      'Recessed cove LED strips, tiered brass chandelier, floor lamp illumination, framed artwork, and curated accessories awaken the room.',
    progress: 0.85,
  },
  {
    step: '06',
    title: 'The Final Reveal',
    caption: 'From Imagination to Beautiful Reality.',
    detail:
      'A serene, cohesive living space where natural daylight, warm artificial light, and tactile finishes exist in complete harmony.',
    progress: 1.0,
  },
] as const;

interface ScrollTransformationProps {
  onTransformCta: () => void;
}

export function ScrollTransformation({ onTransformCta }: ScrollTransformationProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0.06);
  const targetProgressRef = useRef(0.06);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [progressPct, setProgressPct] = useState(6);
  const [webglFailed, setWebglFailed] = useState(false);

  // Store GSAP ScrollTrigger scrub target
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          targetProgressRef.current = p;
          const idx = Math.min(5, Math.floor(p * 6));
          setActiveStageIdx(idx);
          setProgressPct(Math.round(p * 100));
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Three.js deterministic 6-stage scene
  useEffect(() => {
    const container = canvasMountRef.current;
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
    scene.background = new THREE.Color(0x161412);
    scene.fog = new THREE.Fog(0x161412, 12, 24);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const getCameraRig = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      if (aspect < 0.78) {
        return {
          fov: 64,
          start: new THREE.Vector3(-1.4, 2.2, 8.2),
          mid: new THREE.Vector3(0.8, 2.55, 7.6),
          end: new THREE.Vector3(-0.45, 1.75, 6.2),
          look: new THREE.Vector3(0.0, 1.25, -1.6),
        };
      }
      if (aspect < 1.05) {
        return {
          fov: 54,
          start: new THREE.Vector3(-1.9, 2.2, 7.0),
          mid: new THREE.Vector3(0.95, 2.55, 6.5),
          end: new THREE.Vector3(-0.55, 1.7, 5.1),
          look: new THREE.Vector3(0.0, 1.28, -1.6),
        };
      }
      return {
        fov: 44,
        start: new THREE.Vector3(-2.4, 2.15, 6.0),
        mid: new THREE.Vector3(1.1, 2.5, 5.6),
        end: new THREE.Vector3(-0.7, 1.62, 4.25),
        look: new THREE.Vector3(0.0, 1.28, -1.65),
      };
    };

    const initW = Math.max(container.clientWidth, 1);
    const initH = Math.max(container.clientHeight, 1);
    let rig = getCameraRig(initW, initH);

    const camera = new THREE.PerspectiveCamera(rig.fov, initW / initH, 0.1, 50);

    const hemi = new THREE.HemisphereLight(0xdce6f2, 0x624936, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffdfad, 1.9);
    keyLight.position.set(7.5, 5.2, 2.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fill = new THREE.DirectionalLight(0xc2d4e8, 0.5);
    fill.position.set(-5.0, 3.0, 4.5);
    scene.add(fill);

    const textures = createProceduralTextureSet(renderer.capabilities.getMaxAnisotropy());
    const room = buildLuxuryRoomScene(textures, 'living', 'walnut');
    room.setStageProgress(0.06);
    scene.add(room.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    let timerId = 0;
    let lastRendered = -1;
    let isVisible = true;
    const clock = new THREE.Clock();

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    obs.observe(container);

    const handleResize = () => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      rig = getCameraRig(w, h);
      camera.fov = rig.fov;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      lastRendered = -1;
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);

      if (isVisible) {
        const damp = 1 - Math.exp(-8.5 * dt);
        progressRef.current += (targetProgressRef.current - progressRef.current) * damp;
        const p = progressRef.current;

        if (Math.abs(p - lastRendered) > 0.0008) {
          lastRendered = p;
          room.setStageProgress(p);

          if (p < 0.5) {
            const t = p * 2;
            camera.position.lerpVectors(rig.start, rig.mid, t * t * (3 - 2 * t));
          } else {
            const t = (p - 0.5) * 2;
            camera.position.lerpVectors(rig.mid, rig.end, t * t * (3 - 2 * t));
          }
          camera.lookAt(rig.look);

          keyLight.intensity = THREE.MathUtils.lerp(1.35, 2.35, p);
          renderer.render(scene, camera);
        }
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
      window.removeEventListener('resize', handleResize);
      disposeObjectTree(scene);
      textures.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const jumpToStage = (idx: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const scrollStart = window.scrollY + rect.top;
    const scrollableDistance = section.offsetHeight - window.innerHeight;
    const stageFrac = STAGES[idx].progress;
    targetProgressRef.current = stageFrac;
    setActiveStageIdx(idx);
    setProgressPct(Math.round(stageFrac * 100));
    window.scrollTo({
      top: scrollStart + scrollableDistance * stageFrac,
      behavior: 'smooth',
    });
  };

  const activeStage = STAGES[activeStageIdx];

  return (
    <section
      id="transformation"
      ref={sectionRef}
      className="relative h-[300vh] w-full bg-[#141414] md:h-[380vh]"
      aria-label="Scroll-based 3D home transformation"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden">
        {/* 3D Viewport */}
        <div className="relative h-full w-full">
          {webglFailed ? (
            <img
              src={activeStageIdx < 2 ? IMAGES.beforeRoom : IMAGES.afterRoom}
              alt="Conceptual room transformation stage"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <div ref={canvasMountRef} className="h-full w-full touch-pan-y" />
          )}

          {/* High-Contrast Top & Bottom Scrims so labels are always razor-sharp over bright ceilings */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#141414] via-[#141414]/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#141414] via-[#141414]/88 to-transparent sm:h-64" />

          {/* Top Bar Label inside pinned viewport */}
          <div className="absolute inset-x-0 top-16 z-10 mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2 px-4 pt-3 sm:px-6 lg:top-20 lg:px-10 lg:pt-4">
            <div className="inline-flex items-center gap-2.5 border border-[#C6A477]/35 bg-[#141414]/90 px-3 py-1.5 text-[11px] tracking-[0.16em] text-[#C6A477] sm:text-xs">
              <span>Signature 3D Transformation</span>
              <span aria-hidden="true" className="text-[#F5F1E8]/35">·</span>
              <span className="tabular-nums text-[#F5F1E8]">
                Stage {activeStage.step} / 06
              </span>
            </div>
            <span className="hidden bg-[#141414]/85 px-3 py-1.5 text-[11px] tracking-wide text-[#D8CBB8] sm:inline">
              Illustrative Design Concept — Not a completed client project
            </span>
          </div>

          {/* Bottom Stage Overlay */}
          <div className="absolute inset-x-0 bottom-14 z-10 mx-auto max-w-[1380px] px-4 pb-4 sm:px-6 md:bottom-0 md:pb-8 lg:px-10 lg:pb-12">
            <div className="grid items-end gap-4 sm:gap-6 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#C6A477] sm:text-xs">
                  {activeStage.step}. {activeStage.title}
                </p>
                <h2
                  className="mt-1.5 font-serif text-2xl leading-[1.1] text-[#F5F1E8] sm:mt-2 sm:text-4xl lg:text-5xl"
                  key={activeStage.step}
                >
                  {activeStage.caption}
                </h2>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#D8CBB8] sm:mt-3 sm:text-base">
                  {activeStage.detail}
                </p>

                {activeStageIdx === 5 && (
                  <button
                    type="button"
                    onClick={onTransformCta}
                    className="mt-4 cursor-pointer bg-[#C6A477] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#141414] transition-colors hover:bg-[#D9BE98] sm:mt-6 sm:px-6 sm:py-3"
                  >
                    Let&apos;s Transform Your Space
                  </button>
                )}
              </div>

              {/* Interactive Stage Scrubber Bar */}
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center justify-between text-[11px] tabular-nums tracking-[0.16em] text-[#D8CBB8]/85">
                  <span>Transformation Progress</span>
                  <span>{progressPct}%</span>
                </div>
                <div className="h-px w-full bg-[#F5F1E8]/25">
                  <div
                    className="h-full bg-[#C6A477] transition-[width] duration-150"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {STAGES.map((stage, idx) => (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => jumpToStage(idx)}
                      className={`cursor-pointer border px-1.5 py-2 text-center text-[11px] tabular-nums tracking-wider transition-colors sm:px-2 ${
                        activeStageIdx === idx
                          ? 'border-[#C6A477] bg-[#C6A477] font-semibold text-[#141414]'
                          : 'border-[#F5F1E8]/20 bg-[#141414]/85 text-[#D8CBB8] hover:border-[#C6A477]/60 hover:text-[#F5F1E8]'
                      }`}
                      aria-label={`Jump to stage ${stage.step}: ${stage.title}`}
                    >
                      {stage.step}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-[#D8CBB8]/75 sm:hidden">
                  Illustrative Design Concept — Scroll or tap a stage above
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
