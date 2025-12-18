'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useDebounce } from '@/hooks/useDebounce';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { usePrevious } from '@/hooks/usePrevious';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { ErrorBoundary } from '@/components/error-boundary';
import { OptimizedList } from '@/components/optimized-list';

/**
 * Advanced React Patterns Examples
 * Demonstrates custom hooks, error boundaries, and performance optimization
 */

// Component that will throw error for testing
function BuggyComponent({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error('Intentional error for testing Error Boundary!');
  }
  return <div className='text-green-600 font-semibold'>Component is working correctly ✓</div>;
}

// Debounce example
function DebounceExample() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);

  return (
    <Card>
      <CardHeader>
        <h3 className='text-xl font-bold'>useDebounce Hook</h3>
        <p className='text-sm text-muted-foreground'>
          Type to see debouncing in action (500ms delay)
        </p>
      </CardHeader>
      <CardContent className='space-y-3'>
        <input
          type='text'
          placeholder='Type something...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700'
        />
        <div className='space-y-1'>
          <p className='text-sm'>
            <span className='font-semibold'>Immediate value:</span> {searchTerm || '(empty)'}
          </p>
          <p className='text-sm'>
            <span className='font-semibold'>Debounced value:</span> {debouncedSearch || '(empty)'}
          </p>
          <p className='text-xs text-muted-foreground'>
            💡 The debounced value updates 500ms after you stop typing
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// LocalStorage example
function LocalStorageExample() {
  const [name, setName, removeName] = useLocalStorage<string>('userName', '');

  return (
    <Card>
      <CardHeader>
        <h3 className='text-xl font-bold'>useLocalStorage Hook</h3>
        <p className='text-sm text-muted-foreground'>
          Value persists across page refreshes
        </p>
      </CardHeader>
      <CardContent className='space-y-3'>
        <input
          type='text'
          placeholder='Enter your name'
          value={name}
          onChange={(e) => setName(e.target.value)}
          className='w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700'
        />
        <div className='flex gap-2'>
          <Button onClick={removeName} variant='outline' size='sm'>
            Clear Storage
          </Button>
        </div>
        {name && (
          <p className='text-sm'>
            <span className='font-semibold'>Stored name:</span> {name}
          </p>
        )}
        <p className='text-xs text-muted-foreground'>
          💡 Try refreshing the page - your input will persist!
        </p>
      </CardContent>
    </Card>
  );
}

// Previous value example
function PreviousValueExample() {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <Card>
      <CardHeader>
        <h3 className='text-xl font-bold'>usePrevious Hook</h3>
        <p className='text-sm text-muted-foreground'>
          Track previous value without causing re-render
        </p>
      </CardHeader>
      <CardContent className='space-y-3'>
        <div className='flex gap-4 items-center'>
          <Button onClick={() => setCount((c) => c + 1)}>Increment</Button>
          <Button onClick={() => setCount((c) => c - 1)} variant='outline'>
            Decrement
          </Button>
        </div>
        <div className='space-y-1'>
          <p className='text-sm'>
            <span className='font-semibold'>Current count:</span> {count}
          </p>
          <p className='text-sm'>
            <span className='font-semibold'>Previous count:</span> {previousCount ?? 'undefined'}
          </p>
          <p className='text-xs text-muted-foreground'>
            💡 useRef persists values between renders without triggering re-render
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// Intersection Observer example
function IntersectionObserverExample() {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.5 });

  return (
    <Card>
      <CardHeader>
        <h3 className='text-xl font-bold'>useIntersectionObserver Hook</h3>
        <p className='text-sm text-muted-foreground'>
          Scroll down to see the element enter viewport
        </p>
      </CardHeader>
      <CardContent className='space-y-3'>
        <div className='h-64 overflow-y-auto border rounded-lg p-4 dark:border-gray-700'>
          <div className='h-96 flex items-end justify-center pb-8'>
            <p className='text-sm text-muted-foreground'>Scroll down ↓</p>
          </div>
          <div
            ref={ref}
            className={`p-8 rounded-lg text-center font-semibold transition-all ${
              isIntersecting
                ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
            }`}
          >
            {isIntersecting ? '✓ Element is visible!' : 'Element is not visible'}
          </div>
          <div className='h-96'></div>
        </div>
        <p className='text-xs text-muted-foreground'>
          💡 Use case: Infinite scroll, lazy loading, analytics
        </p>
      </CardContent>
    </Card>
  );
}

// Error boundary example
function ErrorBoundaryExample() {
  const [shouldThrow, setShouldThrow] = useState(false);

  return (
    <Card>
      <CardHeader>
        <h3 className='text-xl font-bold'>Error Boundary</h3>
        <p className='text-sm text-muted-foreground'>
          Gracefully handle component errors
        </p>
      </CardHeader>
      <CardContent className='space-y-3'>
        <Button onClick={() => setShouldThrow(!shouldThrow)} variant='destructive'>
          {shouldThrow ? 'Reset' : 'Throw Error'}
        </Button>

        <ErrorBoundary>
          <div className='p-4 border rounded-lg dark:border-gray-700'>
            <BuggyComponent shouldThrow={shouldThrow} />
          </div>
        </ErrorBoundary>

        <p className='text-xs text-muted-foreground'>
          💡 Error boundaries catch errors in child components and show fallback UI
        </p>
      </CardContent>
    </Card>
  );
}

// Performance optimization example
function PerformanceExample() {
  const sampleItems = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`,
    description: `Description for item ${i + 1}`,
  }));

  return (
    <Card>
      <CardHeader>
        <h3 className='text-xl font-bold'>Performance Optimization</h3>
        <p className='text-sm text-muted-foreground'>
          React.memo, useCallback, useMemo in action
        </p>
      </CardHeader>
      <CardContent className='space-y-3'>
        <OptimizedList items={sampleItems} />
        <p className='text-xs text-muted-foreground'>
          💡 Open DevTools console to see optimization logs. Try searching and selecting items.
        </p>
      </CardContent>
    </Card>
  );
}

// Main page
export default function ExamplesPage() {
  return (
    <div className='space-y-8'>
      <div>
        <h1 className='text-3xl font-bold mb-2'>Advanced React Patterns</h1>
        <p className='text-muted-foreground'>
          Practical examples of custom hooks, error boundaries, and performance optimization
          techniques commonly discussed in senior React interviews.
        </p>
      </div>

      <div className='grid gap-6'>
        <DebounceExample />
        <LocalStorageExample />
        <PreviousValueExample />
        <IntersectionObserverExample />
        <ErrorBoundaryExample />
        <PerformanceExample />
      </div>

      <Card className='bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'>
        <CardContent className='p-6'>
          <h3 className='font-semibold mb-2'>💡 Interview Tips</h3>
          <ul className='text-sm space-y-1 list-disc list-inside text-muted-foreground'>
            <li>Explain the "why" behind each pattern, not just the "how"</li>
            <li>Discuss when NOT to use optimizations (premature optimization)</li>
            <li>Know the trade-offs of different approaches</li>
            <li>Consider edge cases and error handling</li>
            <li>Think about accessibility and user experience</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
