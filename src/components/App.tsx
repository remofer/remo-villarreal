import React, { Suspense, VFC } from 'react';
import { css } from '@emotion/css';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { TCanvas } from './three/TCanvas';
import { Background } from './three/Background';
import { Lense } from './three/Lense';
import { AboutMe } from './ui/AboutMe';
import IntroOverlay from './IntroOverlay';


export const App: VFC = () => {
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);

  return (
    <div className={styles.container}>
      <div className={styles.fixedBackground}>
        <Canvas camera={camera} dpr={window.devicePixelRatio}>
          <Suspense fallback={null}>
            <Background />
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
    overflow-x: hidden;
    position: relative;
  `,
  fixedBackground: css`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: 0;
    pointer-events: none;
  `,
  hero: css`
    width: 100%;
    height: 100vh;
    position: relative;
    z-index: 1;
  `,
};
