'use client';

import React, { memo, useCallback, useMemo } from 'react';
import { Card, CardContent } from './ui/card';

/**
 * Optimized List Component
 * Demonstrates: React.memo, useCallback, useMemo for performance
 * 
 * Interview talking points:
 * 1. React.memo prevents re-renders if props haven't changed
 * 2. useCallback memoizes function references
 * 3. useMemo memoizes computed values
 * 4. Custom comparison function for memo
 */

interface Item {
  id: number;
  name: string;
  description: string;
}

interface ListItemProps {
  item: Item;
  onSelect: (_id: number) => void;
  isSelected: boolean;
}

/**
 * Memoized List Item
 * Only re-renders if props actually change
 */
const ListItem = memo<ListItemProps>(
  ({ item, onSelect, isSelected }) => {
    console.log(`Rendering ListItem ${item.id}`); // Shows memo working

    return (
      <Card
        className={`cursor-pointer transition-all hover:shadow-md ${
          isSelected ? 'ring-2 ring-primary' : ''
        }`}
        onClick={() => onSelect(item.id)}
      >
        <CardContent className='p-4'>
          <h3 className='font-semibold'>{item.name}</h3>
          <p className='text-sm text-muted-foreground'>{item.description}</p>
        </CardContent>
      </Card>
    );
  },
  // Custom comparison function (optional)
  // Return true if props are equal (skip re-render)
  (_prevProps, _nextProps) => {
    const itemIdMatches = _prevProps.item.id === _nextProps.item.id;
    const selectionMatches = _prevProps.isSelected === _nextProps.isSelected;
    return itemIdMatches && selectionMatches;
  }
);

ListItem.displayName = 'ListItem';

interface OptimizedListProps {
  items: Item[];
}

/**
 * Parent component demonstrating optimization patterns
 */
export function OptimizedList({ items }: OptimizedListProps) {
  const [selectedId, setSelectedId] = React.useState<number | null>(null);
  const [searchTerm, setSearchTerm] = React.useState('');

  /**
   * useCallback: Memoize callback to prevent ListItem re-renders
   * Dependencies: only recreate if setSelectedId changes (never in this case)
   */
  const handleSelect = useCallback((id: number) => {
    setSelectedId(id);
  }, []);

  /**
   * useMemo: Expensive computation only runs when dependencies change
   * Without useMemo, this would run on every render
   */
  const filteredItems = useMemo(() => {
    console.log('Computing filtered items...'); // Shows memoization working
    return items.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [items, searchTerm]);

  /**
   * useMemo: Compute statistics from filtered items
   */
  const stats = useMemo(() => {
    return {
      total: filteredItems.length,
      selected: selectedId !== null,
    };
  }, [filteredItems.length, selectedId]);

  return (
    <div className='space-y-4'>
      <div className='flex gap-4 items-center'>
        <input
          type='text'
          placeholder='Search items...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='flex-1 px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700'
        />
        <div className='text-sm text-muted-foreground'>
          Showing {stats.total} items
          {stats.selected && ' • 1 selected'}
        </div>
      </div>

      <div className='grid gap-4'>
        {filteredItems.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            onSelect={handleSelect}
            isSelected={selectedId === item.id}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Interview Discussion Points:
 * 
 * 1. When to use React.memo:
 *    - Pure components with expensive renders
 *    - Components that receive same props frequently
 *    - Don't overuse - adds overhead
 * 
 * 2. When to use useCallback:
 *    - Passing callbacks to memoized child components
 *    - Dependencies in other hooks
 *    - Expensive function creation
 * 
 * 3. When to use useMemo:
 *    - Expensive calculations
 *    - Referential equality matters (e.g., dependency in useEffect)
 *    - Creating objects/arrays passed to memoized children
 * 
 * 4. Common mistakes:
 *    - Over-optimization (premature optimization)
 *    - Wrong dependencies array
 *    - Memoizing cheap operations (adds overhead)
 * 
 * 5. How to measure:
 *    - React DevTools Profiler
 *    - Console logs (like in this example)
 *    - Chrome Performance tab
 */
