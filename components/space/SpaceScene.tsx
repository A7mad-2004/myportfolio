"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Shaders                                                            */
/* ------------------------------------------------------------------ */

const noiseGLSL = /* glsl */ `
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }
`;

const planetVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPos;
  void main() {
    vPos = position;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const planetFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uLightDir;
  uniform vec3 uDeep;
  uniform vec3 uMid;
  uniform vec3 uLight;
  varying vec3 vNormal;
  varying vec3 vPos;
  ${noiseGLSL}
  void main() {
    vec3 p = normalize(vPos);
    float warp = fbm(p * 2.4 + vec3(uTime * 0.015, 0.0, 0.0));
    float bands = sin(p.y * 11.0 + warp * 6.5);
    float n = fbm(vec3(p.x * 1.6, p.y * 7.0 + warp * 2.2, p.z * 1.6) + uTime * 0.008);

    vec3 col = mix(uDeep, uMid, clamp(smoothstep(-1.0, 1.0, bands) * 0.65 + n * 0.55, 0.0, 1.0));
    col = mix(col, uLight, smoothstep(0.58, 0.88, n) * 0.65);

    vec3 N = normalize(vNormal);
    float diff = max(dot(N, normalize(uLightDir)), 0.0);
    float rim = pow(1.0 - max(dot(N, vec3(0.0, 0.0, 1.0)), 0.0), 2.5);

    vec3 c = col * (0.05 + diff * 0.95) + vec3(0.25, 0.88, 0.12) * rim * 0.32;
    gl_FragColor = vec4(c, 1.0);
  }
`;

const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragment = /* glsl */ `
  uniform vec3 uColor;
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
    gl_FragColor = vec4(uColor, 1.0) * intensity * 0.24;
  }
`;

const ringVertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ringFragment = /* glsl */ `
  uniform float uInner;
  uniform float uOuter;
  varying vec3 vPos;
  void main() {
    float r = length(vPos.xy);
    float t = (r - uInner) / (uOuter - uInner);
    float bands = 0.5 + 0.5 * sin(t * 70.0) * sin(t * 17.0 + 1.3);
    float gap = smoothstep(0.42, 0.45, t) * (1.0 - smoothstep(0.5, 0.53, t));
    float alpha = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.82, 1.0, t));
    alpha *= (0.22 + 0.5 * bands) * (1.0 - gap * 0.85);
    vec3 col = mix(vec3(0.13, 0.6, 0.07), vec3(0.68, 0.88, 0.64), bands * 0.6 + t * 0.3);
    gl_FragColor = vec4(col, alpha * 0.75);
  }
`;

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function radialTexture(stops: [number, string][], size = 128) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function trailTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 8;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, "rgba(255,77,109,0)");
  g.addColorStop(0.7, "rgba(255,143,163,0.55)");
  g.addColorStop(1, "rgba(255,255,255,1)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 8);
  return new THREE.CanvasTexture(canvas);
}

const STAR_COLORS = ["#ffffff", "#ffffff", "#ffffff", "#eefcea", "#b6f5a8", "#63e84a", "#ff8fa3"];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function SpaceScene({ dir }: { dir: "ltr" | "rtl" }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      // No WebGL — the CSS starfield behind the canvas remains as a fallback.
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 2000);
    camera.position.set(0, 0, 8);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(o: T) => (disposables.push(o), o);

    /* ---------- Stars (3 parallax layers) ---------- */
    const starTex = track(
      radialTexture([
        [0, "rgba(255,255,255,1)"],
        [0.2, "rgba(255,255,255,0.85)"],
        [0.5, "rgba(255,255,255,0.15)"],
        [1, "rgba(255,255,255,0)"],
      ], 64),
    );

    const starField = new THREE.Group();
    scene.add(starField);
    const layers = [
      { count: 2600, rMin: 80, rMax: 220, size: 1.1 },
      { count: 1100, rMin: 35, rMax: 90, size: 0.7 },
      { count: 260, rMin: 14, rMax: 40, size: 0.38 },
    ];
    const starMaterials: THREE.PointsMaterial[] = [];
    const color = new THREE.Color();
    for (const layer of layers) {
      const positions = new Float32Array(layer.count * 3);
      const colors = new Float32Array(layer.count * 3);
      for (let i = 0; i < layer.count; i++) {
        const r = layer.rMin + Math.random() * (layer.rMax - layer.rMin);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
        color.set(STAR_COLORS[(Math.random() * STAR_COLORS.length) | 0]);
        const brightness = 0.55 + Math.random() * 0.45;
        colors[i * 3] = color.r * brightness;
        colors[i * 3 + 1] = color.g * brightness;
        colors[i * 3 + 2] = color.b * brightness;
      }
      const geo = track(new THREE.BufferGeometry());
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      const mat = track(
        new THREE.PointsMaterial({
          size: layer.size,
          map: starTex,
          vertexColors: true,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      starMaterials.push(mat);
      starField.add(new THREE.Points(geo, mat));
    }

    /* ---------- Nebula clouds ---------- */
    const nebulaColors = [
      "rgba(47,184,23,0.32)",
      "rgba(18,114,10,0.5)",
      "rgba(255,77,109,0.28)", // coral accent cloud
      "rgba(11,69,7,0.6)",
    ];
    const nebula = new THREE.Group();
    scene.add(nebula);
    const nebulaSpecs = [
      { x: -55, y: 25, z: -120, s: 120 },
      { x: 60, y: -30, z: -140, s: 140 },
      { x: 10, y: 45, z: -170, s: 110 },
      { x: -40, y: -45, z: -110, s: 90 },
      { x: 80, y: 40, z: -160, s: 100 },
    ];
    nebulaSpecs.forEach((spec, i) => {
      const tex = track(
        radialTexture([
          [0, nebulaColors[i % nebulaColors.length]],
          [0.45, nebulaColors[(i + 1) % nebulaColors.length].replace(/[\d.]+\)$/, "0.12)")],
          [1, "rgba(0,0,0,0)"],
        ], 256),
      );
      const mat = track(
        new THREE.SpriteMaterial({
          map: tex,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(spec.x, spec.y, spec.z);
      sprite.scale.setScalar(spec.s);
      nebula.add(sprite);
    });

    /* ---------- Planet ---------- */
    const PLANET_R = 1.6;
    const lightDir = new THREE.Vector3(-0.7, 0.45, 0.6).normalize();
    const system = new THREE.Group(); // planet + ring + moon, positioned per viewport
    scene.add(system);
    const tilt = new THREE.Group();
    tilt.rotation.z = 0.32;
    tilt.rotation.x = 0.12;
    system.add(tilt);

    const planetUniforms = {
      uTime: { value: 0 },
      uLightDir: { value: lightDir },
      uDeep: { value: new THREE.Color("#020a02") },
      uMid: { value: new THREE.Color("#238f12") },
      uLight: { value: new THREE.Color("#8bef77") },
    };
    const planet = new THREE.Mesh(
      track(new THREE.SphereGeometry(PLANET_R, 96, 96)),
      track(
        new THREE.ShaderMaterial({
          uniforms: planetUniforms,
          vertexShader: planetVertex,
          fragmentShader: planetFragment,
        }),
      ),
    );
    tilt.add(planet);

    const atmosphere = new THREE.Mesh(
      track(new THREE.SphereGeometry(PLANET_R * 1.22, 64, 64)),
      track(
        new THREE.ShaderMaterial({
          uniforms: { uColor: { value: new THREE.Color("#40e01f") } },
          vertexShader: atmosphereVertex,
          fragmentShader: atmosphereFragment,
          side: THREE.BackSide,
          blending: THREE.AdditiveBlending,
          transparent: true,
          depthWrite: false,
        }),
      ),
    );
    system.add(atmosphere);

    const RING_IN = PLANET_R * 1.35;
    const RING_OUT = PLANET_R * 2.25;
    const ring = new THREE.Mesh(
      track(new THREE.RingGeometry(RING_IN, RING_OUT, 160, 1)),
      track(
        new THREE.ShaderMaterial({
          uniforms: { uInner: { value: RING_IN }, uOuter: { value: RING_OUT } },
          vertexShader: ringVertex,
          fragmentShader: ringFragment,
          side: THREE.DoubleSide,
          transparent: true,
          depthWrite: false,
        }),
      ),
    );
    ring.rotation.x = -Math.PI / 2 + 0.28;
    tilt.add(ring);

    /* ---------- Moon ---------- */
    scene.add(new THREE.AmbientLight(0x2f6b25, 0.35));
    const sun = new THREE.DirectionalLight(0xf0ffe9, 2.2);
    sun.position.copy(lightDir).multiplyScalar(10);
    scene.add(sun);
    const moonPivot = new THREE.Group();
    moonPivot.rotation.z = -0.35;
    system.add(moonPivot);
    const moon = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.22, 48, 48)),
      track(new THREE.MeshStandardMaterial({ color: "#ff6b85", emissive: "#5a0f1e", roughness: 0.9, metalness: 0 })),
    );
    moon.position.set(PLANET_R * 2.9, 0, 0);
    moonPivot.add(moon);

    /* ---------- Shooting stars ---------- */
    const trailTex = track(trailTexture());
    const trailGeo = track(new THREE.PlaneGeometry(1, 1));
    type Meteor = { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; vel: THREE.Vector3; life: number; max: number };
    const meteors: Meteor[] = [];
    let nextMeteor = 1.5;

    function spawnMeteor() {
      const mat = new THREE.MeshBasicMaterial({
        map: trailTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(trailGeo, mat);
      const angle = -Math.PI / 5 - Math.random() * 0.35 + (Math.random() < 0.5 ? 0 : -Math.PI / 2.6);
      const speed = 28 + Math.random() * 18;
      const vel = new THREE.Vector3(Math.cos(angle), Math.sin(angle), 0).multiplyScalar(speed);
      // Start from somewhere along the top half, flying across
      mesh.position.set((Math.random() - 0.5) * 50, 10 + Math.random() * 14, -30 - Math.random() * 10);
      if (vel.x < 0) mesh.position.x = Math.abs(mesh.position.x) + 5;
      else mesh.position.x = -Math.abs(mesh.position.x) - 5;
      mesh.rotation.z = Math.atan2(vel.y, vel.x);
      mesh.scale.set(5 + Math.random() * 4, 0.06, 1);
      scene.add(mesh);
      meteors.push({ mesh, mat, vel, life: 0, max: 1.1 + Math.random() * 0.6 });
    }

    /* ---------- Layout / interaction ---------- */
    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let scrollProgress = 0;
    const base = { x: 0, y: 0, scale: 1 };

    function layout() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const visibleH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const visibleW = visibleH * camera.aspect;
      const side = dir === "rtl" ? -1 : 1;
      if (camera.aspect < 0.85) {
        // Phones / portrait: planet sits low, behind the content
        base.x = side * visibleW * 0.18;
        base.y = -visibleH * 0.28;
        base.scale = 0.72;
      } else {
        base.x = side * visibleW * 0.31;
        base.y = 0.1;
        base.scale = camera.aspect < 1.3 ? 0.8 : 0.95;
      }
      system.scale.setScalar(base.scale);
    }

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = max > 0 ? window.scrollY / max : 0;
    }

    function onPointer(e: PointerEvent) {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    }

    layout();
    onScroll();

    /* ---------- Loop ---------- */
    const clock = new THREE.Clock();
    let frame = 0;

    function update(dt: number, t: number) {
      planetUniforms.uTime.value = t;
      planet.rotation.y += dt * 0.06;
      ring.rotation.z += dt * 0.02;
      moonPivot.rotation.y += dt * 0.35;
      starField.rotation.y += dt * 0.004;
      starField.rotation.x += dt * 0.0015;
      nebula.rotation.z += dt * 0.002;

      starMaterials.forEach((m, i) => {
        m.opacity = 0.75 + Math.sin(t * (0.6 + i * 0.45) + i * 2) * 0.25;
      });

      // Ease camera toward pointer for a parallax feel
      target.x += (mouse.x - target.x) * Math.min(1, dt * 2.5);
      target.y += (mouse.y - target.y) * Math.min(1, dt * 2.5);
      camera.position.x = target.x * 0.7;
      camera.position.y = -target.y * 0.45;
      camera.lookAt(0, 0, 0);

      // As the visitor scrolls, the planet drifts up and away into deep space
      const p = scrollProgress;
      const desiredY = base.y + p * 7;
      const desiredZ = -p * 9;
      const desiredX = base.x * (1 - p * 0.5);
      system.position.x += (desiredX - system.position.x) * Math.min(1, dt * 3);
      system.position.y += (desiredY - system.position.y) * Math.min(1, dt * 3);
      system.position.z += (desiredZ - system.position.z) * Math.min(1, dt * 3);
      starField.rotation.z = p * 0.6;

      // Shooting stars
      nextMeteor -= dt;
      if (nextMeteor <= 0) {
        spawnMeteor();
        nextMeteor = 2.5 + Math.random() * 4;
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.life += dt;
        m.mesh.position.addScaledVector(m.vel, dt);
        const k = m.life / m.max;
        m.mat.opacity = k < 0.2 ? k / 0.2 : 1 - (k - 0.2) / 0.8;
        if (m.life >= m.max) {
          scene.remove(m.mesh);
          m.mat.dispose();
          meteors.splice(i, 1);
        }
      }
    }

    function tick() {
      const dt = Math.min(clock.getDelta(), 0.05);
      update(dt, clock.elapsedTime);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    }

    function renderStill() {
      system.position.set(base.x, base.y, 0);
      renderer.render(scene, camera);
    }

    const onResize = () => {
      layout();
      if (reduceMotion) renderStill();
    };

    window.addEventListener("resize", onResize);
    if (reduceMotion) {
      renderStill();
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointermove", onPointer, { passive: true });
      frame = requestAnimationFrame(tick);
    }
    requestAnimationFrame(() => mount.setAttribute("data-ready", "true"));

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      meteors.forEach((m) => m.mat.dispose());
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [dir]);

  return (
    <div
      ref={mountRef}
      className="space-scene pointer-events-none fixed inset-0 -z-10"
      aria-hidden="true"
    />
  );
}
