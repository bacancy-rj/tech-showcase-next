'use client';

import React, { createContext, useContext, useReducer, useCallback, ReactNode } from 'react';

/**
 * Advanced Context API Example with useReducer
 * 
 * Interview Topics:
 * 1. Context API for state management
 * 2. useReducer for complex state logic
 * 3. TypeScript with Context
 * 4. Performance optimization with useCallback
 * 5. Custom hook for consuming context
 * 
 * This is a more advanced example than next-themes to demonstrate patterns
 */

// Define state shape
interface AppState {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  language: string;
  notifications: boolean;
}

// Define action types
type AppAction =
  | { type: 'SET_THEME'; payload: AppState['theme'] }
  | { type: 'SET_FONT_SIZE'; payload: AppState['fontSize'] }
  | { type: 'SET_LANGUAGE'; payload: string }
  | { type: 'TOGGLE_NOTIFICATIONS' }
  | { type: 'RESET_SETTINGS' };

// Define context shape
interface AppContextValue {
  state: AppState;
  setTheme: (_theme: AppState['theme']) => void;
  setFontSize: (_size: AppState['fontSize']) => void;
  setLanguage: (_language: string) => void;
  toggleNotifications: () => void;
  resetSettings: () => void;
}

// Initial state
const initialState: AppState = {
  theme: 'system',
  fontSize: 'medium',
  language: 'en',
  notifications: true,
};

// Reducer function
// Interview tip: Explain why useReducer over useState
// - Complex state logic with multiple sub-values
// - State transitions depend on previous state
// - Easier to test (pure function)
function appReducer(_state: AppState, _action: AppAction): AppState {
  switch (_action.type) {
    case 'SET_THEME':
      return { ..._state, theme: _action.payload };
    
    case 'SET_FONT_SIZE':
      return { ..._state, fontSize: _action.payload };
    
    case 'SET_LANGUAGE':
      return { ..._state, language: _action.payload };
    
    case 'TOGGLE_NOTIFICATIONS':
      return { ..._state, notifications: !_state.notifications };
    
    case 'RESET_SETTINGS':
      return initialState;
    
    default: {
      // Interview tip: Always handle default case
      // Can throw error for unknown actions in development
      const unknownAction = _action as AppAction;
      if (process.env.NODE_ENV === 'development') {
        console.error(`Unhandled action type: ${unknownAction.type}`);
      }
      return _state;
    }
  }
}

// Create context
// Interview tip: Provide undefined as default to enforce Provider usage
const AppContext = createContext<AppContextValue | undefined>(undefined);

// Provider Props
interface AppProviderProps {
  children: ReactNode;
  initialState?: Partial<AppState>;
}

/**
 * Context Provider Component
 * Interview tip: Explain provider pattern and component composition
 */
export function AppProvider({ children, initialState: customInitialState }: AppProviderProps) {
  const [state, dispatch] = useReducer(
    appReducer,
    customInitialState ? { ...initialState, ...customInitialState } : initialState
  );

  // Memoize action creators to prevent unnecessary re-renders
  // Interview tip: Explain when to use useCallback with context
  // - Functions are passed to child components
  // - Child components are memoized with React.memo
  const setTheme = useCallback((theme: AppState['theme']) => {
    dispatch({ type: 'SET_THEME', payload: theme });
  }, []);

  const setFontSize = useCallback((size: AppState['fontSize']) => {
    dispatch({ type: 'SET_FONT_SIZE', payload: size });
  }, []);

  const setLanguage = useCallback((language: string) => {
    dispatch({ type: 'SET_LANGUAGE', payload: language });
  }, []);

  const toggleNotifications = useCallback(() => {
    dispatch({ type: 'TOGGLE_NOTIFICATIONS' });
  }, []);

  const resetSettings = useCallback(() => {
    dispatch({ type: 'RESET_SETTINGS' });
  }, []);

  // Memoize context value
  // Interview tip: Explain why we memoize the context value
  // Without memo, every render creates new object, causing all consumers to re-render
  const value = React.useMemo(
    () => ({
      state,
      setTheme,
      setFontSize,
      setLanguage,
      toggleNotifications,
      resetSettings,
    }),
    [state, setTheme, setFontSize, setLanguage, toggleNotifications, resetSettings]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Custom hook to use the context
 * 
 * Interview tips:
 * 1. Always create custom hook for context consumption
 * 2. Validate context exists (Provider is present)
 * 3. Better developer experience and type safety
 * 4. Easier to refactor later
 */
export function useAppContext() {
  const context = useContext(AppContext);
  
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  
  return context;
}

/**
 * Selector hook for performance optimization
 * 
 * Interview tip: Explain optimization patterns
 * - Component only re-renders when selected value changes
 * - Useful for large contexts with many consumers
 * - Alternative: Split context into smaller contexts
 */
export function useAppSelector<T>(_selector: (_appState: AppState) => T): T {
  const { state } = useAppContext();
  return _selector(state);
}

/**
 * Example usage in a component:
 * 
 * ```tsx
 * function MyComponent() {
 *   const { state, setTheme } = useAppContext();
 *   
 *   // Or use selector for optimization
 *   const theme = useAppSelector(state => state.theme);
 *   
 *   return (
 *     <button onClick={() => setTheme('dark')}>
 *       Current theme: {state.theme}
 *     </button>
 *   );
 * }
 * ```
 * 
 * Interview Discussion Points:
 * 
 * 1. When to use Context API vs Redux/Zustand:
 *    - Context: Simple to medium complexity, infrequent updates
 *    - Redux/Zustand: Complex state, frequent updates, need middleware
 * 
 * 2. Context Performance:
 *    - All consumers re-render when context value changes
 *    - Solution: Split contexts, use selectors, React.memo
 *    - Use context for config/theme, not frequently changing data
 * 
 * 3. Testing Context:
 *    - Wrap test components with Provider
 *    - Pass custom initial state for different scenarios
 *    - Test reducer function in isolation (pure function)
 * 
 * 4. Alternative patterns:
 *    - Composition (prop drilling with fewer levels)
 *    - Component children (render props)
 *    - State management libraries (Zustand, Jotai, Recoil)
 * 
 * 5. Common mistakes:
 *    - Not memoizing context value → all consumers re-render
 *    - Too many contexts → complexity
 *    - Using context for frequently changing values → performance
 *    - Not providing default/throwing error in hook
 */
