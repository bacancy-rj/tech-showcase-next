import { useEffect, useRef } from 'react';

/**
 * Custom hook to track previous value
 * Demonstrates: useRef for persisting values without re-render
 * 
 * @param value - The value to track
 * @returns The previous value
 * 
 * @example
 * const [count, setCount] = useState(0);
 * const previousCount = usePrevious(count);
 * 
 * return <div>Current: {count}, Previous: {previousCount}</div>;
 */
export function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}
