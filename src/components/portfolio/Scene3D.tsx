"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface AgentData {
  r: number;
  speed: number;
  phase: number;
  tilt: number;
  spin: number;
}

export default function Scene3D() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;";
    wrap.appendChild(canvas);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      canvas.style.display = "none";
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050810, 0.042);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9);

    const world = new THREE.Group();
    scene.add(world);

    /* ---------- Particle field ---------- */
    const COUNT = 1700;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const cCyan = new THREE.Color("#00f0ff");
    const cPurple = new THREE.Color("#8b5cf6");

    for (let i = 0; i < COUNT; i++) {
      const r = 9 + Math.random() * 17;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi);
      const col = cCyan.clone().lerp(cPurple, Math.random());
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(pGeo, pMat);
    world.add(points);

    /* ---------- Core structures ---------- */
    const coreGeo = new THREE.IcosahedronGeometry(2.3, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    world.add(core);

    const innerGeo = new THREE.IcosahedronGeometry(1.15, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    world.add(inner);

    /* ---------- Orbiting agent nodes ---------- */
    const agentGeos = [
      new THREE.OctahedronGeometry(0.16, 0),
      new THREE.TetrahedronGeometry(0.19, 0),
      new THREE.BoxGeometry(0.22, 0.22, 0.22),
      new THREE.IcosahedronGeometry(0.14, 0),
    ];
    const agentMats: THREE.MeshBasicMaterial[] = [];
    const agents: THREE.Mesh[] = [];
    for (let i = 0; i < 9; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 ? 0x00f0ff : 0x8b5cf6,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      });
      agentMats.push(mat);
      const mesh = new THREE.Mesh(agentGeos[i % agentGeos.length], mat);
      const d: AgentData = {
        r: 3.4 + Math.random() * 3.6,
        speed: 0.12 + Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
        tilt: (Math.random() - 0.5) * 1.6,
        spin: 0.005 + Math.random() * 0.01,
      };
      mesh.userData = d;
      world.add(mesh);
      agents.push(mesh);
    }

    /* ---------- Interaction ---------- */
    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    function tick(t: number) {
      const time = t * 0.001;

      world.rotation.y += 0.0009;
      world.rotation.x = Math.sin(time * 0.1) * 0.04;
      world.position.y = -window.scrollY * 0.0008;

      core.rotation.x += 0.0016;
      core.rotation.y += 0.0022;
      inner.rotation.x -= 0.003;
      inner.rotation.y -= 0.002;

      for (let i = 0; i < agents.length; i++) {
        const d = agents[i].userData as AgentData;
        const a = time * d.speed + d.phase;
        agents[i].position.set(
          Math.cos(a) * d.r,
          Math.sin(a * 1.3) * d.tilt * 1.4,
          Math.sin(a) * d.r
        );
        agents[i].rotation.x += d.spin;
        agents[i].rotation.y += d.spin * 1.3;
      }

      camera.position.x += (mouse.x * 0.7 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.45 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      if (!reduced) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    /* ---------- Cleanup (StrictMode-safe) ---------- */
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      pGeo.dispose();
      pMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      agentGeos.forEach((g) => g.dispose());
      agentMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (canvas.parentNode === wrap) wrap.removeChild(canvas);
    };
  }, []);

  return <div id="bg3d" ref={wrapRef} aria-hidden="true" />;
}
