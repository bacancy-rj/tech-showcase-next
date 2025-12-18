# React Coding Challenges - Interview Prep

Common coding challenges asked in React interviews, with solutions and explanations.

---

## 1. Implement Custom Hooks

### Challenge: useDebounce Hook
**Difficulty:** Medium

Create a custom hook that debounces a value.

**Solution:** See `/src/hooks/useDebounce.ts`

**Key Points:**
- Understanding of hooks lifecycle
- Cleanup functions to prevent memory leaks
- setTimeout/clearTimeout
- Generic TypeScript types

---

### Challenge: useLocalStorage Hook
**Difficulty:** Medium

Create a hook that syncs state with localStorage.

**Solution:** See `/src/hooks/useLocalStorage.ts`

**Key Points:**
- SSR considerations (window object)
- Error handling (storage quota, JSON parsing)
- Storage events for cross-tab sync
- TypeScript generics

---

### Challenge: usePrevious Hook
**Difficulty:** Easy

Track the previous value of a state or prop.

**Solution:** See `/src/hooks/usePrevious.ts`

**Key Points:**
- useRef for persisting values without re-render
- Understanding of render cycles
- When to update ref (useEffect)

---

### Challenge: useFetch Hook
**Difficulty:** Medium

Create a data fetching hook with loading and error states.

**Solution:** See `/src/hooks/useFetch.ts`

**Key Points:**
- Async operations in useEffect
- AbortController for cleanup
- Loading and error state management
- When to use libraries (React Query, SWR) instead

---

## 2. Component Challenges

### Challenge: Implement Infinite Scroll
**Difficulty:** Hard

Create a component that loads more data as user scrolls.

**Approach:**
1. Use IntersectionObserver API
2. Detect when sentinel element enters viewport
3. Trigger data fetch
4. Handle loading/error states

**Solution Pattern:**
```typescript
function InfiniteScroll() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [ref, isIntersecting] = useIntersectionObserver();

  useEffect(() => {
    if (isIntersecting && hasMore) {
      loadMore();
    }
  }, [isIntersecting, hasMore]);

  async function loadMore() {
    const newItems = await fetchItems(page);
    setItems(prev => [...prev, ...newItems]);
    setPage(prev => prev + 1);
    setHasMore(newItems.length > 0);
  }

  return (
    <>
      {items.map(item => <Item key={item.id} {...item} />)}
      {hasMore && <div ref={ref}>Loading...</div>}
    </>
  );
}
```

**Key Points:**
- IntersectionObserver API
- Pagination logic
- Preventing duplicate requests
- Cleanup on unmount

---

### Challenge: Autocomplete/Search with Debouncing
**Difficulty:** Medium

Build a search input with API calls debounced.

**Solution Pattern:**
```typescript
function Autocomplete() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) {
      searchAPI(debouncedQuery).then(setResults);
    }
  }, [debouncedQuery]);

  return (
    <div>
      <input 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {results.map(result => (
          <li key={result.id}>{result.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

**Key Points:**
- Debouncing user input
- Canceling previous requests
- Handling race conditions
- Keyboard navigation (bonus)

---

### Challenge: Modal with Focus Trap
**Difficulty:** Medium

Create an accessible modal that traps focus.

**Key Requirements:**
- Focus first focusable element when opened
- Trap focus inside modal (Tab, Shift+Tab)
- Close on Escape key
- Restore focus on close
- Prevent body scroll
- ARIA attributes

**Key Points:**
- Portal (ReactDOM.createPortal)
- Keyboard event handling
- Focus management
- Accessibility (ARIA roles, labels)
- Body scroll lock

---

### Challenge: Data Table with Sorting and Filtering
**Difficulty:** Hard

Build a table component with sort, filter, pagination.

**Key Features:**
- Column sorting (asc/desc)
- Search/filter rows
- Pagination
- Row selection
- Responsive design

**Key Points:**
- State management complexity
- Performance with large datasets (virtualization)
- Memoization for expensive operations
- URL state sync for shareability
- Libraries: TanStack Table

---

## 3. Performance Optimization

### Challenge: Optimize a Slow List
**Difficulty:** Medium

Given a slow-rendering list, optimize it.

**Optimization Techniques:**
1. **React.memo** - Prevent unnecessary re-renders
2. **useCallback** - Memoize callbacks passed to children
3. **useMemo** - Memoize expensive calculations
4. **Virtualization** - Only render visible items
5. **Key optimization** - Stable keys for list items

**Solution:** See `/src/components/optimized-list.tsx`

**Key Points:**
- Identifying bottlenecks (React DevTools Profiler)
- When NOT to optimize (premature optimization)
- Trade-offs of each technique
- Measuring impact

---

### Challenge: Prevent Unnecessary API Calls
**Difficulty:** Medium

Component makes API call on every render.

**Solutions:**
1. Move fetch to useEffect with proper dependencies
2. Use React Query/SWR for caching
3. Memoize fetch function
4. Debounce/throttle if user-triggered

---

## 4. State Management

### Challenge: Implement a Todo App with Context API
**Difficulty:** Medium

Build a todo app using Context + useReducer.

**Requirements:**
- Add/remove/toggle todos
- Filter (all/active/completed)
- Persist to localStorage
- TypeScript types

**Solution Pattern:**
See `/src/contexts/theme-context.tsx` for similar pattern.

**Key Points:**
- Context API + useReducer pattern
- Action types and reducer logic
- Custom hooks for context consumption
- Performance considerations

---

### Challenge: Shopping Cart State Management
**Difficulty:** Medium

Implement shopping cart with:
- Add to cart
- Update quantity
- Remove item
- Calculate total
- Persist state

---

## 5. Async & Data Fetching

### Challenge: Handle Race Conditions
**Difficulty:** Hard

User types fast, multiple API calls fire. Handle race condition.

**Solution:**
```typescript
function SearchComponent() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    const abortController = new AbortController();
    
    async function fetchData() {
      try {
        const response = await fetch(
          `/api/search?q=${query}`,
          { signal: abortController.signal }
        );
        const data = await response.json();
        setResults(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error(error);
        }
      }
    }
    
    if (query) fetchData();
    
    return () => abortController.abort();
  }, [query]);

  return (/* UI */);
}
```

**Key Points:**
- AbortController for canceling requests
- Cleanup in useEffect
- Error handling
- Alternative: React Query handles this automatically

---

### Challenge: Parallel Data Fetching
**Difficulty:** Medium

Fetch multiple resources in parallel and show loading state.

**Solution:**
```typescript
function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [users, posts, comments] = await Promise.all([
          fetch('/api/users').then(r => r.json()),
          fetch('/api/posts').then(r => r.json()),
          fetch('/api/comments').then(r => r.json()),
        ]);
        setData({ users, posts, comments });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchAll();
  }, []);

  if (loading) return <Loading />;
  return (/* Render data */);
}
```

---

## 6. Forms & Validation

### Challenge: Multi-Step Form
**Difficulty:** Hard

Build a wizard-style form with:
- Multiple steps
- Validation per step
- Progress indicator
- Navigation (next/prev/jump to step)
- Data persistence

**Key Points:**
- State management across steps
- Validation timing
- URL sync for deep linking
- Animations between steps

---

### Challenge: Dynamic Form Fields
**Difficulty:** Medium

Add/remove form fields dynamically.

**Solution Pattern:**
```typescript
function DynamicForm() {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items'
  });

  return (
    <form>
      {fields.map((field, index) => (
        <div key={field.id}>
          <input {...register(`items.${index}.name`)} />
          <button onClick={() => remove(index)}>Remove</button>
        </div>
      ))}
      <button onClick={() => append({ name: '' })}>Add</button>
    </form>
  );
}
```

**Key Points:**
- React Hook Form useFieldArray
- Proper keys for list items
- Validation for dynamic fields

---

## 7. Accessibility (a11y)

### Challenge: Make Component Keyboard Accessible
**Difficulty:** Medium

Given a custom dropdown, make it keyboard accessible.

**Requirements:**
- Tab to focus
- Enter/Space to open
- Arrow keys to navigate
- Escape to close
- Screen reader support (ARIA)

**Key Points:**
- Keyboard event handling
- Focus management
- ARIA attributes (role, aria-expanded, aria-selected)
- Semantic HTML when possible

---

## 8. Testing Challenges

### Challenge: Write Tests for Custom Hook
**Difficulty:** Medium

Test a custom hook with async operations.

**Solution:** See `/src/hooks/__tests__/*.test.ts`

**Key Points:**
- renderHook from @testing-library/react
- act() for state updates
- waitFor for async operations
- Mocking timers/localStorage/fetch

---

### Challenge: Test Component with User Interactions
**Difficulty:** Medium

Test a form component with validation.

**Key Points:**
- fireEvent vs userEvent (prefer userEvent)
- Query by accessibility roles
- Testing error states
- Async validation testing

---

## 9. Advanced Patterns

### Challenge: Implement Compound Components
**Difficulty:** Hard

Create a compound component API (like Select component).

**Example:**
```typescript
<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

**Key Points:**
- Context for sharing state between components
- Composition pattern
- Flexible API design
- TypeScript challenges

---

### Challenge: Higher-Order Component (HOC)
**Difficulty:** Medium

Create a withAuth HOC that redirects if not authenticated.

**Solution Pattern:**
```typescript
function withAuth<P extends object>(
  Component: React.ComponentType<P>
) {
  return function AuthenticatedComponent(props: P) {
    const { user, loading } = useAuth();
    
    if (loading) return <Loading />;
    if (!user) return <Navigate to="/login" />;
    
    return <Component {...props} />;
  };
}

// Usage
const ProtectedPage = withAuth(Dashboard);
```

**Key Points:**
- TypeScript generics with HOCs
- Props forwarding
- displayName for debugging
- When to use HOC vs hooks

---

## 10. Real-World Scenarios

### Challenge: Implement Optimistic Updates
**Difficulty:** Hard

Update UI immediately, rollback if API fails.

**Solution Pattern:**
```typescript
function TodoList() {
  const [todos, setTodos] = useState([]);

  async function toggleTodo(id: number) {
    // Optimistic update
    const previousTodos = [...todos];
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));

    try {
      await api.toggleTodo(id);
    } catch (error) {
      // Rollback on error
      setTodos(previousTodos);
      toast.error('Failed to update todo');
    }
  }

  return (/* UI */);
}
```

**Key Points:**
- User experience (immediate feedback)
- Error handling and rollback
- React Query's useMutation handles this automatically

---

### Challenge: Implement Real-Time Updates (WebSocket)
**Difficulty:** Hard

Connect to WebSocket and update UI in real-time.

**Key Points:**
- WebSocket connection management
- Cleanup on unmount
- Reconnection logic
- Optimistic updates + server sync
- Libraries: Socket.io, Pusher

---

## Tips for Coding Interviews

1. **Clarify Requirements**
   - Ask about edge cases
   - Confirm expected behavior
   - Understand constraints (browser support, performance)

2. **Think Out Loud**
   - Explain your approach before coding
   - Discuss trade-offs
   - Mention alternative solutions

3. **Start Simple**
   - Get basic solution working first
   - Add optimizations and features incrementally
   - Test as you go

4. **Consider Edge Cases**
   - Empty states
   - Error states
   - Loading states
   - Large datasets
   - Slow networks

5. **Write Clean Code**
   - Meaningful variable names
   - Extract reusable logic
   - Add comments for complex logic
   - Consistent code style

6. **Discuss Testing**
   - Even if not writing tests, explain how you'd test
   - Unit tests vs integration tests
   - Critical paths to test

7. **Know Your Tools**
   - When to use built-in hooks vs libraries
   - Performance tools (React DevTools, Chrome DevTools)
   - Common libraries (React Query, React Hook Form, etc.)

8. **Be Ready to Explain**
   - Why React over other frameworks
   - Virtual DOM and reconciliation
   - Hooks rules and reasons
   - Performance optimization strategies

---

## Resources for Practice

- **LeetCode Frontend**: frontend.nico.sh
- **Frontend Mentor**: frontendmentor.io (UI challenges)
- **React Coding Challenges**: github.com/alexgurr/react-coding-challenges
- **GreatFrontEnd**: greatfrontend.com (System design + coding)
- **Big-O Cheat Sheet**: bigocheatsheet.com (Algorithm complexity)

---

## Common Mistakes to Avoid

1. ❌ Not handling loading and error states
2. ❌ Missing cleanup in useEffect
3. ❌ Using wrong dependency array
4. ❌ Mutating state directly
5. ❌ Using index as key in dynamic lists
6. ❌ Not considering accessibility
7. ❌ Over-optimization (premature optimization)
8. ❌ Not validating props (TypeScript helps!)
9. ❌ Forgetting error boundaries
10. ❌ Not testing edge cases

---

## Good Practices to Follow

1. ✅ Use TypeScript for type safety
2. ✅ Handle all possible states (loading, error, empty, success)
3. ✅ Write semantic HTML
4. ✅ Add proper ARIA attributes
5. ✅ Memoize expensive operations
6. ✅ Use proper keys for lists
7. ✅ Clean up side effects
8. ✅ Follow naming conventions
9. ✅ Extract reusable logic to custom hooks
10. ✅ Write tests for critical functionality

Good luck with your interviews! 🚀
