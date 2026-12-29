"use client";

import { useEffect, useRef } from "react";

const COLS = 54;
const ROWS = 30;
const GAP = 1.06;

/** Hero scene: a field of blocks that rises around a glowing orb. The orb follows the mouse, or drifts on its own. */
export function Terrain() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let dispose = () => {};
    let gone = false;

    // three.js loads after the text is on screen, so it never delays the page.
    Promise.all([import("three"), import("three/examples/jsm/geometries/RoundedBoxGeometry.js")])
      .then(([THREE, { RoundedBoxGeometry }]) => {
        if (gone) return;
        const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
        renderer.setClearColor(0x0a0c14);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
        el.append(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x0a0c14, 15, 33);
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);

        const geometry = new RoundedBoxGeometry(1, 5, 1, 2, 0.1);
        const material = new THREE.MeshStandardMaterial({ color: 0x39415a, roughness: 0.42, metalness: 0.25 });
        const blocks = new THREE.InstancedMesh(geometry, material, COLS * ROWS);
        blocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        blocks.frustumCulled = false;
        scene.add(blocks);

        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 32), new THREE.MeshBasicMaterial({ color: 0xfff1e0, fog: false, toneMapped: false }));
        const lamp = new THREE.PointLight(0xff8636, 260, 17, 1.7);
        orb.add(lamp);

        const glowCanvas = document.createElement("canvas");
        glowCanvas.width = glowCanvas.height = 256;
        const g = glowCanvas.getContext("2d")!;
        const fade = g.createRadialGradient(128, 128, 0, 128, 128, 128);
        // The orb covers the inner 17%; the light is hottest right at its edge.
        fade.addColorStop(0, "rgba(255,176,110,1)");
        fade.addColorStop(0.17, "rgba(255,150,78,0.95)");
        fade.addColorStop(0.26, "rgba(255,120,48,0.42)");
        fade.addColorStop(0.5, "rgba(255,100,34,0.13)");
        fade.addColorStop(1, "rgba(255,90,30,0)");
        g.fillStyle = fade;
        g.fillRect(0, 0, 256, 256);
        const glowMap = new THREE.CanvasTexture(glowCanvas);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false }));
        glow.scale.setScalar(7.5);
        orb.add(glow);
        scene.add(orb);

        scene.add(new THREE.HemisphereLight(0x7f8fc4, 0x05060a, 0.5));
        const rim = new THREE.DirectionalLight(0x7088e0, 0.6);
        rim.position.set(-9, 7, -12);
        scene.add(rim);

        const still = matchMedia("(prefers-reduced-motion: reduce)");
        const matrix = new THREE.Matrix4();
        const goal = new THREE.Vector3();
        const ray = new THREE.Raycaster();
        const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.5);
        const mouse = new THREE.Vector2();
        let hasMouse = false;
        let visible = true;
        let frame = 0;
        orb.position.set(4.5, 2.4, -2);

        const render = (ms: number) => {
          const t = ms / 1000;
          const reach = Math.min(9, camera.aspect * 5.2);
          if (hasMouse) {
            ray.setFromCamera(mouse, camera);
            // Above the horizon the ray never meets the ground; keep the last goal height but follow sideways.
            if (ray.ray.intersectPlane(plane, goal) === null) goal.set(mouse.x * reach, 0, -7);
          } else {
            goal.set(Math.sin(t * 0.32) * reach * 0.75, 0, -2 + Math.cos(t * 0.45) * 3);
          }
          goal.x = THREE.MathUtils.clamp(goal.x, -reach, reach);
          goal.z = THREE.MathUtils.clamp(goal.z, -7, 3.5);
          goal.y = 2.5 + Math.sin(t * 1.1) * 0.18;
          orb.position.lerp(goal, still.matches ? 0 : 0.045);

          let i = 0;
          for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
              const x = (c - COLS / 2 + 0.5) * GAP;
              const z = 6 - r * GAP;
              const d2 = (x - orb.position.x) ** 2 + (z - orb.position.z) ** 2;
              // Blocks swell in a ring around the orb and dip right under it.
              const ring = Math.exp(-d2 / 11) * 1.5 - Math.exp(-d2 / 2.4) * 1.9;
              const wave = Math.sin(x * 0.42 + t * 0.6) * 0.32 + Math.cos(z * 0.5 - t * 0.45) * 0.32 + Math.sin(c * 12.9898 + r * 78.233) * 0.16;
              matrix.setPosition(x, wave + ring - 2.5, z);
              blocks.setMatrixAt(i++, matrix);
            }
          }
          blocks.instanceMatrix.needsUpdate = true;
          renderer.render(scene, camera);
        };
        const loop = (ms: number) => { render(ms); frame = requestAnimationFrame(loop); };
        const restart = () => {
          cancelAnimationFrame(frame);
          if (still.matches) render(0);
          else if (visible) frame = requestAnimationFrame(loop);
        };

        const resize = () => {
          const { clientWidth: w, clientHeight: h } = el;
          if (!w || !h) return;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.position.set(0, 7.2, 15.5);
          // On tall screens the text sits where the orb would pass, so the portrait is the only sun and just the lamp moves.
          const tall = w < h;
          orb.material.visible = glow.visible = !tall;
          camera.lookAt(0, tall ? 6 : 4.6, 0);
          camera.updateProjectionMatrix();
          if (still.matches) render(0);
        };
        const move = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const box = el.getBoundingClientRect();
          mouse.set(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2);
          hasMouse = true;
        };
        const leave = () => { hasMouse = false; };

        const sizes = new ResizeObserver(resize);
        const views = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); });
        resize();
        sizes.observe(el);
        views.observe(el);
        addEventListener("pointermove", move, { passive: true });
        document.documentElement.addEventListener("pointerleave", leave);
        still.addEventListener("change", restart);
        el.style.opacity = "1";

        dispose = () => {
          cancelAnimationFrame(frame);
          sizes.disconnect();
          views.disconnect();
          removeEventListener("pointermove", move);
          document.documentElement.removeEventListener("pointerleave", leave);
          still.removeEventListener("change", restart);
          geometry.dispose();
          material.dispose();
          orb.geometry.dispose();
          orb.material.dispose();
          glow.material.dispose();
          glowMap.dispose();
          blocks.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      })
      .catch(() => { /* No WebGL: the gradient behind the canvas stays as the background. */ });

    return () => { gone = true; dispose(); };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_100%,#3a1c10,transparent)]">
      <div ref={host} className="h-full w-full bg-bg opacity-0 transition-opacity duration-[1600ms]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg to-transparent" />
    </div>
  );
}
