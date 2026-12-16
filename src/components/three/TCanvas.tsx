import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import {
  enFragmentShader,
  enVertexShader,
  jpFragmentShader,
  jpVertexShader,
} from "../../modules/glsl/shader";
import { TextPlane } from "./TextPlane";
import Header from "../ui/Header";
import { css } from "@emotion/css";

// Stops the render loop while the hero is off-screen, and restarts it on return.
const PauseWhenHidden: React.FC<{ visible: boolean }> = ({ visible }) => {
  const setFrameloop = useThree((state) => state.setFrameloop);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    setFrameloop(visible ? "always" : "never");
    if (visible) invalidate();
  }, [visible, setFrameloop, invalidate]);
  return null;
};

export const TCanvas: React.FC = () => {
  const camera = useMemo(
    () => new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10),
    []
  );

  const scrollToAbout = () => {
    const section = document.getElementById("about-me");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);

    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const dpr = useMemo(() => window.devicePixelRatio, []);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [isMobile]);

  return (
    <>
      {isMobile ? (
        <div className={styles.mobileHero}>
          <Header />
          <div className={styles.mobileContent}>
            <h1>Shopify developer for complex builds and migrations.
              <span>I build custom themes, move stores to Shopify,</span>
              <span>and connect the tools that keep them running.</span>
            </h1>
          </div>
        </div>
      ) : (
        <>
          <Header />
          <div className={styles.canvasWrapper} ref={wrapperRef}>
            <Canvas
              camera={camera}
              dpr={dpr}
              gl={{ alpha: true }}
              style={{ width: "100%", height: "100vh", background: "transparent" }}
              onCreated={({ gl }) => {
                gl.domElement.style.touchAction = 'auto';
              }}
            >
              <PauseWhenHidden visible={heroVisible} />
              <Suspense fallback={null}>
                <TextPlane
                  text={[
                    "Shopify developer for complex",
                    "builds and migrations.",
                  ]}
                  vertexShader={enVertexShader}
                  fragmentShader={enFragmentShader}
                />
                <TextPlane
                  text={[
                    "Custom themes, store migrations,",
                    "and the integrations behind them.",
                  ]}
                  vertexShader={jpVertexShader}
                  fragmentShader={jpFragmentShader}
                />
              </Suspense>
            </Canvas>

            <div
              className={styles.arrow}
              onClick={scrollToAbout}
              role="button"
              tabIndex={0}
              aria-label="Scroll to about section"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') scrollToAbout(); }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="56"
                height="30"
                viewBox="0 0 28 15"
                fill="none"
              >
                <path
                  d="M27.3826 1.05078L14.2643 14.1734L1.15039 1.05078"
                  stroke="#ffffff"
                  strokeMiterlimit="10"
                />
              </svg>
            </div>
          </div>
        </>
      )}
    </>
  );
};

const styles = {
  canvasWrapper: css`
    position: relative;
    width: 100%;
    height: 100vh;
  `,
  mobileHero: css`
    background-color: black;
    color: white;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 2rem;
  `,
  mobileContent: css`
    h1 {
      font-family: "Poppins", sans-serif;
      font-size: 1.8rem;
      margin: 0;
      line-height: 1.6;
    }

    h1 span {
      display: block;
      font-size: 1.4rem;
      font-weight: 400;
    }
  `,
  arrow: css`
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    cursor: pointer;
    animation: bounce 1.5s infinite;

    svg {
      display: block;
      width: 56px;
      height: 30px;
    }

    @keyframes bounce {
      0%,
      100% {
        transform: translate(-50%, 0);
      }
      50% {
        transform: translate(-50%, 10px);
      }
    }
  `,
};
