import { renderHook } from '@testing-library/react';
import { usePrevious } from '../usePrevious';

/**
 * Tests for usePrevious hook
 * Demonstrates: useRef testing, value persistence
 */

describe('usePrevious', () => {
  it('should return undefined on initial render', () => {
    const { result } = renderHook(() => usePrevious('initial'));
    
    expect(result.current).toBeUndefined();
  });

  it('should return previous value after update', () => {
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: 'first' },
    });

    expect(result.current).toBeUndefined();

    rerender({ value: 'second' });
    expect(result.current).toBe('first');

    rerender({ value: 'third' });
    expect(result.current).toBe('second');
  });

  it('should work with numbers', () => {
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: 1 },
    });

    expect(result.current).toBeUndefined();

    rerender({ value: 2 });
    expect(result.current).toBe(1);

    rerender({ value: 3 });
    expect(result.current).toBe(2);
  });

  it('should work with objects', () => {
    const obj1 = { count: 1 };
    const obj2 = { count: 2 };
    const obj3 = { count: 3 };

    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: obj1 },
    });

    expect(result.current).toBeUndefined();

    rerender({ value: obj2 });
    expect(result.current).toBe(obj1);

    rerender({ value: obj3 });
    expect(result.current).toBe(obj2);
  });

  it('should maintain reference equality', () => {
    const obj = { value: 'test' };
    
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: obj },
    });

    const newObj = { value: 'test2' };
    rerender({ value: newObj });

    expect(result.current).toBe(obj); // Same reference
    expect(result.current).not.toBe(newObj);
  });
});
