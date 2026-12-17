import { useEffect, useRef, useState } from 'react';

/**
 * Adds the `.is-visible` class once an element enters the viewport.
 * Pairs with the `.reveal` / `.reveal-blur` utility classes in index.css.
 */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

/**
 * Counts a numeric value up from 0 once visible.
 * Supports formatted strings like "+500,000", "+10,000,000", "4 Operational Hubs", "100% In-House".
 */
export function useCountUp(target, isVisible, duration = 1300) {
  const str = String(target ?? '');
  const match = str.match(/^([^0-9]*)([0-9][0-9,]*)([\s\S]*)$/);
  const hasNumber = Boolean(match);
  const prefix = match ? match[1] : '';
  const rawDigits = match ? match[2] : '';
  const suffix = match ? match[3] : '';
  const usesCommas = rawDigits.includes(',');
  const numeric = hasNumber ? parseInt(rawDigits.replace(/,/g, ''), 10) : NaN;

  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isVisible || !hasNumber || isNaN(numeric)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(numeric);
      return;
    }
    let start = null;
    let frameId = null;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const step = (ts) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.round(ease(progress) * numeric));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [isVisible, hasNumber, numeric, duration]);

  if (!hasNumber || isNaN(numeric)) return target;
  const formatted = usesCommas ? value.toLocaleString('en-US') : String(value);
  return `${prefix}${formatted}${suffix}`;
}
