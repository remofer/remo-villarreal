import React, { useCallback, useEffect, useRef, useState } from 'react';
import { css } from '@emotion/css';

// Character ramp — sparse to dense
const ASCII_CHARS = ' .·:;+*?%#@';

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
  cols = 220,
}) => {
  const [asciiDataUrl, setAsciiDataUrl] = useState<string>('');
  const [isHovered, setIsHovered] = useState(false);
  const samplerRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      const sampler = samplerRef.current;
      if (!sampler) return;

      const ratio = img.height / img.width;
      const charW = 6;
      const charH = 10;
      const rows = Math.floor(cols * ratio * (charW / charH));

      sampler.width = cols;
      sampler.height = rows;
      const sCtx = sampler.getContext('2d');
      if (!sCtx) return;
      sCtx.filter = 'saturate(0) contrast(1.6) brightness(1.15)';
      sCtx.drawImage(img, 0, 0, cols, rows);

      const imageData = sCtx.getImageData(0, 0, cols, rows);
      const { data } = imageData;

      let minB = 1, maxB = 0;
      for (let i = 0; i < data.length; i += 4) {
        const b = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        if (b < minB) minB = b;
        if (b > maxB) maxB = b;
      }
      const range = maxB - minB || 1;

      const renderCanvas = document.createElement('canvas');
      renderCanvas.width = cols * charW;
      renderCanvas.height = rows * charH;
      const rCtx = renderCanvas.getContext('2d');
      if (!rCtx) return;

      rCtx.fillStyle = '#000';
      rCtx.fillRect(0, 0, renderCanvas.width, renderCanvas.height);

      rCtx.font = `${charH}px 'Courier New', monospace`;
      rCtx.textBaseline = 'top';

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = (y * cols + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          let brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          brightness = (brightness - minB) / range;
          brightness = Math.pow(brightness, 0.6);

          if (brightness < 0.08) continue;

          const charIdx = Math.min(
            Math.floor(brightness * (ASCII_CHARS.length - 1)),
            ASCII_CHARS.length - 1
          );
          const ch = ASCII_CHARS[charIdx];
          if (ch === ' ') continue;

          const green = Math.floor(40 + brightness * 160);
          const red = Math.floor(brightness * 20);
          rCtx.fillStyle = `rgb(${red}, ${green}, ${Math.floor(brightness * 40)})`;
          rCtx.fillText(ch, x * charW, y * charH);
        }
      }

      setAsciiDataUrl(renderCanvas.toDataURL());
    };
  }, [src, cols]);

  const handleEnter = useCallback(() => setIsHovered(true), []);
  const handleLeave = useCallback(() => setIsHovered(false), []);

  return (
    <div
      className={styles.container}
      style={{ width, maxWidth: '100%' }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onTouchStart={handleEnter}
      onTouchEnd={handleLeave}
    >
      <canvas ref={samplerRef} style={{ display: 'none' }} />

      <img
        src={src}
        alt={alt}
        className={styles.photo}
        style={{ opacity: isHovered ? 0 : 1 }}
      />

      {asciiDataUrl && (
        <img
          src={asciiDataUrl}
          alt={`${alt} ASCII art`}
          className={styles.asciiImg}
          style={{ opacity: isHovered ? 1 : 0 }}
        />
      )}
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
  asciiImg: css`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 12px;
    transition: opacity 0.6s ease;
    background: #000;
  `,
};

export default AsciiPhoto;
