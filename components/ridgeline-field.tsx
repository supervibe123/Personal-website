"use client";

import { useEffect, useRef } from "react";

import { hash01, startCanvasScene } from "@/lib/canvas-scene";

const SERIES = 96;

/**
 * Hero visual: stacked ridgeline distributions drawn back to front, so each
 * curve hides the ones behind it. The pointer raises a ridge wherever it goes;
 * without one, a slow wandering ridge keeps the field alive.
 */
export function RidgelineField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const phases = Array.from({ length: SERIES }, (_, index) => [
      hash01(index * 3 + 1) * Math.PI * 2,
      hash01(index * 3 + 2) * Math.PI * 2,
      hash01(index * 3 + 3) * Math.PI * 2,
    ]);
    const ridge = { x: 0.64, y: 0.56, strength: 0.6 };
    let xs = new Float32Array(0);
    let ys = new Float32Array(0);

    return startCanvasScene(canvas, {
      draw(context, { width, height, time, delta, palette, pointer }) {
        const wanderX = 0.5 + Math.sin(time * 0.21) * 0.3;
        const wanderY = 0.6 + Math.sin(time * 0.29 + 1.3) * 0.16;
        const follow = 1 - Math.exp(-delta * 4.5);
        ridge.x += ((pointer.active ? pointer.x / width : wanderX) - ridge.x) * follow;
        ridge.y += ((pointer.active ? pointer.y / height : wanderY) - ridge.y) * follow;
        ridge.strength += ((pointer.active ? 1 : 0.6) - ridge.strength) * follow;

        const compact = width < 640;
        const spacing = compact ? 10 : 12;
        const step = compact ? 4 : 5;
        const top = height * 0.24;
        const count = Math.min(SERIES, Math.max(10, Math.floor((height - top - 12) / spacing)));
        const amplitude = Math.min(height * 0.5, 190);
        const ridgeWidth = Math.max(width * 0.055, 44);
        const ridgeX = ridge.x * width;
        const ridgeY = ridge.y * height;

        const samples = Math.ceil(width / step) + 2;
        if (xs.length !== samples) {
          xs = new Float32Array(samples);
          ys = new Float32Array(samples);
        }

        context.fillStyle = palette.field;
        context.fillRect(0, 0, width, height);
        context.strokeStyle = palette.ink;
        context.lineWidth = 1;
        context.lineJoin = "round";

        for (let line = 0; line < count; line += 1) {
          const base = top + line * spacing;
          const [a, b, c] = phases[line];
          const rowShape = 0.45 + 0.55 * Math.sin((Math.PI * (line + 1)) / (count + 1));
          const rowOffset = (base - ridgeY) / (height * 0.17);
          const rowRidge = Math.exp(-rowOffset * rowOffset) * ridge.strength;

          for (let index = 0; index < samples; index += 1) {
            const x = Math.min(index * step, width + step);
            const u = x / width;
            const wave =
              Math.sin(u * 6.3 + a + time * 0.35) * 0.5 +
              Math.sin(u * 14.1 + b - time * 0.27) * 0.32 +
              Math.sin(u * 29.7 + c + time * 0.52) * 0.18;
            const peak = ((wave + 1) / 2) ** 3;
            const centered = (u - 0.5) / 0.34;
            const envelope = 0.16 + 0.84 * Math.exp(-centered * centered);
            const across = (x - ridgeX) / ridgeWidth;
            const raise = Math.exp(-across * across) * rowRidge;

            xs[index] = x;
            ys[index] = base - (peak * envelope * rowShape * 0.78 + raise * 0.72) * amplitude;
          }

          context.beginPath();
          context.moveTo(xs[0], ys[0]);
          for (let index = 1; index < samples; index += 1) context.lineTo(xs[index], ys[index]);
          context.lineTo(width + step, height + 2);
          context.lineTo(-step, height + 2);
          context.closePath();
          context.fill();

          context.beginPath();
          context.moveTo(xs[0], ys[0]);
          for (let index = 1; index < samples; index += 1) context.lineTo(xs[index], ys[index]);
          context.stroke();
        }
      },
    });
  }, []);

  return <canvas aria-hidden="true" ref={canvasRef} tabIndex={-1} />;
}
