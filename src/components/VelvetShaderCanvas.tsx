import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import * as THREE from "three";
import { lerp } from "../utils/math";

interface VelvetShaderCanvasProps {
  /** Scroll MotionValue [0..1] read directly in RAF with zero React re-renders */
  scrollYProgress?: MotionValue<number>;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float waveA = sin(pos.x * 1.9 + uTime * 0.55) * cos(pos.y * 1.5 + uTime * 0.4);
    float waveB = sin((pos.x - pos.y) * 2.9 - uTime * 0.75);

    pos.z += (waveA * 0.065 + waveB * 0.025) * (1.0 + uScroll * 0.35);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uTexLoaded;
  uniform float uTexAspect;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uScroll;

  vec2 getCoverUv(vec2 uv, float viewAspect, float texAspect) {
    vec2 res = uv - 0.5;
    if (viewAspect > texAspect) {
      res.y *= texAspect / viewAspect;
    } else {
      res.x *= viewAspect / texAspect;
    }
    return res + 0.5;
  }

  void main() {
    float viewAspect = uResolution.x / max(1.0, uResolution.y);
    vec2 baseUv = getCoverUv(vUv, viewAspect, uTexAspect);

    float t = uTime;
    float waveX = sin(vUv.y * 3.8 + t * 0.55) * cos(vUv.x * 2.4 - t * 0.38) * 0.0065;
    float waveY = cos(vUv.x * 3.4 - t * 0.48) * sin(vUv.y * 2.6 + t * 0.42) * 0.0065;

    vec2 distortedUv = clamp(baseUv + vec2(waveX, waveY), 0.005, 0.995);

    vec3 col;
    if (uTexLoaded > 0.5) {
      vec3 texColor = texture2D(uTexture, distortedUv).rgb;
      col = pow(texColor, vec3(1.05));
    } else {
      col = vec3(0.28, 0.02, 0.045);
    }

    float sheenWave = sin(vUv.x * 3.0 - vUv.y * 2.2 + t * 0.55) * 0.5 + 0.5;
    float centerSpotlight = exp(-distance(vUv, vec2(0.5, 0.48)) * 2.3);

    col *= 0.85 + 0.20 * sheenWave + 0.22 * centerSpotlight;
    col += vec3(0.92, 0.74, 0.34) * pow(sheenWave, 4.0) * centerSpotlight * 0.07;

    float vig = smoothstep(0.96, 0.24, distance(vUv, vec2(0.5, 0.5)));
    col *= mix(0.48, 1.05, vig);
    col *= (1.0 - uScroll * 0.32);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Hero Three.js GLSL Shader driving a real silky crimson velvet cloth texture (Item 9).
 * Pauses automatically when scrolled out of view and avoids React re-renders.
 */
export function VelvetShaderCanvas({ scrollYProgress }: VelvetShaderCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollMotionRef = useRef(scrollYProgress);

  useEffect(() => {
    scrollMotionRef.current = scrollYProgress;
  }, [scrollYProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      10,
    );
    camera.position.z = 1.65;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uTexLoaded: { value: 0 },
      uTexAspect: { value: 0.75 },
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(container.clientWidth, container.clientHeight),
      },
      uScroll: { value: 0 },
    };

    const textureLoader = new THREE.TextureLoader();
    const loadedTexture = textureLoader.load("/images/velvet-drape.jpg", (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      uniforms.uTexture.value = tex;
      uniforms.uTexLoaded.value = 1;
      if (tex.image && tex.image.width && tex.image.height) {
        uniforms.uTexAspect.value = tex.image.width / tex.image.height;
      }
      renderer.render(scene, camera);
    });

    const geometry = new THREE.PlaneGeometry(3.2, 2.2, 24, 24);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let smoothScroll = 0;
    let isVisible = true;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const elapsed = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        uniforms.uTime.value = elapsed;
      }

      const targetScroll = scrollMotionRef.current ? scrollMotionRef.current.get() : 0;
      smoothScroll = lerp(smoothScroll, targetScroll, 0.12);
      uniforms.uScroll.value = smoothScroll;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !rafId) {
          clock.getDelta();
          rafId = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    });
    resizeObserver.observe(container);

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      loadedTexture.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}
