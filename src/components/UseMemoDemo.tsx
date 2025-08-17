import React, { useState, useMemo } from 'react';
import { Calculator, Clock } from 'lucide-react';
import RenderCounter from './RenderCounter';

// Expensive calculation function
const expensiveCalculation = (num: number): number => {
  console.log('💰 Running expensive calculation...');
  let result = 0;
  for (let i = 0; i < 1000000; i++) {
    result += num * i;
  }
  return result;
};

const UseMemoDemo: React.FC = () => {
  const [number, setNumber] = useState(1);
  const [counter, setCounter] = useState(0);

  // Without useMemo - recalculates on every render
  const expensiveResult = expensiveCalculation(number);

  // With useMemo - only recalculates when 'number' changes
  const memoizedResult = useMemo(() => {
    console.log('🚀 Memoized calculation running...');
    return expensiveCalculation(number);
  }, [number]);

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-800 font-semibold mb-2">What is useMemo?</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          useMemo memoizes the result of expensive calculations. It only recalculates when 
          its dependencies change, preventing unnecessary work on every render.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium">Demo Controls</h4>
          <RenderCounter componentName="UseMemoDemo" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number (affects calculation)
            </label>
            <input
              type="number"
              value={number}
              onChange={(e) => setNumber(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="1"
              max="10"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Counter (doesn't affect calculation)
            </label>
            <button
              onClick={() => setCounter(c => c + 1)}
              className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Counter: {counter}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Clock className="w-4 h-4 text-red-600 mr-2" />
              <h5 className="font-medium text-red-800">Without useMemo</h5>
            </div>
            <p className="text-sm text-red-700 mb-2">Recalculates on every render:</p>
            <div className="bg-red-100 p-2 rounded font-mono text-sm">
              Result: {expensiveResult.toLocaleString()}
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Calculator className="w-4 h-4 text-green-600 mr-2" />
              <h5 className="font-medium text-green-800">With useMemo</h5>
            </div>
            <p className="text-sm text-green-700 mb-2">Only recalculates when number changes:</p>
            <div className="bg-green-100 p-2 rounded font-mono text-sm">
              Result: {memoizedResult.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">
            <strong>Try this:</strong> Click the counter button and check the console. 
            The expensive calculation runs every time without useMemo, but with useMemo 
            it only runs when the number input changes!
          </p>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-green-800 font-semibold mb-2">Code Example:</h4>
        <pre className="bg-green-100 p-3 rounded text-sm overflow-x-auto">
{`// Without useMemo - runs on every render
const result = expensiveCalculation(number);

// With useMemo - only runs when dependencies change
const memoizedResult = useMemo(() => {
  return expensiveCalculation(number);
}, [number]); // Only recalculates when 'number' changes`}
        </pre>
      </div>
    </div>
  );
};

export default UseMemoDemo;