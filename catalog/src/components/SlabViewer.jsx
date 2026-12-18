/**
 * Interactive slab viewer — real geometry, not a swapped photograph.
 *
 * The panel is a Three.js BoxGeometry built at true architectural scale
 * (1220 × 2440 × thickness mm), with the selected variant's texture mapped onto
 * both faces and a solid mineral material on the cut edges.
 *
 * ── Swapping in a GLB later ────────────────────────────────────────────────
 * Replace `buildSlab()` with a GLTFLoader load and keep the same public API:
 *   - `materialOverride` is the MeshPhysicalMaterial used for the face
 *   - the edge preset targets the panel's +X cut edge
 * Everything else (camera rig, inertia, presets, dimension HUD) stays as is.
 * If the model cannot be created, <SlabFallback /> renders photographic views.
 */

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import SlabFallback from "./SlabFallback.jsx";

const MM = 0.001;
const PANEL_W = 1220 * MM;
const PANEL_H = 2440 * MM;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const PRESETS = {
  front: { az: 0, pol: Math.PI / 2, dist: 5.1, target: [0, 0, 0] },
  // Macro on the top-right cut corner: the panel's thickness reads as a band
  // against the studio background, with the face receding behind it.
  edge: {
    az: 0.88,
    pol: 0.87,
    dist: 0.34,
    target: [PANEL_W / 2 - 0.02, PANEL_H / 2 - 0.04, 0],
  },
};

function ControlIcon({ name }) {
  const common = {
    width: 12,
    height: 12,
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.3,
    "aria-hidden": true,
  };
  switch (name) {
    case "rotate":
      return (
        <svg {...common}>
          <path d="M13 8a5 5 0 1 1-1.7-3.8" strokeLinecap="square" />
          <path d="M13 2.6V5.2h-2.6" strokeLinecap="square" />
        </svg>
      );
    case "front":
      return (
        <svg {...common}>
          <rect x="4.2" y="2.4" width="7.6" height="11.2" />
        </svg>
      );
    case "edge":
      return (
        <svg {...common}>
          <path d="M9.4 2.4v11.2" />
          <rect x="4.6" y="2.4" width="7.6" height="11.2" />
        </svg>
      );
    case "zoomIn":
      return (
        <svg {...common}>
          <circle cx="7" cy="7" r="4.2" />
          <path d="M10.2 10.2 14 14M7 5.2v3.6M5.2 7h3.6" strokeLinecap="square" />
        </svg>
      );
    case "zoomOut":
      return (
        <svg {...common}>
          <circle cx="7" cy="7" r="4.2" />
          <path d="M10.2 10.2 14 14M5.2 7h3.6" strokeLinecap="square" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M2.6 8a5.4 5.4 0 1 0 1.6-3.8" strokeLinecap="square" />
          <path d="M2.6 2.4v3.2h3.2" strokeLinecap="square" />
        </svg>
      );
  }
}

export default function SlabViewer({ product, variant }) {
  const stageRef = useRef(null);
  const hudRef = useRef(null);
  const lineRef = useRef(null);
  const labelRef = useRef(null);
  const apiRef = useRef(null);
  const rigRef = useRef(null);

  const [failed, setFailed] = useState(false);
  const [spin, setSpin] = useState(false);
  const [view, setView] = useState("front");

  const thickness = product.thickness * MM;

  /* ------------------------------------------------------------- scene setup */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      if (!renderer.getContext()) throw new Error("no webgl context");
    } catch (error) {
      setFailed(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = "viewer__canvas";
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);

    // three-point studio rig: key, fill, rim
    const key = new THREE.DirectionalLight(0xfff6ec, 2.6);
    key.position.set(2.4, 3.2, 3.6);
    const fill = new THREE.DirectionalLight(0xdfe8f2, 0.9);
    fill.position.set(-3.2, 1.1, 2.2);
    const rim = new THREE.DirectionalLight(0xffffff, 1.1);
    rim.position.set(-0.8, 2.4, -3.4);
    scene.add(key, fill, rim, new THREE.AmbientLight(0xffffff, 0.32));

    const geometry = new THREE.BoxGeometry(PANEL_W, PANEL_H, Math.max(thickness, 0.0005));
    const faceMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: variant.finish === "Polished" ? 0.22 : 0.58,
      metalness: 0,
      clearcoat: variant.finish === "Polished" ? 0.55 : 0.08,
      clearcoatRoughness: 0.18,
      envMapIntensity: 0.85,
    });
    const edgeMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(product.edgeHex),
      roughness: 0.72,
      metalness: 0.02,
    });
    const slab = new THREE.Mesh(geometry, [
      edgeMaterial,
      edgeMaterial,
      edgeMaterial,
      edgeMaterial,
      faceMaterial,
      faceMaterial,
    ]);
    scene.add(slab);

    const rig = {
      az: PRESETS.front.az,
      pol: PRESETS.front.pol,
      dist: PRESETS.front.dist,
      target: new THREE.Vector3(...PRESETS.front.target),
      tween: null,
      inertia: 0,
      spin: false,
      edgeActive: false,
      dragging: false,
    };
    rigRef.current = { rig, faceMaterial, edgeMaterial, camera, renderer, stage, scene, geometry };

    /* -------------------------------------------------------------- controls */
    const setPreset = (name) => {
      const preset = PRESETS[name];
      rig.edgeActive = name === "edge";
      let az = preset.az;
      while (az - rig.az > Math.PI) az -= Math.PI * 2;
      while (rig.az - az > Math.PI) az += Math.PI * 2;
      rig.tween = {
        az,
        pol: preset.pol,
        dist: preset.dist,
        target: new THREE.Vector3(...preset.target),
      };
      rig.inertia = 0;
      setView(name);
    };

    const zoomBy = (factor) => {
      const base = rig.tween ? rig.tween.dist : rig.dist;
      const next = clamp(base * factor, 0.12, 8);
      if (rig.tween) {
        rig.tween.dist = next;
      } else {
        rig.tween = {
          az: rig.az,
          pol: rig.pol,
          dist: next,
          target: rig.target.clone(),
        };
      }
      if (next > 0.6) {
        rig.edgeActive = false;
        setView("free");
      }
    };

    const reset = () => {
      rig.spin = false;
      setSpin(false);
      setPreset("front");
    };

    apiRef.current = {
      front: () => setPreset("front"),
      edge: () => setPreset("edge"),
      zoomIn: () => zoomBy(0.78),
      zoomOut: () => zoomBy(1.28),
      reset,
      toggleSpin: () => {
        rig.spin = !rig.spin;
        setSpin(rig.spin);
        if (rig.spin) {
          rig.tween = null;
          rig.edgeActive = false;
          setView("free");
        }
      },
    };

    /* --------------------------------------------------------- pointer input */
    const pointers = new Map();
    let pinchStart = 0;
    let pinchDist = 0;

    const onPointerDown = (event) => {
      stage.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
        pinchDist = rig.dist;
      }
      rig.dragging = true;
      rig.tween = null;
      rig.inertia = 0;
      if (rig.edgeActive) {
        rig.edgeActive = false;
        setView("free");
      }
    };

    const onPointerMove = (event) => {
      const previous = pointers.get(event.pointerId);
      if (!previous) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (pointers.size >= 2) {
        const [a, b] = [...pointers.values()];
        const spread = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchStart > 0) {
          rig.dist = clamp(pinchDist * (pinchStart / Math.max(spread, 1)), 0.12, 8);
        }
        return;
      }

      if (!rig.dragging) return;
      const dx = event.clientX - previous.x;
      const dy = event.clientY - previous.y;
      rig.az -= dx * 0.007;
      rig.pol = clamp(rig.pol - dy * 0.006, 0.32, Math.PI - 0.32);
      rig.inertia = -dx * 0.0016;
    };

    const endPointer = (event) => {
      pointers.delete(event.pointerId);
      if (pointers.size === 0) {
        rig.dragging = false;
        pinchStart = 0;
      }
    };

    const onWheel = (event) => {
      event.preventDefault();
      rig.dist = clamp(rig.dist * Math.exp(event.deltaY * 0.0012), 0.12, 8);
      rig.tween = null;
      if (rig.dist > 0.6 && rig.edgeActive) {
        rig.edgeActive = false;
        setView("free");
      }
    };

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);
    stage.addEventListener("wheel", onWheel, { passive: false });

    /* --------------------------------------------------------------- resizing */
    const resize = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    /* ------------------------------------------------------------ render loop */
    const hud = { visible: false };
    const hudY = PANEL_H / 2 - 0.04;
    const p1 = new THREE.Vector3(PANEL_W / 2, hudY, -thickness / 2);
    const p2 = new THREE.Vector3(PANEL_W / 2, hudY, thickness / 2);
    const projected = new THREE.Vector3();

    const updateHud = () => {
      const node = hudRef.current;
      if (!node) return;
      if (hud.visible !== rig.edgeActive) {
        hud.visible = rig.edgeActive;
        node.dataset.visible = String(rig.edgeActive);
      }
      if (!rig.edgeActive || !lineRef.current || !labelRef.current) return;

      const width = stage.clientWidth;
      const height = stage.clientHeight;

      projected.copy(p1).project(camera);
      const x1 = (projected.x * 0.5 + 0.5) * width;
      const y1 = (-projected.y * 0.5 + 0.5) * height;
      projected.copy(p2).project(camera);
      const x2 = (projected.x * 0.5 + 0.5) * width;
      const y2 = (-projected.y * 0.5 + 0.5) * height;

      const dx = x2 - x1;
      const dy = y2 - y1;
      const length = Math.max(Math.hypot(dx, dy), 2);
      const line = lineRef.current;
      line.style.width = `${length}px`;
      line.style.transform = `translate(${x1}px, ${y1}px) rotate(${Math.atan2(dy, dx)}rad)`;
      const label = labelRef.current;
      const halfLabel = label.offsetWidth / 2 + 8;
      label.style.left = `${Math.min(Math.max((x1 + x2) / 2 + 34, halfLabel), width - halfLabel)}px`;
      label.style.top = `${Math.min(Math.max((y1 + y2) / 2 - 26, 28), height - 28)}px`;
    };

    let frame = 0;
    const render = () => {
      frame = requestAnimationFrame(render);

      if (rig.spin && !rig.dragging) rig.az += 0.006;

      if (rig.tween) {
        const t = rig.tween;
        rig.az += (t.az - rig.az) * 0.09;
        rig.pol += (t.pol - rig.pol) * 0.09;
        rig.dist += (t.dist - rig.dist) * 0.09;
        rig.target.lerp(t.target, 0.09);
        if (
          Math.abs(t.az - rig.az) < 0.0015 &&
          Math.abs(t.pol - rig.pol) < 0.0015 &&
          Math.abs(t.dist - rig.dist) < 0.0025
        ) {
          rig.az = t.az;
          rig.pol = t.pol;
          rig.dist = t.dist;
          rig.target.copy(t.target);
          rig.tween = null;
        }
      } else if (!rig.dragging && Math.abs(rig.inertia) > 0.0004) {
        rig.az += rig.inertia;
        rig.inertia *= 0.94;
      }

      const sinPol = Math.sin(rig.pol);
      camera.position.set(
        rig.target.x + rig.dist * sinPol * Math.sin(rig.az),
        rig.target.y + rig.dist * Math.cos(rig.pol),
        rig.target.z + rig.dist * sinPol * Math.cos(rig.az),
      );
      camera.lookAt(rig.target);

      updateHud();
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", endPointer);
      stage.removeEventListener("pointercancel", endPointer);
      stage.removeEventListener("wheel", onWheel);
      geometry.dispose();
      faceMaterial.dispose();
      edgeMaterial.dispose();
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === stage) {
        stage.removeChild(renderer.domElement);
      }
      rigRef.current = null;
      apiRef.current = null;
    };
    // The panel is rebuilt only when the material (product) changes; variant
    // switches swap the face texture in the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug, thickness, product.edgeHex]);

  /* --------------------------------------------------------- texture swapping */
  useEffect(() => {
    const rig = rigRef.current;
    if (!rig) return undefined;

    let cancelled = false;
    const loader = new THREE.TextureLoader();
    const material = rig.faceMaterial;

    material.roughness = variant.finish === "Polished" ? 0.22 : 0.58;
    material.clearcoat = variant.finish === "Polished" ? 0.55 : 0.08;
    material.needsUpdate = true;

    loader.load(variant.texture, (texture) => {
      if (cancelled) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(8, rig.renderer.capabilities.getMaxAnisotropy());
      const previous = material.map;
      material.map = texture;
      material.needsUpdate = true;
      if (previous) previous.dispose();
    });

    return () => {
      cancelled = true;
    };
  }, [variant.texture, variant.finish]);

  if (failed) {
    return <SlabFallback product={product} variant={variant} />;
  }

  return (
    <div className="viewer">
      <div
        className="viewer__stage"
        ref={stageRef}
        role="img"
        aria-label={`Interactive 3D panel of ${product.name} in ${variant.name}, ${product.thickness} mm thick. Drag to rotate, scroll to zoom.`}
      >
        <div className="viewer__hud" ref={hudRef} data-visible="false" aria-hidden="true">
          <span className="viewer__hud-line" ref={lineRef} />
          <span className="viewer__hud-label" ref={labelRef}>
            {product.thickness} mm
          </span>
        </div>

        <div className="viewer__topbar">
          <span className="viewer__badge">
            {view === "edge" ? "Edge profile" : view === "front" ? "Front view" : "Free view"}
          </span>
          <span className="viewer__hint">Drag to rotate · scroll or pinch to zoom</span>
        </div>
      </div>

      <div className="viewer__controls">
        <button
          type="button"
          className="viewer__btn viewer__btn--accent"
          aria-pressed={spin}
          onClick={() => apiRef.current?.toggleSpin()}
        >
          <ControlIcon name="rotate" />
          <span>Rotate</span>
        </button>
        <button
          type="button"
          className="viewer__btn"
          aria-pressed={view === "front"}
          onClick={() => apiRef.current?.front()}
        >
          <ControlIcon name="front" />
          <span>Front</span>
        </button>
        <button
          type="button"
          className="viewer__btn"
          aria-pressed={view === "edge"}
          onClick={() => apiRef.current?.edge()}
        >
          <ControlIcon name="edge" />
          <span>Edge</span>
        </button>
        <button
          type="button"
          className="viewer__btn"
          onClick={() => apiRef.current?.zoomIn()}
        >
          <ControlIcon name="zoomIn" />
          <span>Zoom +</span>
        </button>
        <button
          type="button"
          className="viewer__btn"
          onClick={() => apiRef.current?.zoomOut()}
        >
          <ControlIcon name="zoomOut" />
          <span>Zoom −</span>
        </button>
        <button type="button" className="viewer__btn" onClick={() => apiRef.current?.reset()}>
          <ControlIcon name="reset" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
