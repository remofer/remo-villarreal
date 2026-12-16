import React, { useCallback, useEffect, useRef, useState } from 'react';
import { css } from '@emotion/css';

// Dense character ramp — dark to light
const ASCII_CHARS = ' .`^",:;Il!i~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';

interface AsciiPhotoProps {
  src: string;
  alt: string;
  width?: number;
  cols?: number;
}

const AsciiPhoto: React.FC<AsciiPhotoProps> = ({
  src,
  alt,
  width = 350,
  cols = 150,
}) => {
  const [ascii, setAscii] = useState<string>('');
  const [scale, setScale] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ratio = img.height / img.width;
      const rows = Math.floor(cols * ratio * 0.55);

      // Use a larger intermediate canvas for better quality sampling
      const hiRes = 4;
      canvas.width = cols * hiRes;
      canvas.height = rows * hiRes;

      const ctx = canvas.getContext('2d')!;

      // Step 1: Draw desaturated with high contrast
      ctx.filter = 'saturate(0) contrast(1.8) brightness(1.15)';
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Step 2: Sharpen by overlaying with hard-light blend
      ctx.globalCompositeOperation = 'hard-light';
      ctx.filter = 'saturate(0) contrast(2.0) brightness(1.0) blur(0px)';
      ctx.globalAlpha = 0.3;
      ctx.drawImage(canvas, 0, 0);
      ctx.globalAlpha = 1.0;
      ctx.globalCompositeOperation = 'source-over';

      // Step 3: Downsample to target resolution
      const downCanvas = document.createElement('canvas');
      downCanvas.width = cols;
      downCanvas.height = rows;
      const downCtx = downCanvas.getContext('2d')!;
      downCtx.drawImage(canvas, 0, 0, cols, rows);

      const imageData = downCtx.getImageData(0, 0, cols, rows);
      const { data } = imageData;

      // Normalize brightness
      let minB = 1, maxB = 0;
      for (let i = 0; i < data.length; i += 4) {
        const b = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        if (b < minB) minB = b;
        if (b > maxB) maxB = b;
      }
      const range = maxB - minB || 1;

      // Apply unsharp mask: compare each pixel to its neighbors
      const gray = new Float32Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const idx = i * 4;
        let b = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
        gray[i] = (b - minB) / range;
      }

      // Simple 3x3 sharpen kernel
      const sharpened = new Float32Array(cols * rows);
      const sharpenAmount = 0.4;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          if (x > 0 && x < cols - 1 && y > 0 && y < rows - 1) {
            const neighbors =
              gray[(y - 1) * cols + x] +
              gray[(y + 1) * cols + x] +
              gray[y * cols + (x - 1)] +
              gray[y * cols + (x + 1)];
            const blur = neighbors / 4;
            const detail = gray[i] - blur;
            sharpened[i] = Math.max(0, Math.min(1, gray[i] + detail * sharpenAmount));
          } else {
            sharpened[i] = gray[i];
          }
        }
      }

      let result = '';
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // Gamma correction to bring out midtones (facial features)
          let brightness = Math.pow(sharpened[y * cols + x], 0.65);
          const charIdx = Math.min(
            Math.floor(brightness * (ASCII_CHARS.length - 1)),
            ASCII_CHARS.length - 1
          );
          result += ASCII_CHARS[charIdx];
        }
        result += '\n';
      }

      setAscii(result);
    };
  }, [src, cols]);

  const calcScale = useCallback(() => {
    const pre = preRef.current;
    const wrapper = wrapperRef.current;
    if (!pre || !wrapper || !ascii) return;

    const wW = wrapper.clientWidth;
    const wH = wrapper.clientHeight;
    const pW = pre.scrollWidth;
    const pH = pre.scrollHeight;

    if (pW > 0 && pH > 0) {
      const s = Math.max(wW / pW, wH / pH);
      setScale(s);
    }
  }, [ascii]);

  useEffect(() => {
    calcScale();
    window.addEventListener('resize', calcScale);
    return () => window.removeEventListener('resize', calcScale);
  }, [calcScale]);

  return (
    <div
      className={styles.container}
      style={{ width }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      <img
        src={src}
        alt={alt}
        className={styles.photo}
        style={{ opacity: isHovered ? 0 : 1 }}
      />

      <div
        ref={wrapperRef}
        className={styles.asciiWrapper}
        style={{ opacity: isHovered ? 1 : 0 }}
      >
        <pre
          ref={preRef}
          className={styles.ascii}
          style={{ transform: `scale(${scale})` }}
        >
          {ascii}
        </pre>
      </div>
    </div>
  );
};

const styles = {
  container: css`
    position: relative;
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    aspect-ratio: 1 / 1;
  `,
  photo: css`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border-radius: 12px;
    transition: opacity 0.6s ease;
    position: absolute;
    top: 0;
    left: 0;
  `,
  asciiWrapper: css`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #000;
    border-radius: 12px;
    overflow: hidden;
    transition: opacity 0.6s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  ascii: css`
    margin: 0;
    padding: 0;
    font-family: 'Courier New', monospace;
    font-size: 10px;
    line-height: 10px;
    letter-spacing: 0;
    color: #00c873;
    white-space: pre;
    transform-origin: center center;
  `,
};

export default AsciiPhoto;
