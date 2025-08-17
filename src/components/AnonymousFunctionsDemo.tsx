import React, { useState, useCallback, memo } from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import RenderCounter from './RenderCounter';

// Child component that logs when it renders
const OptimizedChild = memo<{ onClick: () => void; label: string }>(({ onClick, label }) => {
  console.log(`🟢 OptimizedChild "${label}" rendered`);
  
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <span className="text-green-800">{label}</span>
        <div className="flex items-center space-x-2">
          <RenderCounter componentName={`Optimized-${label}`} />
          <button
            onClick={onClick}
            className="bg-green-600 text-white px-3 py-1 text-sm rounded hover:bg-green-700 transition-colors"
          >
            Click
          </button>
        </div>
      </div>
    </div>
  );
});

const UnoptimizedChild = memo<{ onClick: () => void; label: string }>(({ onClick, label }) => {
  console.log(`🔴 UnoptimizedChild "${label}" rendered`);
  
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <span className="text-red-800">{label}</span>
        <div className="flex items-center space-x-2">
          <RenderCounter componentName={`Unoptimized-${label}`} />
          <button
            onClick={onClick}
            className="bg-red-600 text-white px-3 py-1 text-sm rounded hover:bg-red-700 transition-colors"
          >
            Click
          </button>
        </div>
      </div>
    </div>
  );
});

const AnonymousFunctionsDemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  // Optimized: useCallback with proper dependencies
  const handleOptimizedClick1 = useCallback(() => {
    console.log('Optimized click 1');
  }, []);

  const handleOptimizedClick2 = useCallback(() => {
    console.log('Optimized click 2 with count:', count);
  }, [count]);

  // Optimized: stable object reference
  const stableStyle = useCallback(() => ({
    backgroundColor: count > 5 ? '#fef2f2' : '#f0f9ff'
  }), [count]);

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-800 font-semibold mb-2">Anonymous Functions & Inline Objects</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          Anonymous functions and inline objects created in JSX cause child components to re-render 
          because React sees them as new props on every render, even when the actual logic hasn't changed.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium">Parent Component Controls</h4>
          <RenderCounter componentName="AnonymousFunctionsDemo" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Counter (triggers parent re-render)
            </label>
            <button
              onClick={() => setCount(c => c + 1)}
              className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Count: {count}
            </button>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message (doesn't affect callbacks)
            </label>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type something..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Unoptimized Examples */}
        <div className="mb-6">
          <h5 className="flex items-center font-medium text-red-800 mb-3">
            <AlertTriangle className="w-4 h-4 mr-2" />
            ❌ Unoptimized: Anonymous Functions & Inline Objects
          </h5>
          <div className="space-y-3">
            {/* Anonymous function - new function on every render */}
            <UnoptimizedChild
              onClick={() => console.log('Anonymous function')}
              label="Anonymous Function"
            />
            
            {/* Inline object - new object on every render */}
            <UnoptimizedChild
              onClick={() => console.log('Inline object')}
              label="With Inline Style"
            />
            
            {/* Arrow function with closure - new function on every render */}
            <UnoptimizedChild
              onClick={() => console.log('Arrow function with closure:', count)}
              label="Arrow Function with Closure"
            />
          </div>
        </div>

        {/* Optimized Examples */}
        <div>
          <h5 className="flex items-center font-medium text-green-800 mb-3">
            <CheckCircle className="w-4 h-4 mr-2" />
            ✅ Optimized: useCallback & Stable References
          </h5>
          <div className="space-y-3">
            <OptimizedChild
              onClick={handleOptimizedClick1}
              label="useCallback (no deps)"
            />
            
            <div style={stableStyle()}>
              <OptimizedChild
                onClick={handleOptimizedClick2}
                label="useCallback (with deps)"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">
            <strong>Try this:</strong> Click the counter button and watch the console. 
            Unoptimized components re-render every time, but optimized ones only re-render 
            when their dependencies actually change!
          </p>
        </div>
      </div>

      {/* Common Patterns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="text-red-800 font-semibold mb-2 flex items-center">
            <AlertTriangle className="w-4 h-4 mr-2" />
            ❌ Common Mistakes
          </h4>
          <pre className="bg-red-100 p-3 rounded text-xs overflow-x-auto">
{`// Anonymous functions
<Button onClick={() => doSomething()} />
<Button onClick={() => setCount(count + 1)} />

// Inline objects
<div style={{marginTop: 10}} />
<Component config={{enabled: true}} />

// Arrow functions in render
{items.map(item => 
  <Item 
    key={item.id}
    onClick={() => select(item.id)} 
  />
)}`}
          </pre>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="text-green-800 font-semibold mb-2 flex items-center">
            <CheckCircle className="w-4 h-4 mr-2" />
            ✅ Optimized Patterns
          </h4>
          <pre className="bg-green-100 p-3 rounded text-xs overflow-x-auto">
{`// useCallback for functions
const handleClick = useCallback(() => {
  doSomething();
}, []);

// useMemo for objects
const style = useMemo(() => ({
  marginTop: 10
}), []);

// Extract to separate component
const Item = memo(({ item, onSelect }) => (
  <button onClick={() => onSelect(item.id)}>
    {item.name}
  </button>
));`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default AnonymousFunctionsDemo;