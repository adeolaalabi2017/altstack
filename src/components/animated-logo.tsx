"use client";

import React, { useEffect, useRef, useState } from "react";
import { AltStackLogo } from "./brand-icon";

// Top slab turns a quarter at the end of every interval, then rests.
const ROTATE_EVERY_MS = 3600;
const ROTATE_DURATION_MS = 900;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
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
      const view = 1.8;
      const camera = new THREE.OrthographicCamera(-view, view, view, -view, 0.1, 50);
      camera.position.set(6, 6, 6); // true isometric view
      camera.lookAt(0, 0, 0);

      // Light from above and slightly right: bright tops, mid left faces, dark right faces.
      scene.add(new THREE.AmbientLight(0xffffff, 0.45));
      const sun = new THREE.DirectionalLight(0xffffff, 0.65);
      sun.position.set(0.3, 1, 0.6);
      scene.add(sun);

      const geometry = new THREE.BoxGeometry(1.7, 0.42, 1.7);
      const baseMaterial = new THREE.MeshLambertMaterial({ flatShading: true });
      const accentMaterial = new THREE.MeshLambertMaterial({ flatShading: true });

      // Each level steps toward screen-right, matching the 2D cantilever.
      const bottom = new THREE.Mesh(geometry, baseMaterial);
      bottom.position.set(-0.3, -0.6, 0.3);
      const middle = new THREE.Mesh(geometry, baseMaterial);
      const top = new THREE.Mesh(geometry, accentMaterial);
      top.position.set(0.3, 0.6, -0.3);
      scene.add(bottom, middle, top);

      let needsRender = true;

      const applyTheme = () => {
        const styles = getComputedStyle(document.documentElement);
        baseMaterial.color.set(styles.getPropertyValue("--foreground").trim() || "#181816");
        accentMaterial.color.set(styles.getPropertyValue("--primary").trim() || "#f27449");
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

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const start = performance.now();
      let raf = 0;
      let firstFrame = true;

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);

        if (!reducedMotion.matches) {
          const elapsed = now - start;
          const turns = Math.floor(elapsed / ROTATE_EVERY_MS);
          const phase = elapsed - turns * ROTATE_EVERY_MS;
          const t = Math.min(
            1,
            Math.max(0, (phase - (ROTATE_EVERY_MS - ROTATE_DURATION_MS)) / ROTATE_DURATION_MS)
          );
          const angle = (turns + easeInOutCubic(t)) * (Math.PI / 2);
          if (angle !== top.rotation.y) {
            top.rotation.y = angle;
            needsRender = true;
          }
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
        geometry.dispose();
        baseMaterial.dispose();
        accentMaterial.dispose();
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
