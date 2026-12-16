import { useRef, VFC } from 'react';
import * as THREE from 'three';
import { Circle, useTexture } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useGlobalMouse } from '../../hooks/useGlobalMouse';

export const Lense: VFC = () => {
	const ref = useRef<THREE.Mesh>(null)
	const texture = useTexture(process.env.PUBLIC_URL + '/assets/textures/lense.png')
	const { aspect } = useThree(({ viewport }) => viewport)
	const globalMouse = useGlobalMouse()

	const target = new THREE.Vector3()
	useFrame(() => {
		const m = globalMouse.current
		target.set(m.x, m.y, 0.01)
		ref.current!.position.lerp(target, 0.1)
	})

	return (
		<Circle ref={ref} args={[0.23, 50]} position-z={0.01} scale={[1 / aspect, 1, 1]}>
			<meshBasicMaterial map={texture} transparent />
		</Circle>
	)
}
