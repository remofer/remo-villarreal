import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Plane } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { cnoise21 } from '../../modules/glsl/noise';
import { useGlobalMouse } from '../../hooks/useGlobalMouse';

export const Background: React.FC = () => {
	const globalMouse = useGlobalMouse();
	const scrollTarget = useRef(0);

	// Compute scroll progress on scroll/resize only. Reading scrollHeight inside
	// useFrame forces a layout every frame and makes wheel scrolling stutter.
	useEffect(() => {
		let maxScroll = 0;
		const measure = () => {
			maxScroll = document.documentElement.scrollHeight - window.innerHeight;
		};
		const handleScroll = () => {
			scrollTarget.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
		};
		const handleResize = () => {
			measure();
			handleScroll();
		};
		handleResize();
		const ro = new ResizeObserver(handleResize);
		ro.observe(document.body);
		window.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('resize', handleResize);
		return () => {
			ro.disconnect();
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', handleResize);
		};
	}, []);

	const shader = useMemo<THREE.Shader>(() => ({
		uniforms: {
			u_time: { value: 0 },
			u_mouse: { value: new THREE.Vector2() },
			u_scroll: { value: 0 }
		},
		vertexShader,
		fragmentShader
	}), []);

	const target = useRef(new THREE.Vector2());

	useFrame(() => {
		shader.uniforms.u_time.value += 0.005
		const m = globalMouse.current
		target.current.set((m.x + 1) * 0.5, (m.y + 1) * 0.5)
		shader.uniforms.u_mouse.value.lerp(target.current, 0.2)

		shader.uniforms.u_scroll.value += (scrollTarget.current - shader.uniforms.u_scroll.value) * 0.1;
	})

	return (
		<Plane args={[2, 2]}>
			<shaderMaterial args={[shader]} />
		</Plane>
	)
}

const vertexShader = `
varying vec2 v_uv;

void main() {
  v_uv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`

const fragmentShader = `
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;
varying vec2 v_uv;

${cnoise21}

float random(vec2 p) {
  vec2 k1 = vec2(
    23.14069263277926, // e^pi (Gelfond's constant)
    2.665144142690225 // 2^sqrt(2) (Gelfond–Schneider constant)
  );
  return fract(
    cos(dot(p, k1)) * 12345.6789
  );
}

const vec3 black = vec3(0.0);
const vec3 color1 = vec3(0.0, 0.78, 0.45);
const vec3 color2 = vec3(0.0, 0.55, 0.65);
const vec3 color3 = vec3(0.30, 0.15, 0.53);

void main() {
  vec2 uv = v_uv + vec2(0.0, u_scroll * 0.8);

  vec2 seed = uv * 1.5 * (u_mouse + 0.3 * (length(u_mouse) + 0.5));
  float n = cnoise21(seed) + length(u_mouse) * 0.9;

  float ml = pow(length(u_mouse), 2.5) * 0.15;
  float n1 = smoothstep(0.0, 0.0 + 0.2, n);
  vec3 color = mix(black, color1, n1);

  float n2 = smoothstep(0.1 + ml, 0.1 + ml + 0.2, n);
  color = mix(color, color2, n2);

  float n3 = smoothstep(0.2 + ml, 0.2 + ml + 0.2, n);
  color = mix(color, color3, n3);

  float n4 = smoothstep(0.3 + ml, 0.3 + ml + 0.2, n);
  color = mix(color, black, n4);

  vec2 uvrandom = uv;
  uvrandom.y *= random(vec2(uvrandom.y, 0.4));
  color.rgb += random(uvrandom) * 0.05;

  gl_FragColor = vec4(color, 1.0);
}
`
