import { useState, useEffect } from 'react';

/**
 * useDebounce hook
 * Delays updating the returned value until `delay` milliseconds have passed
 * since the last change. Ideal for search inputs to prevent excessive recalculations.
 */
export function useDebounce<T>(value: T, delay: number = 250): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
