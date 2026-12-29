import { readPalette, subscribeTheme } from "@/lib/theme";

export type ScenePointer = { x: number; y: number; active: boolean };

export type SceneFrame = {
  width: number;
  height: number;
  /** Seconds of animated time; frozen when motion is reduced or the scene is off screen. */
  time: number;
  /** Seconds since the previous animated frame; 0 for a static redraw. */
  delta: number;
  palette: { field: string; ink: string };
  pointer: ScenePointer;
};

type SceneOptions = {
  draw: (context: CanvasRenderingContext2D, frame: SceneFrame) => void;
};

/**
 * Runs a 2D canvas that fills its parent element. Handles device pixel ratio,
 * resizing, theme changes, pointer tracking (mouse and pen only), and pauses
 * while off screen, in a background tab, or when reduced motion is requested;
 * in those cases it still draws a single static frame.
 */
export function startCanvasScene(canvas: HTMLCanvasElement, { draw }: SceneOptions) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const host = canvas.parentElement ?? canvas;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer: ScenePointer = { x: 0, y: 0, active: false };

  let palette = readPalette(canvas);
  let width = 1;
  let height = 1;
  let time = 0;
  let lastNow = 0;
  let frameId = 0;
  let running = false;
  let inView = false;

  const render = (delta: number) => {
    draw(context, { width, height, time, delta, palette, pointer });
  };

  const tick = (now: number) => {
    const delta = lastNow ? Math.min((now - lastNow) / 1000, 0.05) : 1 / 60;
    lastNow = now;
    time += delta;
    render(delta);
    frameId = requestAnimationFrame(tick);
  };

  const sync = () => {
    const shouldRun = inView && !document.hidden && !reducedMotion.matches;
    if (shouldRun === running) return;
    running = shouldRun;
    cancelAnimationFrame(frameId);
    if (running) {
      lastNow = 0;
      frameId = requestAnimationFrame(tick);
    } else {
      render(0);
    }
  };

  const resize = () => {
    const bounds = host.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    render(0);
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const bounds = host.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.active = true;
  };

  const handlePointerLeave = () => {
    pointer.active = false;
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      sync();
    },
    { rootMargin: "120px 0px" },
  );
  intersectionObserver.observe(host);

  const unsubscribeTheme = subscribeTheme(() => {
    palette = readPalette(canvas);
    render(0);
  });

  document.addEventListener("visibilitychange", sync);
  reducedMotion.addEventListener("change", sync);
  host.addEventListener("pointermove", handlePointerMove, { passive: true });
  host.addEventListener("pointerleave", handlePointerLeave);

  resize();

  return () => {
    cancelAnimationFrame(frameId);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    unsubscribeTheme();
    document.removeEventListener("visibilitychange", sync);
    reducedMotion.removeEventListener("change", sync);
    host.removeEventListener("pointermove", handlePointerMove);
    host.removeEventListener("pointerleave", handlePointerLeave);
  };
}

/** Deterministic 0–1 pseudo-random value, so server and client agree. */
export function hash01(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}
