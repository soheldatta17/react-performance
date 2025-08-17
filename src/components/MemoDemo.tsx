import React, { useState, memo } from 'react';
import { RefreshCw } from 'lucide-react';
import RenderCounter from './RenderCounter';

// Child component WITHOUT React.memo
const RegularChild: React.FC<{ name: string }> = ({ name }) => {
  console.log('🔴 RegularChild rendered with name:', name);
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <span className="text-red-800">Regular Child: {name}</span>
        <RenderCounter componentName="RegularChild" />
      </div>
    </div>
  );
};

// Child component WITH React.memo
const MemoizedChild = memo<{ name: string }>(({ name }) => {
  console.log('🟢 MemoizedChild rendered with name:', name);
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <span className="text-green-800">Memoized Child: {name}</span>
        <RenderCounter componentName="MemoizedChild" />
      </div>
    </div>
  );
});

const MemoDemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('John');

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-800 font-semibold mb-2">What is React.memo?</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          React.memo is a higher-order component that memoizes the result. If the props haven't 
          changed, React will skip rendering the component and reuse the last rendered result.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium">Parent Component Controls</h4>
          <RenderCounter componentName="MemoDemo" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Counter (triggers parent re-render)
            </label>
            <button
              onClick={() => setCount(c => c + 1)}
              className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Count: {count}
            </button>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name (changes child props)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter name"
            />
          </div>
        </div>

        <div className="space-y-3">
          <RegularChild name={name} />
          <MemoizedChild name={name} />
        </div>

        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">
            <strong>Try this:</strong> Click the counter button multiple times. Notice how the 
            regular child re-renders every time, but the memoized child only re-renders when 
            the name prop actually changes!
          </p>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-green-800 font-semibold mb-2">Code Example:</h4>
        <pre className="bg-green-100 p-3 rounded text-sm overflow-x-auto">
{`// Without memo - re-renders on every parent render
const RegularChild = ({ name }) => <div>{name}</div>;

// With memo - only re-renders when props change
const MemoizedChild = memo(({ name }) => <div>{name}</div>);`}
        </pre>
      </div>
    </div>
  );
};

export default MemoDemo;