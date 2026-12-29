"use client";

import { useEffect, useRef } from "react";

import { startCanvasScene } from "@/lib/canvas-scene";

/**
 * Contact backdrop: a square grid with a soft magnifying lens that follows the
 * pointer (or drifts around the center), plus a slight barrel bow at the edges.
 */
export function GridLens() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const lens = { x: -1, y: -1, strength: 0.75 };

    return startCanvasScene(canvas, {
      draw(context, { width, height, time, delta, palette, pointer }) {
        const centerX = width / 2;
        const centerY = height / 2;
        if (lens.x < 0) {
          lens.x = centerX;
          lens.y = centerY;
        }

        const follow = 1 - Math.exp(-delta * 4);
        const idleX = centerX + Math.sin(time * 0.37) * width * 0.12;
        const idleY = centerY + Math.cos(time * 0.29) * height * 0.08;
        lens.x += ((pointer.active ? pointer.x : idleX) - lens.x) * follow;
        lens.y += ((pointer.active ? pointer.y : idleY) - lens.y) * follow;
        lens.strength += ((pointer.active ? 1 : 0.75) - lens.strength) * follow;

        const cell = width < 640 ? 44 : 68;
        const sample = 10;
        const radius = Math.min(width, height) * 0.34 * (0.94 + 0.06 * Math.sin(time * 0.9));
        const push = 0.62 * lens.strength;
        const halfWidth = width / 2;
        const halfHeight = height / 2;

        const warp = (x: number, y: number): [number, number] => {
          const dx = x - lens.x;
          const dy = y - lens.y;
          const falloff = Math.exp(-(dx * dx + dy * dy) / (radius * radius)) * push;
          const edgeX = (x - centerX) / halfWidth;
          const edgeY = (y - centerY) / halfHeight;
          return [
            x + dx * falloff - (x - centerX) * 0.05 * edgeY * edgeY,
            y + dy * falloff - (y - centerY) * 0.05 * edgeX * edgeX,
          ];
        };

        context.clearRect(0, 0, width, height);
        context.strokeStyle = palette.ink;
        context.lineWidth = 1;
        context.beginPath();

        const startY = centerY - Math.ceil(centerY / cell) * cell;
        for (let y = startY; y <= height + cell; y += cell) {
          for (let x = -cell; x <= width + cell; x += sample) {
            const [px, py] = warp(x, y);
            if (x === -cell) context.moveTo(px, py);
            else context.lineTo(px, py);
          }
        }

        const startX = centerX - Math.ceil(centerX / cell) * cell;
        for (let x = startX; x <= width + cell; x += cell) {
          for (let y = -cell; y <= height + cell; y += sample) {
            const [px, py] = warp(x, y);
            if (y === -cell) context.moveTo(px, py);
            else context.lineTo(px, py);
          }
        }

        context.stroke();
      },
    });
  }, []);

  return <canvas aria-hidden="true" ref={canvasRef} tabIndex={-1} />;
}
