import * as THREE from 'three';

export class Drawer {
  public texture: THREE.CanvasTexture;
  public aspect: number;

  private _ctx: CanvasRenderingContext2D;
  private readonly _fontSize = 35;
  private readonly _lineHeight = 55;

  constructor(private _texts: string[]) {
    const dpr = window.devicePixelRatio || 1;

    const canvas = document.createElement('canvas');
    const width = 1024 * dpr;
    const height = width / 2.2;

    canvas.width = width;
    canvas.height = height;

    this._ctx = canvas.getContext('2d')!;
    this._ctx.scale(dpr, dpr);

    this.aspect = canvas.width / canvas.height;

    this.texture = new THREE.CanvasTexture(canvas);
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.anisotropy = 16;
    this.texture.needsUpdate = true;
  }

  draw = () => {
    const ctx = this._ctx;
    const { width, height } = ctx.canvas;
    const dpr = window.devicePixelRatio || 1;
    const logicalW = width / dpr;
    const logicalH = height / dpr;
    const fontSize = this._fontSize;
    const lineHeight = this._lineHeight;

    ctx.clearRect(0, 0, width, height);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `bold ${fontSize}px 'Source Serif 4'`;
    ctx.fillStyle = '#ffffff';

    const totalHeight = this._texts.length * lineHeight;
    const startY = (logicalH - totalHeight) / 2 + lineHeight / 2;

    this._texts.forEach((line, i) => {
      ctx.fillText(line, logicalW / 2, startY + i * lineHeight);
    });
  };
}
