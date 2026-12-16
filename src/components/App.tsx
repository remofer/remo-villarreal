import React, { Suspense, useMemo } from 'react';
import { css } from '@emotion/css';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { TCanvas } from './three/TCanvas';
import { Background } from './three/Background';
import { Lense } from './three/Lense';
import { AboutMe } from './ui/AboutMe';
import IntroOverlay from './IntroOverlay';


export const App: React.FC = () => {
  const camera = useMemo(
    () => new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10),
    []
  );
  // The background is a soft noise gradient: 1x looks identical and is ~4x
  // cheaper on retina. The lens only needs a little extra sharpness.
  const lenseDpr = useMemo(() => Math.min(window.devicePixelRatio, 1.5), []);

  return (
    <div className={styles.container}>
      <div className={styles.fixedBackground}>
        <Canvas camera={camera} dpr={1}>
          <Suspense fallback={null}>
            <Background />
          </Suspense>
        </Canvas>
      </div>
      <div className={styles.fixedLense}>
        <Canvas camera={camera} dpr={lenseDpr} gl={{ alpha: true }}>
          <Suspense fallback={null}>
            <Lense />
          </Suspense>
        </Canvas>
      </div>
      <IntroOverlay />
      <div className={styles.hero}>
        <TCanvas />
      </div>
      <AboutMe />
    </div>
  );
};

const styles = {
  container: css`
    width: 100%;
    /* clip (not hidden): hidden turns this div into a nested scroll container
       (overflow-y computes to auto), which swallows the first wheel gesture. */
    overflow-x: clip;
    position: relative;
  `,
  fixedBackground: css`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    z-index: 0;
    pointer-events: none;
  `,
  fixedLense: css`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    z-index: 10;
    pointer-events: none;
  `,
  hero: css`
    width: 100%;
    height: 100vh;
    position: relative;
    z-index: 1;
  `,
};
