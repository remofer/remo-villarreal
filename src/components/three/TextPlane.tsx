import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Plane } from '@react-three/drei';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { Drawer } from './drawer';

type TextPlaneProps = {
	text: string[];
	vertexShader: string
	fragmentShader: string
}

export const TextPlane: React.FC<TextPlaneProps> = props => {
	const { text, vertexShader, fragmentShader } = props

	const drawer = useMemo(() => {
		const d = new Drawer(text);
		d.draw();
		return d;
	}, [text]);

	const { aspect } = useThree(({ viewport }) => viewport)

	const shader = useMemo<THREE.Shader>(() => ({
		uniforms: {
			u_texture: { value: drawer.texture },
			u_mouse: { value: new THREE.Vector2() },
			u_aspect: { value: drawer.aspect },
			u_enable: { value: false },
		},
		vertexShader,
		fragmentShader
	}), [drawer, vertexShader, fragmentShader]);

	const target = useRef(new THREE.Vector2());
	useFrame(() => {
		shader.uniforms.u_mouse.value.lerp(target.current, 0.1)
	})

	const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
		target.current.copy(e.uv!)
	}

	const handlePointerEnter = (e: ThreeEvent<PointerEvent>) => {
		shader.uniforms.u_mouse.value.copy(e.uv!)
		shader.uniforms.u_enable.value = true
	}

	const handlePointerLeave = () => {
		shader.uniforms.u_enable.value = false
	}

	const planeW = 2;
	const planeH = planeW / drawer.aspect;

	return (
		<Plane
			args={[planeW, planeH]}
			scale={[1 / aspect, 1, 1]}
			onPointerMove={handlePointerMove}
			onPointerEnter={handlePointerEnter}
			onPointerLeave={handlePointerLeave}>
			<shaderMaterial args={[shader]} transparent />
		</Plane>
	)
}
