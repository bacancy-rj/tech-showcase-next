# Quick Reference: Senior React.js Interview Prep

## 🚀 Key Concepts at a Glance

### Server vs Client Components

| Aspect | Server Component | Client Component |
|--------|------------------|------------------|
| **Runs on** | Server | Browser |
| **Bundle Size** | Zero (not sent to client) | Included in bundle |
| **Can use** | Direct DB/API access | Browser APIs, hooks |
| **Directive** | None (default) | `'use client'` |
| **Example** | `UsersList` | `Template` |

### Next.js Data Fetching Strategies

| Strategy | Code | Use Case |
|----------|------|----------|
| **Static** | `fetch('...', { cache: 'force-cache' })` | Build-time, never changes |
| **ISR** | `fetch('...', { next: { revalidate: 60 } })` | Changes infrequently |
| **Dynamic** | `fetch('...', { cache: 'no-store' })` | Always fresh, personalized |
| **Streaming** | `Suspense` boundaries | Progressive rendering |

### Layout vs Template

| Feature | Layout | Template |
|---------|--------|----------|
| **Re-renders** | ❌ No (persists) | ✅ Yes (on navigation) |
| **State** | Preserved | Reset |
| **Use for** | Navigation, shared UI | Animations, transitions |
| **Example** | `layout.tsx` | `template.tsx` |

### React Performance Patterns

```typescript
// Memoization
const MemoizedComponent = React.memo(Component)

// Expensive calculations
const result = useMemo(() => expensiveCalc(), [deps])

// Callback memoization
const handler = useCallback(() => {...}, [deps])

// Code splitting
const Component = dynamic(() => import('./Component'))
```

### Common Hooks Cheat Sheet

```typescript
// State
const [state, setState] = useState(initial)

// Effects
useEffect(() => {...}, [deps]) // Runs after render
useLayoutEffect(() => {...}, [deps]) // Runs before paint

// Memoization
const memoized = useMemo(() => value, [deps])
const callback = useCallback(() => {...}, [deps])

// Refs
const ref = useRef(initial)

// Context
const value = useContext(MyContext)

// Navigation (Next.js)
const router = useRouter()
const pathname = usePathname()
const searchParams = useSearchParams()
```

### Error Handling Patterns

```typescript
// Next.js 404
if (!response.ok) {
  notFound()
}

// Error Boundary (class component)
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    // Log error
  }
}

// Try-catch in async
try {
  const data = await fetch(...)
} catch (error) {
  // Handle error
}
```

### TypeScript Patterns

```typescript
// Component Props
interface Props {
  id: string
  optional?: boolean
  children: React.ReactNode
}

// Generic Components
function List<T>({ items }: { items: T[] }) {
  return items.map(item => ...)
}

// Utility Types
type Partial<T> = { [P in keyof T]?: T[P] }
type Required<T> = { [P in keyof T]-?: T[P] }
type Pick<T, K extends keyof T> = { [P in K]: T[P] }
```

### Testing Patterns

```typescript
// Render component
render(<Component />)

// Query elements
screen.getByRole('button')
screen.getByText('Hello')
screen.queryByTestId('test-id')

// User interactions
fireEvent.click(button)
userEvent.type(input, 'text')

// Async
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument()
})
```

### Component Patterns

```typescript
// Compound Components
<Card>
  <Card.Header>Title</Card.Header>
  <Card.Content>Body</Card.Content>
</Card>

// Render Props
<DataProvider render={data => <Display data={data} />} />

// Higher-Order Component
const Enhanced = withAuth(Component)

// Custom Hook
function useUser(id) {
  const [user, setUser] = useState(null)
  useEffect(() => {
    fetchUser(id).then(setUser)
  }, [id])
  return user
}
```

## 📁 File Structure Patterns

```
src/
├── app/              # Next.js App Router
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── [id]/         # Dynamic route
├── components/       # Reusable components
│   ├── ui/          # Base UI components
│   └── features/    # Feature components
├── hooks/           # Custom hooks
├── lib/             # Utilities
├── types/           # TypeScript types
└── styles/          # Global styles
```

## 🎯 Common Interview Questions

### "Explain React's rendering process"
1. **Render phase**: React creates virtual DOM tree
2. **Commit phase**: React updates actual DOM
3. **Effects phase**: useEffect hooks run

### "What's the difference between useState and useReducer?"
- `useState`: Simple state, single value
- `useReducer`: Complex state, multiple values, predictable updates

### "When would you use useMemo vs useCallback?"
- `useMemo`: Memoize computed values
- `useCallback`: Memoize function references

### "Explain Server Components benefits"
1. Zero bundle size (runs on server)
2. Direct database access
3. Better security (secrets stay on server)
4. Faster initial load

### "How do you optimize React performance?"
1. React.memo for component memoization
2. useMemo/useCallback for expensive operations
3. Code splitting with dynamic imports
4. Virtualization for long lists
5. Image optimization
6. Proper key props

## 🔍 Code Review Checklist

- [ ] Proper TypeScript types
- [ ] Error handling implemented
- [ ] Loading states handled
- [ ] Accessibility (ARIA, keyboard nav)
- [ ] Performance optimized
- [ ] Tests written
- [ ] Code is readable/maintainable
- [ ] Follows project conventions
- [ ] No console.logs in production
- [ ] Proper error messages

## 💡 Pro Tips

1. **Always explain trade-offs**: "I chose X because Y, but Z would also work if..."
2. **Think out loud**: Explain your reasoning during coding
3. **Ask clarifying questions**: Show you think about edge cases
4. **Consider performance**: Mention optimization opportunities
5. **Write clean code**: Readable > Clever
6. **Test your code**: Even pseudo-code, mention testing

## 📊 Performance Metrics to Know

- **First Contentful Paint (FCP)**: < 1.8s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Time to Interactive (TTI)**: < 3.8s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **First Input Delay (FID)**: < 100ms

## 🛠️ Debugging Tools

- **React DevTools**: Component tree, props, state
- **Next.js DevTools**: Performance, routing
- **Chrome DevTools**: Network, Performance, Lighthouse
- **React Query DevTools**: Cache inspection
- **TypeScript**: Compile-time error checking

---

**Remember**: Understanding > Memorization. Focus on principles!
