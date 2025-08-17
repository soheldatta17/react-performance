import React, { useState, useCallback, memo } from 'react';
import { Zap, Users } from 'lucide-react';
import RenderCounter from './RenderCounter';

// Child component that receives a callback
const CallbackChild = memo<{ onUpdate: () => void; label: string }>(({ onUpdate, label }) => {
  console.log(`🔄 CallbackChild "${label}" rendered`);
  
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <span className="text-blue-800">{label}</span>
        <div className="flex items-center space-x-2">
          <RenderCounter componentName={`CallbackChild-${label}`} />
          <button
            onClick={onUpdate}
            className="bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-blue-700 transition-colors"
          >
            Click Me
          </button>
        </div>
      </div>
    </div>
  );
});

const UseCallbackDemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState(['Alice', 'Bob']);

  // Without useCallback - new function on every render
  const handleRegularUpdate = () => {
    console.log('Regular callback executed');
  };

  // With useCallback - memoized function
  const handleMemoizedUpdate = useCallback(() => {
    console.log('Memoized callback executed');
  }, []); // Empty dependency array

  // Callback that depends on state
  const handleUserUpdate = useCallback(() => {
    console.log('User callback executed with users:', users);
  }, [users]); // Recreates when users change

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-800 font-semibold mb-2">What is useCallback?</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          useCallback returns a memoized callback function. It prevents child components from 
          re-rendering when the callback hasn't actually changed, improving performance.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium">Parent Component Controls</h4>
          <RenderCounter componentName="UseCallbackDemo" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Counter (triggers parent re-render)
            </label>
            <button
              onClick={() => setCount(c => c + 1)}
              className="flex items-center bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Zap className="w-4 h-4 mr-2" />
              Count: {count}
            </button>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add User (changes callback dependency)
            </label>
            <button
              onClick={() => setUsers(prev => [...prev, `User${prev.length + 1}`])}
              className="flex items-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Users className="w-4 h-4 mr-2" />
              Users: {users.length}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <CallbackChild 
            onUpdate={handleRegularUpdate}
            label="With Regular Function"
          />
          
          <CallbackChild 
            onUpdate={handleMemoizedUpdate}
            label="With useCallback (no deps)"
          />
          
          <CallbackChild 
            onUpdate={handleUserUpdate}
            label="With useCallback (users dep)"
          />
        </div>

        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">
            <strong>Try this:</strong> Click the counter button and watch the console. 
            The child with regular function re-renders every time, but memoized callbacks 
            only cause re-renders when their dependencies change!
          </p>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-green-800 font-semibold mb-2">Code Example:</h4>
        <pre className="bg-green-100 p-3 rounded text-sm overflow-x-auto">
{`// Without useCallback - new function on every render
const handleClick = () => { console.log('clicked'); };

// With useCallback - memoized function
const memoizedClick = useCallback(() => {
  console.log('clicked');
}, []); // Empty deps = never recreates

// With dependencies
const userClick = useCallback(() => {
  console.log('users:', users);
}, [users]); // Recreates when users change`}
        </pre>
      </div>
    </div>
  );
};

export default UseCallbackDemo;