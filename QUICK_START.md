# Quick Start Guide - Senior React Interview Prep 🚀

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Available Pages

### 1. Home (`/`)
Default Next.js landing page

### 2. Advanced Patterns (`/examples`)
Interactive examples of:
- useDebounce hook with live demo
- useLocalStorage with persistence
- usePrevious hook tracking
- useIntersectionObserver for infinite scroll
- Error Boundary demonstrations
- Performance optimization with React.memo, useCallback, useMemo

### 3. Form Handling (`/forms`)
Complete form implementation with:
- React Hook Form for performance
- Zod schema validation
- TypeScript integration
- Real-time validation feedback
- Accessible error messages

### 4. Users List (`/users`)
Server-side rendering example:
- Dynamic data fetching
- Loading states with Suspense
- Card-based layout
- Click through to user details

### 5. User Details (`/users/[id]`)
Dynamic route example:
- Server-side data fetching
- Not-found handling
- Detailed user information

### 6. Layouts (`/layouts`)
Demonstrates Next.js layouts and templates

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test useDebounce
```

## Code Quality

```bash
# Run ESLint
npm run lint

# Format code with Prettier
npm run format
```

## Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── examples/page.tsx        # Advanced patterns demo
│   ├── forms/page.tsx           # Form handling example
│   └── users/                   # SSR examples
├── components/                   # React components
│   ├── error-boundary.tsx       # Error handling
│   ├── optimized-list.tsx       # Performance demo
│   └── ui/                      # UI primitives
├── hooks/                        # Custom hooks
│   ├── useDebounce.ts
│   ├── useLocalStorage.ts
│   ├── usePrevious.ts
│   ├── useIntersectionObserver.ts
│   ├── useFetch.ts
│   └── __tests__/               # Hook tests
├── contexts/                     # React Context
│   └── theme-context.tsx        # Context API example
└── lib/                          # Utilities
```

## Interview Prep Resources

### Main Documents
1. **[SENIOR_REACT_INTERVIEW_PREP.md](./SENIOR_REACT_INTERVIEW_PREP.md)**
   - Comprehensive guide covering all React concepts
   - Advanced patterns explained
   - Performance optimization techniques
   - Common interview questions with answers

2. **[CODING_CHALLENGES.md](./CODING_CHALLENGES.md)**
   - Common coding challenges
   - Step-by-step solutions
   - Best practices and tips
   - Real-world scenarios

### Code Examples to Study

#### Custom Hooks
- `/src/hooks/useDebounce.ts` - Debouncing implementation
- `/src/hooks/useLocalStorage.ts` - localStorage integration
- `/src/hooks/usePrevious.ts` - Tracking previous values
- `/src/hooks/useIntersectionObserver.ts` - Viewport detection
- `/src/hooks/useFetch.ts` - Data fetching pattern

#### Performance Optimization
- `/src/components/optimized-list.tsx` - React.memo, useCallback, useMemo

#### Error Handling
- `/src/components/error-boundary.tsx` - Error boundaries explained

#### State Management
- `/src/contexts/theme-context.tsx` - Context API + useReducer

#### Forms
- `/src/app/forms/page.tsx` - React Hook Form + Zod

#### Testing
- `/src/hooks/__tests__/` - Hook testing patterns
- `/src/components/__tests__/` - Component testing patterns

## Key Interview Topics Demonstrated

### ✅ React Fundamentals
- Hooks (useState, useEffect, useCallback, useMemo, useRef, useContext, useReducer)
- Component lifecycle
- Props and state management
- Event handling
- Conditional rendering

### ✅ Advanced Patterns
- Custom hooks
- Higher-Order Components
- Render props
- Compound components
- Error boundaries
- Portals (in ErrorBoundary)

### ✅ Performance
- React.memo for component memoization
- useCallback for function memoization
- useMemo for value memoization
- Code splitting with lazy()
- Debouncing user input

### ✅ Next.js
- App Router architecture
- Server Components
- Client Components
- Dynamic routing
- Data fetching (SSR, ISR)
- Layouts and templates
- Suspense and streaming

### ✅ TypeScript
- Type annotations
- Interfaces and types
- Generics
- Type inference
- React-specific types

### ✅ Testing
- Jest configuration
- React Testing Library
- Hook testing with renderHook
- Component testing
- Mocking (timers, localStorage, API)
- Async testing

### ✅ Forms
- React Hook Form
- Zod validation
- Form state management
- Error handling
- Accessibility

### ✅ State Management
- Context API
- useReducer pattern
- Custom context hooks
- Performance optimization

## Interview Preparation Steps

### Week 1: Fundamentals Review
1. Read through `/src/hooks/` implementations
2. Understand each hook's purpose and implementation
3. Run the examples page (`/examples`) and experiment
4. Study the tests to understand edge cases

### Week 2: Advanced Patterns
1. Study `/src/components/optimized-list.tsx` for performance patterns
2. Understand Error Boundary implementation
3. Review Context API example in `/src/contexts/`
4. Practice explaining trade-offs

### Week 3: Practical Implementation
1. Build something new using the patterns
2. Implement coding challenges from CODING_CHALLENGES.md
3. Write tests for your implementations
4. Optimize for performance

### Week 4: Mock Interviews
1. Explain your code to someone (or rubber duck)
2. Practice whiteboard coding without IDE
3. Time yourself on coding challenges
4. Review common interview questions

## Common Interview Questions to Prepare

### Conceptual
- Explain the Virtual DOM
- What is reconciliation?
- When to use useCallback vs useMemo?
- What are the Rules of Hooks?
- Explain React's Fiber architecture
- Server Components vs Client Components
- When to use Context API vs state management library?

### Coding Challenges
- Implement a debounce hook ✅ (see `/src/hooks/useDebounce.ts`)
- Create infinite scroll ✅ (see `/src/hooks/useIntersectionObserver.ts`)
- Build autocomplete with API
- Implement optimistic updates
- Create a modal with focus trap
- Build a data table with sorting/filtering

### System Design
- Design a component library
- Architecture for large-scale React app
- Performance optimization strategy
- Testing strategy

## Tips for Success

### During the Interview
1. **Ask clarifying questions** - Understand requirements fully
2. **Think out loud** - Share your thought process
3. **Start simple** - Get basic solution working first
4. **Consider edge cases** - Empty states, errors, loading
5. **Discuss trade-offs** - Explain why you chose an approach

### Code Quality
1. **Use TypeScript** - Show type safety knowledge
2. **Write clean code** - Meaningful names, proper structure
3. **Handle errors** - Don't ignore error cases
4. **Consider accessibility** - Semantic HTML, ARIA attributes
5. **Think about performance** - But don't prematurely optimize

### Communication
1. **Explain the "why"** - Not just the "how"
2. **Discuss alternatives** - Show breadth of knowledge
3. **Be honest** - If you don't know, say so and explain how you'd learn
4. **Ask for feedback** - Show willingness to learn

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format with Prettier

# Testing
npm test                 # Run all tests
npm test -- --watch      # Watch mode
npm test -- --coverage   # Coverage report

# Git
git add .
git commit -m "message"
git push
```

## Resources Links

- [React Docs](https://react.dev/)
- [Next.js Docs](https://nextjs.org/docs)
- [React Testing Library](https://testing-library.com/react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Patterns.dev](https://patterns.dev/)

## Troubleshooting

### Tests failing?
```bash
rm -rf node_modules
npm install
npm test
```

### Build errors?
```bash
npm run lint
npm run build
```

### Port already in use?
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
npm run dev
```

---

**Good luck with your interview preparation!** 🎉

Remember: Understanding > Memorization
