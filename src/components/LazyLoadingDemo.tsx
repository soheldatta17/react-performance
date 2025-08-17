import React, { Suspense, useState } from 'react';
import { PlayCircle, Loader } from 'lucide-react';

// Simulate a heavy component that takes time to load
const HeavyComponent = React.lazy(() => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        default: () => (
          <div className="bg-green-100 border border-green-300 rounded-lg p-4 mt-4">
            <h4 className="text-green-800 font-semibold">Heavy Component Loaded! 🎉</h4>
            <p className="text-green-700 text-sm mt-2">
              This component was loaded only when needed, reducing the initial bundle size.
            </p>
          </div>
        )
      } as any);
    }, 1000); // Simulate network delay
  });
});

const LazyLoadingDemo: React.FC = () => {
  const [showHeavyComponent, setShowHeavyComponent] = useState(false);

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-800 font-semibold mb-2">What is Lazy Loading?</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          Lazy loading allows you to load components only when they're needed, reducing the initial 
          bundle size and improving app startup time. React.lazy() creates a component that loads 
          dynamically when first rendered.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-medium mb-2">Demo: Load Heavy Component</h4>
        <p className="text-sm text-gray-600 mb-4">
          Click the button to lazy load a component. Watch the network tab to see a new chunk being loaded!
        </p>
        
        <button
          onClick={() => setShowHeavyComponent(true)}
          disabled={showHeavyComponent}
          className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <PlayCircle className="w-4 h-4 mr-2" />
          {showHeavyComponent ? 'Component Loading...' : 'Load Heavy Component'}
        </button>

        {showHeavyComponent && (
          <Suspense fallback={
            <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-4 mt-4">
              <Loader className="w-4 h-4 animate-spin mr-2" />
              <span className="text-gray-700">Loading component...</span>
            </div>
          }>
            <HeavyComponent />
          </Suspense>
        )}
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-green-800 font-semibold mb-2">Code Example:</h4>
        <pre className="bg-green-100 p-3 rounded text-sm overflow-x-auto">
{`// Lazy load component
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

// Use with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <HeavyComponent />
</Suspense>`}
        </pre>
      </div>
    </div>
  );
};

export default LazyLoadingDemo;