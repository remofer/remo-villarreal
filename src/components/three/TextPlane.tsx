import { VFC } from 'react';
import * as THREE from 'three';
import { Plane } from '@react-three/drei';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { Drawer } from './drawer';

type TextPlaneProps = {
	text: string[];
	vertexShader: string
	fragmentShader: string
}

export const TextPlane: VFC<TextPlaneProps> = props => {
	const { text, vertexShader, fragmentShader } = props

	const drawer = new Drawer(text);
	drawer.draw()

	const { aspect } = useThree(({ viewport }) => viewport)

	const shader: THREE.Shader = {
		uniforms: {
			u_texture: { value: drawer.texture },
			u_mouse: { value: new THREE.Vector2() },
			u_aspect: { value: drawer.aspect },
			u_enable: { value: false },
		},
		vertexShader,
		fragmentShader
	}

	const target = new THREE.Vector2()
	useFrame(() => {
		shader.uniforms.u_mouse.value.lerp(target, 0.1)
	})

	const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
		target.copy(e.uv!)
	}

	const handlePointerEnter = (e: ThreeEvent<PointerEvent>) => {
		shader.uniforms.u_mouse.value.copy(e.uv!)
		shader.uniforms.u_enable.value = true
	}

	const handlePointerLeave = () => {
		shader.uniforms.u_enable.value = false
	}

	// Fill the orthographic camera view (which goes from -1 to 1 = 2 units)
	// Scale X by 1/aspect to correct for viewport aspect ratio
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
