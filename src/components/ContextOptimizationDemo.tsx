import React, { createContext, useContext, useState, memo } from 'react';
import { Globe, Settings, User } from 'lucide-react';
import RenderCounter from './RenderCounter';

// Create separate contexts for different concerns
const UserContext = createContext<{ name: string; setName: (name: string) => void } | null>(null);
const ThemeContext = createContext<{ theme: string; setTheme: (theme: string) => void } | null>(null);
const CounterContext = createContext<{ count: number; increment: () => void } | null>(null);

// Hook to use contexts
const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
};

const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

const useCounter = () => {
  const context = useContext(CounterContext);
  if (!context) throw new Error('useCounter must be used within CounterProvider');
  return context;
};

// Components that consume specific contexts
const UserDisplay = memo(() => {
  const { name } = useUser();
  console.log('🟦 UserDisplay rendered');
  
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <User className="w-4 h-4 text-blue-600 mr-2" />
          <span className="text-blue-800">User: {name}</span>
        </div>
        <RenderCounter componentName="UserDisplay" />
      </div>
    </div>
  );
});

const ThemeDisplay = memo(() => {
  const { theme } = useTheme();
  console.log('🟩 ThemeDisplay rendered');
  
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Settings className="w-4 h-4 text-green-600 mr-2" />
          <span className="text-green-800">Theme: {theme}</span>
        </div>
        <RenderCounter componentName="ThemeDisplay" />
      </div>
    </div>
  );
});

const CounterDisplay = memo(() => {
  const { count } = useCounter();
  console.log('🟨 CounterDisplay rendered');
  
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Globe className="w-4 h-4 text-yellow-600 mr-2" />
          <span className="text-yellow-800">Count: {count}</span>
        </div>
        <RenderCounter componentName="CounterDisplay" />
      </div>
    </div>
  );
});

// Single context approach (causes more re-renders)
const SingleContext = createContext<{
  user: string;
  theme: string;
  count: number;
  setUser: (user: string) => void;
  setTheme: (theme: string) => void;
  increment: () => void;
} | null>(null);

const SingleContextConsumer = memo(() => {
  const context = useContext(SingleContext);
  if (!context) return null;
  
  console.log('🔴 SingleContextConsumer rendered (all values)');
  
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <span className="text-red-800">
          All values: {context.user}, {context.theme}, {context.count}
        </span>
        <RenderCounter componentName="SingleContextConsumer" />
      </div>
    </div>
  );
});

const ContextOptimizationDemo: React.FC = () => {
  // Separate state for separate contexts
  const [name, setName] = useState('John');
  const [theme, setTheme] = useState('light');
  const [count, setCount] = useState(0);

  // Single context state
  const [singleUser, setSingleUser] = useState('John');
  const [singleTheme, setSingleTheme] = useState('light');
  const [singleCount, setSingleCount] = useState(0);

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-800 font-semibold mb-2">Context API Optimization</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          Split contexts by concern to prevent unnecessary re-renders. When you put everything 
          in a single context, all consumers re-render when any value changes.
        </p>
      </div>

      {/* Optimized: Separate Contexts */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
          ✅ Optimized: Separate Contexts
        </h4>
        
        <UserContext.Provider value={{ name, setName }}>
          <ThemeContext.Provider value={{ theme, setTheme }}>
            <CounterContext.Provider value={{ count, increment: () => setCount(c => c + 1) }}>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">User Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                    <select
                      value={theme}
                      onChange={(e) => setTheme(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Counter</label>
                    <button
                      onClick={() => setCount(c => c + 1)}
                      className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Increment ({count})
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <UserDisplay />
                  <ThemeDisplay />
                  <CounterDisplay />
                </div>
              </div>
            </CounterContext.Provider>
          </ThemeContext.Provider>
        </UserContext.Provider>
      </div>

      {/* Unoptimized: Single Context */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
          ❌ Unoptimized: Single Context
        </h4>
        
        <SingleContext.Provider value={{
          user: singleUser,
          theme: singleTheme,
          count: singleCount,
          setUser: setSingleUser,
          setTheme: setSingleTheme,
          increment: () => setSingleCount(c => c + 1)
        }}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">User Name</label>
                <input
                  type="text"
                  value={singleUser}
                  onChange={(e) => setSingleUser(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                <select
                  value={singleTheme}
                  onChange={(e) => setSingleTheme(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Counter</label>
                <button
                  onClick={() => setSingleCount(c => c + 1)}
                  className="w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  Increment ({singleCount})
                </button>
              </div>
            </div>
            
            <SingleContextConsumer />
          </div>
        </SingleContext.Provider>
      </div>

      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800 text-sm">
          <strong>Try this:</strong> Change any value in both sections and watch the console. 
          In the optimized version, only relevant components re-render. In the unoptimized 
          version, all consumers re-render on every change!
        </p>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-green-800 font-semibold mb-2">Code Example:</h4>
        <pre className="bg-green-100 p-3 rounded text-sm overflow-x-auto">
{`// ❌ Single context - all consumers re-render
const AppContext = createContext({ user, theme, count, ... });

// ✅ Separate contexts - only relevant consumers re-render
const UserContext = createContext(userState);
const ThemeContext = createContext(themeState);
const CounterContext = createContext(counterState);

// Use specific contexts in components
const UserDisplay = () => {
  const { name } = useContext(UserContext); // Only re-renders on user changes
  return <div>{name}</div>;
};`}
        </pre>
      </div>
    </div>
  );
};

export default ContextOptimizationDemo;