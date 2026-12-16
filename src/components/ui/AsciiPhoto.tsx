import React, { useEffect, useRef, useState } from 'react';
import { css } from '@emotion/css';

// Dense character ramp — dark to light (70 levels)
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
  cols = 120,
}) => {
  const [ascii, setAscii] = useState<string>('');
  const [isHovered, setIsHovered] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ratio = img.height / img.width;
      const rows = Math.floor(cols * ratio * 0.55);

      canvas.width = cols;
      canvas.height = rows;

      const ctx = canvas.getContext('2d')!;
      ctx.filter = 'contrast(1.6) brightness(1.2) saturate(0)';
      ctx.drawImage(img, 0, 0, cols, rows);

      const imageData = ctx.getImageData(0, 0, cols, rows);
      const { data } = imageData;

      // Find min/max brightness for normalization
      let minB = 1, maxB = 0;
      for (let i = 0; i < data.length; i += 4) {
        const b = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
        if (b < minB) minB = b;
        if (b > maxB) maxB = b;
      }
      const range = maxB - minB || 1;

      let result = '';
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = (y * cols + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          // Normalize brightness to use full character range
          let brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          brightness = (brightness - minB) / range;
          // Apply gamma curve to bring out midtones (face detail)
          brightness = Math.pow(brightness, 0.7);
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

      <pre
        className={styles.ascii}
        style={{ opacity: isHovered ? 1 : 0 }}
      >
        {ascii}
      </pre>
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
  ascii: css`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 2px;
    font-family: 'Courier New', monospace;
    font-size: 3.6px;
    line-height: 3.8px;
    letter-spacing: 0px;
    color: #00c873;
    background: #000;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    transition: opacity 0.6s ease;
    white-space: pre;
  `,
};

export default AsciiPhoto;
