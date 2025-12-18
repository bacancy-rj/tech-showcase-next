# Senior ReactJS Developer Interview Prep 🚀

A comprehensive Next.js project showcasing advanced React patterns, custom hooks, performance optimization techniques, and best practices for senior-level React developer interviews.

## 📚 Documentation

- **[Senior React Interview Guide](./SENIOR_REACT_INTERVIEW_PREP.md)** - Comprehensive guide covering core concepts, patterns, and interview questions
- **[Coding Challenges](./CODING_CHALLENGES.md)** - Common React coding challenges with solutions and explanations

## 🎯 What's Included

### Core Technologies
- **Next.js 15** with App Router (Server & Client Components)
- **React 19** with latest features
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Radix UI** for accessible components
- **Jest & React Testing Library** for testing
- **ESLint & Prettier** for code quality

### Advanced React Patterns Demonstrated

#### 1. Custom Hooks (`/src/hooks/`)
- ✅ **useDebounce** - Debouncing user input for performance
- ✅ **useLocalStorage** - Persistent state with localStorage sync
- ✅ **usePrevious** - Track previous values with useRef
- ✅ **useIntersectionObserver** - Infinite scroll, lazy loading
- ✅ **useFetch** - Data fetching with loading/error states

#### 2. Performance Optimization (`/src/components/`)
- ✅ **React.memo** - Preventing unnecessary re-renders
- ✅ **useCallback** - Memoizing callback functions
- ✅ **useMemo** - Memoizing expensive computations
- ✅ **Code Splitting** - Dynamic imports with lazy loading

#### 3. Error Handling
- ✅ **Error Boundary** - Graceful error handling with fallback UI
- ✅ **Try-Catch Patterns** - Async error handling

#### 4. State Management
- ✅ **Context API + useReducer** - Complex state management
- ✅ **Custom Context Hooks** - Clean context consumption
- ✅ **Performance Optimizations** - Context value memoization

#### 5. Form Handling (`/src/app/forms/`)
- ✅ **React Hook Form** - Performant form management
- ✅ **Zod Validation** - Type-safe schema validation
- ✅ **Error Display** - User-friendly error messages
- ✅ **Accessibility** - ARIA attributes and semantic HTML

#### 6. Next.js Features
- ✅ **Server Components** - Server-side rendering and data fetching
- ✅ **Suspense & Streaming** - Progressive loading with fallbacks
- ✅ **Dynamic Routes** - File-based routing with parameters
- ✅ **Layouts & Templates** - Shared UI and nested layouts
- ✅ **Error Pages** - Custom 404 and error handling
- ✅ **Metadata API** - SEO optimization

#### 7. Testing (`/src/**/__tests__/`)
- ✅ **Hook Testing** - renderHook, act, waitFor
- ✅ **Component Testing** - User interactions, async operations
- ✅ **Mocking** - localStorage, timers, API calls
- ✅ **Accessibility Testing** - ARIA roles and labels

## 🚀 Getting Started

### Installation

```bash
npm install
# or
yarn install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

### Testing

```bash
npm test
```

### Code Quality

```bash
# Linting
npm run lint

# Formatting
npm run format
```

### Build

```bash
npm run build
npm start
```

## 📂 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── examples/          # Advanced patterns demo
│   ├── forms/             # Form handling examples
│   ├── users/             # Dynamic routes (SSR)
│   └── layouts/           # Layout examples
├── components/            # Reusable components
│   ├── ui/               # UI primitives (shadcn/ui style)
│   ├── skeletons/        # Loading skeletons
│   ├── error-boundary.tsx # Error boundary
│   └── optimized-list.tsx # Performance demo
├── hooks/                 # Custom hooks
│   ├── useDebounce.ts
│   ├── useLocalStorage.ts
│   ├── usePrevious.ts
│   ├── useIntersectionObserver.ts
│   └── __tests__/        # Hook tests
├── contexts/              # React Context providers
│   └── theme-context.tsx  # Context API example
├── lib/                   # Utility functions
└── tests/                 # Test utilities
```

## 🎓 Learning Path

### For Interview Preparation

1. **Start Here:** Read [SENIOR_REACT_INTERVIEW_PREP.md](./SENIOR_REACT_INTERVIEW_PREP.md)
   - Core React concepts
   - Advanced patterns
   - Performance optimization
   - Common interview questions

2. **Practice:** Try [CODING_CHALLENGES.md](./CODING_CHALLENGES.md)
   - Implement the challenges yourself
   - Compare with provided solutions
   - Understand the trade-offs

3. **Explore Code:**
   - `/src/hooks/` - Study custom hooks implementation
   - `/src/components/` - See patterns in action
   - `/src/app/examples/` - Interactive examples
   - `/src/app/forms/` - Form handling patterns

4. **Run Tests:**
   ```bash
   npm test -- --verbose
   ```
   - Understand testing patterns
   - Write your own tests

5. **Build Something:**
   - Add your own features
   - Practice explaining decisions
   - Optimize for performance

## 🔑 Key Interview Topics Covered

### React Core
- ✅ Component lifecycle & hooks
- ✅ Virtual DOM & reconciliation
- ✅ Render optimization
- ✅ Error boundaries
- ✅ Portals
- ✅ Refs and imperative handles

### State Management
- ✅ useState vs useReducer
- ✅ Context API patterns
- ✅ State lifting and composition
- ✅ When to use external libraries

### Performance
- ✅ React.memo & memoization
- ✅ useCallback & useMemo
- ✅ Code splitting & lazy loading
- ✅ Virtualization concepts
- ✅ Debouncing & throttling

### Next.js
- ✅ App Router architecture
- ✅ Server vs Client Components
- ✅ Data fetching strategies
- ✅ Caching & revalidation
- ✅ Metadata & SEO

### TypeScript
- ✅ Generic types
- ✅ Type inference
- ✅ Utility types
- ✅ React-specific types

### Testing
- ✅ Unit tests with Jest
- ✅ Component tests with RTL
- ✅ Hook testing
- ✅ Async testing
- ✅ Mocking strategies

### Best Practices
- ✅ Accessibility (a11y)
- ✅ Error handling
- ✅ Code organization
- ✅ Performance monitoring
- ✅ Security considerations

## 💡 Interview Tips

1. **Understand the "Why"**
   - Don't just memorize patterns
   - Explain trade-offs and alternatives
   - Discuss when NOT to use certain approaches

2. **Think About User Experience**
   - Loading states
   - Error handling
   - Accessibility
   - Performance

3. **Code Quality Matters**
   - TypeScript for safety
   - Tests for confidence
   - Clean, readable code
   - Proper naming conventions

4. **Be Ready to Discuss**
   - Your past projects and decisions
   - Recent React updates
   - Performance optimization
   - Team collaboration

## 🛠️ Tools & Libraries Used

### Core
- Next.js 15.2.3
- React 19
- TypeScript 5

### UI & Styling
- Tailwind CSS 4
- Radix UI (primitives)
- Lucide React (icons)
- next-themes (dark mode)

### Forms & Validation
- React Hook Form 7
- Zod 3
- @hookform/resolvers

### Testing
- Jest 29
- React Testing Library 16
- @testing-library/jest-dom

### Developer Experience
- ESLint (Next.js config)
- Prettier
- Husky (git hooks)

## 📖 Additional Resources

### Official Docs
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Learning Resources
- [Patterns.dev](https://patterns.dev/) - React patterns
- [React Interview Questions](https://github.com/sudheerj/reactjs-interview-questions)
- [JavaScript Info](https://javascript.info/) - Modern JavaScript

### Practice
- [LeetCode Frontend](https://leetcode.com/)
- [Frontend Mentor](https://www.frontendmentor.io/)
- [GreatFrontEnd](https://www.greatfrontend.com/)

## 🤝 Contributing

Feel free to:
- Add more examples
- Improve documentation
- Fix bugs or typos
- Suggest new patterns to demonstrate

## 📝 License

This project is open source and available for learning purposes.

---

**Good luck with your React interviews!** 🎉

Remember: It's not just about knowing the answers, but understanding the problems and trade-offs. Happy coding!
