import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;

  float wave(vec2 p, float t) {
    return sin(p.x * 3.4 + t * 0.65) * cos(p.y * 2.7 - t * 0.5)
         + 0.45 * sin((p.x - p.y) * 5.0 + t * 0.85);
  }

  void main() {
    vec2 uv = vUv;
    float w = wave(uv * 1.45, uTime);
    float shimmer = smoothstep(0.25, 1.25, w);

    vec3 deepBurgundy = vec3(0.11, 0.015, 0.032);
    vec3 royalWine    = vec3(0.28, 0.035, 0.072);
    vec3 gold         = vec3(0.86, 0.69, 0.24);

    vec3 col = mix(deepBurgundy, royalWine, smoothstep(-0.6, 0.65, sin(uv.x * 2.1 + uTime * 0.22)));
    col += gold * shimmer * 0.16;

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Dark burgundy & molten gold caustic GLSL shader backdrop (Item 9).
 * Pauses automatically when scrolled out of view.
 */
export function GoldAuraShader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
    renderer.setPixelRatio(1);
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    el.appendChild(renderer.domElement);

    const uniforms = { uTime: { value: 0 } };
    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    });
    scene.add(new THREE.Mesh(geo, mat));

    const ro = new ResizeObserver(() => {
      if (!el) return;
      renderer.setSize(el.clientWidth, Math.max(1, el.clientHeight));
    });
    ro.observe(el);

    let raf = 0;
    let isVisible = false;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      if (!isVisible) {
        raf = 0;
        return;
      }
      if (!reduced) uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(renderLoop);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !raf) {
          clock.getDelta();
          raf = requestAnimationFrame(renderLoop);
        }
      },
      { threshold: 0.01 },
    );
    io.observe(el);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="absolute inset-0 pointer-events-none" />;
}
