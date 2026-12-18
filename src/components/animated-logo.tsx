"use client";

import React, { useEffect, useRef, useState } from "react";
import { AltStackLogo } from "./brand-icon";

// Every interval, the top layer lifts slightly, performs a smooth quarter-turn, and settles.
const CYCLE_EVERY_MS = 4000;
const TURN_DURATION_MS = 1000;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function createRoundedSquareShape(
  THREE: typeof import("three"),
  size: number,
  radius: number
) {
  const half = size / 2;
  const r = Math.min(radius, half);
  const shape = new THREE.Shape();
  shape.moveTo(-half + r, -half);
  shape.lineTo(half - r, -half);
  shape.quadraticCurveTo(half, -half, half, -half + r);
  shape.lineTo(half, half - r);
  shape.quadraticCurveTo(half, half, half - r, half);
  shape.lineTo(-half + r, half);
  shape.quadraticCurveTo(-half, half, -half, half - r);
  shape.lineTo(-half, -half + r);
  shape.quadraticCurveTo(-half, -half, -half + r, -half);
  return shape;
}

export function AnimatedAltStackLogo({
  className = "size-6",
}: {
  className?: string;
}) {
  const hostRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      // Loaded on demand so three.js stays out of the initial bundle.
      const THREE = await import("three").catch(() => null);
      if (!THREE || disposed) return;

      const canvas = document.createElement("canvas");
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
      } catch {
        return; // No WebGL: the static SVG stays visible.
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      host.appendChild(canvas);

      const scene = new THREE.Scene();
      const view = 2.15;
      const camera = new THREE.OrthographicCamera(
        -view,
        view,
        view,
        -view,
        0.1,
        50
      );
      // Lower isometric elevation so all 3 separated layers read clearly at 24px
      camera.position.set(5.2, 3.5, 5.2);
      camera.lookAt(0, 0, 0);

      // Bright balanced lighting so colors match theme tokens cleanly (never muddy)
      scene.add(new THREE.AmbientLight(0xffffff, 1.35));
      const key = new THREE.DirectionalLight(0xffffff, 0.9);
      key.position.set(2.5, 6, 4);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xffffff, 0.45);
      rim.position.set(-4, -1, -3);
      scene.add(rim);

      // Thin, crisp beveled diamond plates so clear air gaps separate all 3 layers
      const plateShape = createRoundedSquareShape(THREE, 2.0, 0.3);
      const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.035,
        bevelSegments: 2,
        curveSegments: 8,
      });
      plateGeo.rotateX(-Math.PI / 2);
      plateGeo.center();

      // Subtle wireframe edge accent echoing the crisp stacked chevron silhouette
      const edgeGeo = new THREE.EdgesGeometry(plateGeo, 32);

      const topMat = new THREE.MeshStandardMaterial({
        roughness: 0.35,
        metalness: 0.08,
      });
      const midMat = new THREE.MeshStandardMaterial({
        roughness: 0.5,
        metalness: 0.06,
      });
      const bottomMat = new THREE.MeshStandardMaterial({
        roughness: 0.58,
        metalness: 0.05,
        transparent: true,
        opacity: 0.72,
      });
      const accentEdgeMat = new THREE.LineBasicMaterial({
        transparent: true,
        opacity: 0.45,
      });
      const baseEdgeMat = new THREE.LineBasicMaterial({
        transparent: true,
        opacity: 0.32,
      });

      const makeLayer = (
        mat: InstanceType<typeof THREE.MeshStandardMaterial>,
        edgeMat: InstanceType<typeof THREE.LineBasicMaterial>,
        y: number
      ) => {
        const group = new THREE.Group();
        const mesh = new THREE.Mesh(plateGeo, mat);
        const edges = new THREE.LineSegments(edgeGeo, edgeMat);
        group.add(mesh, edges);
        group.position.set(0, y, 0);
        return group;
      };

      const BASE_Y = { bottom: -0.92, middle: 0, top: 0.92 };
      const bottomLayer = makeLayer(bottomMat, baseEdgeMat, BASE_Y.bottom);
      const middleLayer = makeLayer(midMat, baseEdgeMat, BASE_Y.middle);
      const topLayer = makeLayer(topMat, accentEdgeMat, BASE_Y.top);

      const stackGroup = new THREE.Group();
      stackGroup.add(bottomLayer, middleLayer, topLayer);
      scene.add(stackGroup);

      let needsRender = true;

      const applyTheme = () => {
        const styles = getComputedStyle(document.documentElement);
        const fg = styles.getPropertyValue("--foreground").trim() || "#181816";
        const primary =
          styles.getPropertyValue("--primary").trim() || "#f27449";
        const isDark = document.documentElement.classList.contains("dark");

        topMat.color.set(primary);
        topMat.emissive.set(primary);
        topMat.emissiveIntensity = 0.22;
        midMat.color.set(fg);
        midMat.opacity = isDark ? 0.92 : 0.88;
        bottomMat.color.set(fg);
        bottomMat.opacity = isDark ? 0.52 : 0.46;

        accentEdgeMat.color.set(isDark ? "#ffffff" : "#ffffff");
        accentEdgeMat.opacity = isDark ? 0.35 : 0.3;
        baseEdgeMat.color.set(isDark ? "#111110" : "#faf9f5");
        baseEdgeMat.opacity = isDark ? 0.35 : 0.4;
        needsRender = true;
      };
      applyTheme();

      const themeObserver = new MutationObserver(applyTheme);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "style"],
      });

      const resize = () => {
        const size = host.clientWidth || 24;
        renderer.setSize(size, size, false);
        needsRender = true;
      };
      resize();
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );
      const start = performance.now();
      let raf = 0;
      let firstFrame = true;

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);

        if (!reducedMotion.matches) {
          const elapsed = now - start;
          const turns = Math.floor(elapsed / CYCLE_EVERY_MS);
          const phase = elapsed - turns * CYCLE_EVERY_MS;
          const t = Math.min(
            1,
            Math.max(
              0,
              (phase - (CYCLE_EVERY_MS - TURN_DURATION_MS)) / TURN_DURATION_MS
            )
          );
          const eased = easeInOutCubic(t);
          const lift = Math.sin(eased * Math.PI) * 0.24;
          const breath = Math.sin(elapsed * 0.0014) * 0.05;

          topLayer.rotation.y = (turns + eased) * (Math.PI / 2);
          topLayer.position.y = BASE_Y.top + lift + breath * 1.1;
          middleLayer.position.y = BASE_Y.middle + lift * 0.25 + breath * 0.4;
          bottomLayer.position.y = BASE_Y.bottom - breath * 0.5;
          needsRender = true;
        } else if (firstFrame) {
          topLayer.rotation.y = 0;
          topLayer.position.y = BASE_Y.top;
          middleLayer.position.y = BASE_Y.middle;
          bottomLayer.position.y = BASE_Y.bottom;
        }

        if (needsRender) {
          renderer.render(scene, camera);
          needsRender = false;
          if (firstFrame) {
            firstFrame = false;
            setReady(true);
          }
        }
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        themeObserver.disconnect();
        resizeObserver.disconnect();
        plateGeo.dispose();
        edgeGeo.dispose();
        topMat.dispose();
        midMat.dispose();
        bottomMat.dispose();
        accentEdgeMat.dispose();
        baseEdgeMat.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        canvas.remove();
      };
      if (disposed) cleanup();
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <span
      ref={hostRef}
      className={`relative inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      <AltStackLogo
        className={`absolute inset-0 size-full transition-opacity duration-300 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      />
    </span>
  );
}
