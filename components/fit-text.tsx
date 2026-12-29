"use client";

import { useEffect, useRef, type ReactNode } from "react";

type FitTextProps = {
  children: ReactNode;
  className?: string;
  /** Upper bound in pixels, so short words don't grow absurdly tall. */
  max?: number;
};

/**
 * Scales a single line of display type to exactly fill its parent's content
 * width. The CSS sets a vw-based size for the server render; this refines it
 * once fonts load and whenever the parent resizes.
 */
export function FitText({ children, className = "", max = 2000 }: FitTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const parent = element?.parentElement;
    if (!element || !parent) return;

    let frame = 0;

    const fit = () => {
      const styles = getComputedStyle(parent);
      const available =
        parent.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      if (available <= 0) return;

      element.style.fontSize = "100px";
      const natural = element.getBoundingClientRect().width;
      if (!natural) return;

      element.style.fontSize = `${Math.min(max, (100 * available * 0.995) / natural)}px`;
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };

    fit();
    document.fonts?.ready.then(fit).catch(() => {});
    const observer = new ResizeObserver(schedule);
    observer.observe(parent);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [max]);

  return (
    <span className={`fit-text ${className}`.trim()} ref={ref}>
      {children}
    </span>
  );
}
