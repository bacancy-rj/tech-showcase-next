import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { OptimizedList } from '../optimized-list';

/**
 * Tests for OptimizedList component
 * Demonstrates: Component testing, user interactions, memoization
 */

const mockItems = [
  { id: 1, name: 'Item 1', description: 'Description 1' },
  { id: 2, name: 'Item 2', description: 'Description 2' },
  { id: 3, name: 'Test Item', description: 'Test Description' },
];

describe('OptimizedList', () => {
  it('should render all items initially', () => {
    render(<OptimizedList items={mockItems} />);

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
    expect(screen.getByText('Test Item')).toBeInTheDocument();
  });

  it('should display correct total count', () => {
    render(<OptimizedList items={mockItems} />);

    expect(screen.getByText(/Showing 3 items/i)).toBeInTheDocument();
  });

  it('should filter items based on search term', () => {
    render(<OptimizedList items={mockItems} />);

    const searchInput = screen.getByPlaceholderText('Search items...');
    fireEvent.change(searchInput, { target: { value: 'Test' } });

    expect(screen.getByText('Test Item')).toBeInTheDocument();
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Item 2')).not.toBeInTheDocument();
    expect(screen.getByText(/Showing 1 items/i)).toBeInTheDocument();
  });

  it('should be case-insensitive when filtering', () => {
    render(<OptimizedList items={mockItems} />);

    const searchInput = screen.getByPlaceholderText('Search items...');
    fireEvent.change(searchInput, { target: { value: 'test' } });

    expect(screen.getByText('Test Item')).toBeInTheDocument();
  });

  it('should handle item selection', () => {
    render(<OptimizedList items={mockItems} />);

    const firstItem = screen.getByText('Item 1').closest('.cursor-pointer');
    expect(firstItem).not.toHaveClass('ring-2');

    expect(firstItem).toBeTruthy();
    fireEvent.click(firstItem as Element);
    expect(firstItem).toHaveClass('ring-2');

    expect(screen.getByText(/1 selected/i)).toBeInTheDocument();
  });

  it('should switch selection between items', () => {
    render(<OptimizedList items={mockItems} />);

    const firstItem = screen.getByText('Item 1').closest('.cursor-pointer');
    const secondItem = screen.getByText('Item 2').closest('.cursor-pointer');

    expect(firstItem).toBeTruthy();
    expect(secondItem).toBeTruthy();
    
    // Select first item
    fireEvent.click(firstItem as Element);
    expect(firstItem).toHaveClass('ring-2');
    expect(secondItem).not.toHaveClass('ring-2');

    // Select second item
    fireEvent.click(secondItem as Element);
    expect(firstItem).not.toHaveClass('ring-2');
    expect(secondItem).toHaveClass('ring-2');
  });

  it('should show no results when search has no matches', () => {
    render(<OptimizedList items={mockItems} />);

    const searchInput = screen.getByPlaceholderText('Search items...');
    fireEvent.change(searchInput, { target: { value: 'NonexistentItem' } });

    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Item 2')).not.toBeInTheDocument();
    expect(screen.queryByText('Test Item')).not.toBeInTheDocument();
    expect(screen.getByText(/Showing 0 items/i)).toBeInTheDocument();
  });

  it('should handle empty items array', () => {
    render(<OptimizedList items={[]} />);

    expect(screen.getByText(/Showing 0 items/i)).toBeInTheDocument();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
});
