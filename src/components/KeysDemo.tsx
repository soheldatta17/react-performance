import React, { useState } from 'react';
import { Key, Shuffle, RotateCcw } from 'lucide-react';

interface Item {
  id: string;
  name: string;
  color: string;
}

const initialItems: Item[] = [
  { id: '1', name: 'Apple', color: 'bg-red-100' },
  { id: '2', name: 'Banana', color: 'bg-yellow-100' },
  { id: '3', name: 'Cherry', color: 'bg-pink-100' },
  { id: '4', name: 'Date', color: 'bg-orange-100' },
  { id: '5', name: 'Elderberry', color: 'bg-purple-100' }
];

const ItemComponent: React.FC<{ item: Item; hasInput?: boolean }> = ({ item, hasInput = false }) => {
  const [inputValue, setInputValue] = useState('');
  
  return (
    <div className={`${item.color} border border-gray-300 rounded-lg p-3 transition-all`}>
      <div className="flex items-center justify-between">
        <span className="font-medium">{item.name}</span>
        {hasInput && (
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type here..."
            className="px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        )}
      </div>
    </div>
  );
};

const KeysDemo: React.FC = () => {
  const [items, setItems] = useState(initialItems);
  const [showInputs, setShowInputs] = useState(false);

  const shuffleItems = () => {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    setItems(shuffled);
  };

  const resetItems = () => {
    setItems(initialItems);
  };

  const addItem = () => {
    const newItem: Item = {
      id: Date.now().toString(),
      name: `New Item ${items.length + 1}`,
      color: 'bg-blue-100'
    };
    setItems([...items, newItem]);
  };

  const removeFirst = () => {
    setItems(items.slice(1));
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-800 font-semibold mb-2">The Importance of Keys in Lists</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          Keys help React identify which items have changed, been added, or removed. Proper keys 
          improve performance and prevent bugs with component state, especially when items can be 
          reordered, added, or removed.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-medium mb-4">Demo Controls</h4>
        
        <div className="flex flex-wrap gap-3 mb-4">
          <button
            onClick={shuffleItems}
            className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Shuffle Order
          </button>
          
          <button
            onClick={resetItems}
            className="flex items-center bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </button>
          
          <button
            onClick={addItem}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Add Item
          </button>
          
          <button
            onClick={removeFirst}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Remove First
          </button>
          
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={showInputs}
              onChange={(e) => setShowInputs(e.target.checked)}
              className="mr-2"
            />
            Show Inputs (to see state issues)
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Bad Example: Using index as key */}
          <div>
            <h5 className="font-medium text-red-800 mb-3 flex items-center">
              ❌ Bad: Using Index as Key
            </h5>
            <div className="space-y-2 mb-3">
              {items.map((item, index) => (
                <ItemComponent 
                  key={index} // 🔴 BAD: Using index as key
                  item={item} 
                  hasInput={showInputs}
                />
              ))}
            </div>
            <pre className="bg-red-100 p-2 rounded text-xs text-red-800">
{`{items.map((item, index) => (
  <Item key={index} item={item} />
))}`}
            </pre>
          </div>

          {/* Good Example: Using unique ID as key */}
          <div>
            <h5 className="font-medium text-green-800 mb-3 flex items-center">
              <Key className="w-4 h-4 mr-2" />
              ✅ Good: Using Unique ID as Key
            </h5>
            <div className="space-y-2 mb-3">
              {items.map((item) => (
                <ItemComponent 
                  key={item.id} // 🟢 GOOD: Using unique ID as key
                  item={item} 
                  hasInput={showInputs}
                />
              ))}
            </div>
            <pre className="bg-green-100 p-2 rounded text-xs text-green-800">
{`{items.map((item) => (
  <Item key={item.id} item={item} />
))}`}
            </pre>
          </div>
        </div>

        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">
            <strong>Try this:</strong> Enable "Show Inputs", type different text in each input, 
            then shuffle the items. Notice how the input values stay with their positions 
            (wrong) in the left column, but move with their items (correct) in the right column!
          </p>
        </div>
      </div>

      {/* Key Rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="text-red-800 font-semibold mb-2">❌ Bad Key Practices</h4>
          <ul className="text-red-700 text-sm space-y-2">
            <li>• Using array index: <code>key={index}</code></li>
            <li>• Using random values: <code>key={Math.random()}</code></li>
            <li>• No key at all (React uses index)</li>
            <li>• Non-unique keys</li>
            <li>• Keys that change between renders</li>
          </ul>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="text-green-800 font-semibold mb-2">✅ Good Key Practices</h4>
          <ul className="text-green-700 text-sm space-y-2">
            <li>• Unique, stable IDs: <code>key={item.id}</code></li>
            <li>• Database primary keys</li>
            <li>• Combine fields: <code>key={`${type}-${id}`}</code></li>
            <li>• UUIDs for new items</li>
            <li>• Keys that don't change unless item changes</li>
          </ul>
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <h4 className="text-purple-800 font-semibold mb-2">Why Keys Matter:</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <div className="bg-purple-100 p-3 rounded">
            <h5 className="font-medium text-purple-800">Performance</h5>
            <p className="text-purple-700 mt-1">React can efficiently update only changed items</p>
          </div>
          <div className="bg-purple-100 p-3 rounded">
            <h5 className="font-medium text-purple-800">State Preservation</h5>
            <p className="text-purple-700 mt-1">Component state stays with the correct items</p>
          </div>
          <div className="bg-purple-100 p-3 rounded">
            <h5 className="font-medium text-purple-800">Animation</h5>
            <p className="text-purple-700 mt-1">Smooth transitions when items move</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeysDemo;