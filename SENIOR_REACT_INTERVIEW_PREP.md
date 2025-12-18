# Senior ReactJS Developer Interview Preparation Guide

## Table of Contents
1. [Core React Concepts](#core-react-concepts)
2. [Advanced Patterns](#advanced-patterns)
3. [Performance Optimization](#performance-optimization)
4. [State Management](#state-management)
5. [Testing](#testing)
6. [Next.js Specific](#nextjs-specific)
7. [TypeScript with React](#typescript-with-react)
8. [Common Interview Questions](#common-interview-questions)

---

## Core React Concepts

### 1. Component Lifecycle & Hooks

#### useState
- Manages local component state
- Triggers re-render when state changes
- State updates are batched in React 18+

```typescript
const [count, setCount] = useState(0);
// Functional update when depending on previous state
setCount(prev => prev + 1);
```

#### useEffect
- Side effects (API calls, subscriptions, DOM manipulation)
- Dependency array controls when effect runs
- Cleanup function prevents memory leaks

```typescript
useEffect(() => {
  const subscription = api.subscribe();
  return () => subscription.unsubscribe(); // Cleanup
}, [dependencies]);
```

#### useCallback & useMemo
- **useCallback**: Memoizes function references
- **useMemo**: Memoizes computed values
- Prevents unnecessary re-renders of child components

```typescript
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);

const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
```

#### useRef
- Persists values between renders without causing re-render
- Access DOM elements imperatively
- Store mutable values

```typescript
const inputRef = useRef<HTMLInputElement>(null);
const previousValue = useRef(value);
```

#### useContext
- Access context values without prop drilling
- Provider pattern for global state

```typescript
const theme = useContext(ThemeContext);
```

#### Custom Hooks
- Reusable logic extraction
- Must start with "use"
- Can use other hooks inside

---

## Advanced Patterns

### 1. Server Components vs Client Components (Next.js 13+)

**Server Components (Default in App Router)**
- Run on server only
- Can access backend resources directly
- Reduce client bundle size
- No useState, useEffect, or browser APIs

**Client Components**
- Interactive components requiring browser APIs
- Mark with `'use client'` directive
- Can use hooks and event handlers

### 2. Compound Components
Pattern where components work together sharing implicit state:

```typescript
<Select>
  <Select.Trigger>Select option</Select.Trigger>
  <Select.Options>
    <Select.Option value="1">Option 1</Select.Option>
  </Select.Options>
</Select>
```

### 3. Render Props
Pass a function as children/prop to share code:

```typescript
<DataProvider render={(data) => <Display data={data} />} />
```

### 4. Higher-Order Components (HOC)
Function that takes a component and returns enhanced component:

```typescript
const withAuth = (Component) => {
  return (props) => {
    const { user } = useAuth();
    return user ? <Component {...props} /> : <Login />;
  };
};
```

### 5. Error Boundaries
Catch JavaScript errors in component tree:

```typescript
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    logError(error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) return <ErrorFallback />;
    return this.props.children;
  }
}
```

### 6. Portal
Render children outside parent DOM hierarchy:

```typescript
ReactDOM.createPortal(children, document.getElementById('modal-root'));
```

---

## Performance Optimization

### 1. React.memo
Prevents re-renders if props haven't changed:

```typescript
const MemoizedComponent = React.memo(MyComponent, (prevProps, nextProps) => {
  // Return true if props are equal (skip re-render)
  return prevProps.id === nextProps.id;
});
```

### 2. Code Splitting & Lazy Loading

```typescript
const LazyComponent = lazy(() => import('./HeavyComponent'));

<Suspense fallback={<Loading />}>
  <LazyComponent />
</Suspense>
```

### 3. Virtualization
Render only visible items in large lists (react-window, react-virtualized)

### 4. Debouncing & Throttling
Control frequency of expensive operations:

```typescript
const debouncedSearch = useMemo(
  () => debounce((term) => search(term), 300),
  []
);
```

### 5. Image Optimization
- Use Next.js Image component
- Lazy loading with Intersection Observer
- WebP format with fallbacks

### 6. Bundle Optimization
- Tree shaking
- Dynamic imports
- Analyze bundle with webpack-bundle-analyzer

---

## State Management

### 1. Context API
Built-in state management for small to medium apps:

```typescript
const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
};
```

### 2. useReducer
Complex state logic with multiple sub-values:

```typescript
const [state, dispatch] = useReducer(reducer, initialState);

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT': return { count: state.count + 1 };
    default: throw new Error();
  }
}
```

### 3. Third-Party Solutions
- **Zustand**: Lightweight, simple API
- **Redux Toolkit**: Enterprise-scale apps
- **Jotai**: Atomic state management
- **Recoil**: Facebook's atomic state library

### 4. Server State vs Client State
- **Server State**: TanStack Query (React Query), SWR
- **Client State**: Context API, Zustand
- Don't mix concerns

---

## Testing

### 1. Testing Library Best Practices
- Query by accessible roles, labels
- Avoid implementation details
- Test user behavior, not internals

```typescript
// Good
const button = screen.getByRole('button', { name: /submit/i });

// Bad
const button = container.querySelector('.submit-btn');
```

### 2. Testing Async Code

```typescript
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument();
});
```

### 3. Mocking
- Mock API calls with MSW (Mock Service Worker)
- Mock modules with jest.mock()
- Mock context providers in tests

### 4. Test Coverage
- Unit tests for utilities and hooks
- Integration tests for component interactions
- E2E tests for critical user flows (Playwright, Cypress)

---

## Next.js Specific

### 1. Data Fetching Strategies

**Server Components (Recommended)**
```typescript
async function Page() {
  const data = await fetch('...', { next: { revalidate: 3600 } });
  return <div>{data}</div>;
}
```

**Client-Side with SWR/React Query**
```typescript
const { data } = useSWR('/api/user', fetcher);
```

### 2. Caching Strategies
- `force-cache`: Cache indefinitely (default)
- `no-store`: No caching, always fresh
- `revalidate`: ISR (Incremental Static Regeneration)

### 3. Routing
- App Router (new): File-system based with server components
- Pages Router (legacy): Client-side routing
- Parallel routes, intercepting routes
- Route groups for organization

### 4. Metadata & SEO
```typescript
export const metadata: Metadata = {
  title: 'Page Title',
  description: 'Description',
  openGraph: { ... }
};
```

### 5. Middleware
Run code before request completion (auth, redirects, rewrites)

### 6. API Routes
Serverless functions for backend logic

---

## TypeScript with React

### 1. Component Props Typing

```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary';
  onClick: () => void;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant, onClick, children }) => {
  // ...
};
```

### 2. Hooks Typing

```typescript
const [user, setUser] = useState<User | null>(null);
const inputRef = useRef<HTMLInputElement>(null);
```

### 3. Generic Components

```typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return <>{items.map(renderItem)}</>;
}
```

### 4. Event Handlers

```typescript
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.preventDefault();
};
```

---

## Common Interview Questions

### Conceptual Questions

1. **What is Virtual DOM and how does React use it?**
   - Lightweight copy of actual DOM
   - React compares Virtual DOM snapshots (diffing)
   - Only real DOM nodes that changed are updated (reconciliation)

2. **Explain React Fiber architecture**
   - Reimplementation of React's core algorithm
   - Enables incremental rendering
   - Breaks rendering work into chunks
   - Can pause/resume work, prioritize updates

3. **What are keys in React and why are they important?**
   - Help React identify which items changed/added/removed
   - Should be stable, unique identifiers
   - Using index as key can cause issues with reordering

4. **Controlled vs Uncontrolled components**
   - **Controlled**: React state is source of truth
   - **Uncontrolled**: DOM is source of truth, use refs

5. **useEffect vs useLayoutEffect**
   - **useEffect**: Runs after paint (non-blocking)
   - **useLayoutEffect**: Runs before paint (blocking), for DOM measurements

6. **React.StrictMode**
   - Development mode helper
   - Double-invokes functions to detect side effects
   - Warns about deprecated APIs

7. **Concurrent React**
   - React 18 feature
   - Interruptible rendering
   - useTransition, useDeferredValue
   - Automatic batching

### Coding Questions

1. **Implement debounce hook**
2. **Create infinite scroll component**
3. **Build autocomplete with API**
4. **Implement modal with focus trap**
5. **Create form with validation**
6. **Optimize large list rendering**
7. **Build custom context with TypeScript**

### System Design Questions

1. **Design a component library**
   - Theming system
   - Accessibility
   - Tree shaking
   - Documentation

2. **Build scalable React application architecture**
   - Folder structure
   - State management strategy
   - Code splitting strategy
   - Testing approach

3. **Optimize React app performance**
   - Identify bottlenecks (React DevTools Profiler)
   - Memoization strategies
   - Bundle size optimization
   - Lazy loading

---

## Best Practices

1. **Keep components small and focused** (Single Responsibility)
2. **Lift state up only when needed** (Avoid prop drilling with context)
3. **Use TypeScript** for type safety
4. **Write tests** (at least for critical paths)
5. **Follow accessibility guidelines** (ARIA, semantic HTML)
6. **Optimize images and assets**
7. **Use ESLint and Prettier** for code quality
8. **Follow React hooks rules** (Rules of Hooks)
9. **Handle loading and error states**
10. **Use Server Components** when possible (Next.js)

---

## Resources

### Official Documentation
- [React Docs](https://react.dev/)
- [Next.js Docs](https://nextjs.org/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

### Recommended Reading
- "Patterns.dev" by Addy Osmani
- React Performance optimization articles
- Kent C. Dodds' blog

### Practice Platforms
- LeetCode (Frontend questions)
- Frontend Mentor (UI challenges)
- React Interview Questions repositories

---

## Project Implementation Examples

This project demonstrates:

✅ **Next.js 15 App Router** with Server Components
✅ **TypeScript** throughout
✅ **Server-Side Rendering (SSR)** with dynamic routes
✅ **Suspense** for streaming and loading states
✅ **Error Handling** with error boundaries and not-found pages
✅ **Layouts and Templates** (shared UI)
✅ **Theme Switching** (dark/light mode with next-themes)
✅ **Accessibility** with Radix UI primitives
✅ **Testing Setup** with Jest and React Testing Library
✅ **Code Quality** with ESLint, Prettier, Husky
✅ **Responsive Design** with Tailwind CSS
✅ **Component Composition** with shadcn/ui patterns

---

## Interview Tips

1. **Understand the "why" not just the "how"**
2. **Explain trade-offs** of different approaches
3. **Think about edge cases** and error handling
4. **Consider accessibility** from the start
5. **Discuss performance** implications
6. **Know when to use different patterns**
7. **Be familiar with the React ecosystem**
8. **Practice live coding** in realistic environments
9. **Prepare questions** about the company's tech stack
10. **Review your own projects** and be ready to discuss decisions

---

## Quick Reference Checklist

Before the interview, make sure you can explain:

- [ ] React rendering process (Virtual DOM → Reconciliation → Commit)
- [ ] All built-in hooks and when to use each
- [ ] Performance optimization techniques
- [ ] State management options and trade-offs
- [ ] Testing strategies and best practices
- [ ] Next.js rendering strategies (SSR, SSG, ISR, CSR)
- [ ] TypeScript advanced types (Generics, Utility types)
- [ ] Accessibility basics (ARIA, semantic HTML, keyboard navigation)
- [ ] Common design patterns (HOC, Render Props, Compound Components)
- [ ] Error handling strategies
- [ ] Security considerations (XSS, CSRF, authentication)
- [ ] Build and deployment process

Good luck with your interview! 🚀
