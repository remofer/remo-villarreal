import React, { useEffect, useRef, useState } from 'react';
import { css } from '@emotion/css';

// Extended character ramp for finer detail — dark to light
const ASCII_CHARS = ' `.-\':_,^=;><+!rc*/z?sLTv)J7(|Fi{C}fI31tlu[neoZ5Yxjya]2ESwqkP6h9d4VpOGbUAKXHm8RD#$Bg0MNWQ%&@';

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
  cols = 160,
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
      // Font chars are ~2x taller than wide, so compress rows
      const rows = Math.floor(cols * ratio * 0.5);

      canvas.width = cols;
      canvas.height = rows;

      const ctx = canvas.getContext('2d')!;
      // Increase contrast for better ASCII detail
      ctx.filter = 'contrast(1.3) brightness(1.1)';
      ctx.drawImage(img, 0, 0, cols, rows);

      const imageData = ctx.getImageData(0, 0, cols, rows);
      const { data } = imageData;

      let result = '';
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = (y * cols + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];
          // Skip fully transparent pixels
          if (a === 0) {
            result += ' ';
            continue;
          }
          const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const charIdx = Math.floor(brightness * (ASCII_CHARS.length - 1));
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
    padding: 4px;
    font-family: 'Courier New', monospace;
    font-size: 2.8px;
    line-height: 3.2px;
    letter-spacing: 0.5px;
    color: #00c873;
    background: rgba(0, 0, 0, 0.95);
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
