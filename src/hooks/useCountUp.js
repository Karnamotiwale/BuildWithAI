import { useState, useEffect } from 'react';

/**
 * useCountUp
 * Animates a number from 0 to `target` when `trigger` becomes true.
 *
 * @param {number} target - The final number to count up to
 * @param {boolean} trigger - Start the animation when this is true
 * @returns {number} current count value
 *
 * Usage:
 *   const count = useCountUp(14, isVisible);
 */
export function useCountUp(target, trigger) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let current = 0;
    const step = Math.ceil(target / 40);

    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, [trigger, target]);

  return count;
}
