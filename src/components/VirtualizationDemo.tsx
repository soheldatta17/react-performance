import React, { useState } from 'react';
import { FixedSizeList as List } from 'react-window';
import { List as ListIcon, Zap } from 'lucide-react';

// Generate large dataset
const generateItems = (count: number) => 
  Array.from({ length: count }, (_, index) => ({
    id: index,
    name: `Item ${index + 1}`,
    description: `This is the description for item number ${index + 1}`,
    value: Math.floor(Math.random() * 1000)
  }));

interface ItemData {
  id: number;
  name: string;
  description: string;
  value: number;
}

// Row component for virtualized list
const Row: React.FC<{ index: number; style: any; data: ItemData[] }> = ({ index, style, data }) => (
  <div style={style} className="flex items-center p-2 border-b border-gray-200 hover:bg-gray-50">
    <div className="flex-1">
      <div className="flex items-center justify-between">
        <span className="font-medium text-gray-800">{data[index].name}</span>
        <span className="text-blue-600 font-semibold">${data[index].value}</span>
      </div>
      <p className="text-sm text-gray-600">{data[index].description}</p>
    </div>
  </div>
);

// Regular list component (non-virtualized)
const RegularList: React.FC<{ items: ItemData[] }> = ({ items }) => {
  console.log(`🔴 Rendering ${items.length} regular list items`);
  
  return (
    <div className="h-64 overflow-y-auto border border-red-300 rounded-lg">
      {items.map((item) => (
        <div key={item.id} className="flex items-center p-2 border-b border-gray-200 hover:bg-gray-50">
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-800">{item.name}</span>
              <span className="text-blue-600 font-semibold">${item.value}</span>
            </div>
            <p className="text-sm text-gray-600">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

const VirtualizationDemo: React.FC = () => {
  const [itemCount, setItemCount] = useState(100);
  const [showVirtualized, setShowVirtualized] = useState(true);
  
  const items = generateItems(itemCount);

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-800 font-semibold mb-2">What is List Virtualization?</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          Virtualization renders only the visible items in a large list, dramatically improving 
          performance for lists with thousands of items. Instead of rendering all items, it only 
          renders what fits in the viewport.
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-medium mb-4">Demo Controls</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Items
            </label>
            <select
              value={itemCount}
              onChange={(e) => setItemCount(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={100}>100 items</option>
              <option value={1000}>1,000 items</option>
              <option value={10000}>10,000 items</option>
              <option value={50000}>50,000 items</option>
            </select>
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rendering Method
            </label>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowVirtualized(true)}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  showVirtualized
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Zap className="w-4 h-4 mr-2" />
                Virtualized
              </button>
              <button
                onClick={() => setShowVirtualized(false)}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                  !showVirtualized
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <ListIcon className="w-4 h-4 mr-2" />
                Regular
              </button>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h5 className="font-medium">
              {showVirtualized ? 'Virtualized List' : 'Regular List'} 
              ({itemCount.toLocaleString()} items)
            </h5>
            <div className="text-sm text-gray-600">
              {showVirtualized ? '✅ Only visible items rendered' : '❌ All items rendered in DOM'}
            </div>
          </div>
          
          {showVirtualized ? (
            <List
              height={256}
              itemCount={itemCount}
              itemSize={60}
              itemData={items}
              className="border border-green-300 rounded-lg"
            >
              {Row}
            </List>
          ) : (
            <RegularList items={itemCount > 1000 ? items.slice(0, 1000) : items} />
          )}
          
          {!showVirtualized && itemCount > 1000 && (
            <p className="text-red-600 text-sm mt-2">
              ⚠️ Regular list limited to 1000 items to prevent browser freeze
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={`p-3 rounded-lg ${showVirtualized ? 'bg-green-50 border border-green-200' : 'bg-gray-100'}`}>
            <h6 className="font-medium text-green-800 mb-1">Virtualized Benefits:</h6>
            <ul className="text-sm text-green-700 space-y-1">
              <li>• Renders only ~10-20 visible items</li>
              <li>• Constant performance regardless of list size</li>
              <li>• Smooth scrolling even with 100k+ items</li>
              <li>• Lower memory usage</li>
            </ul>
          </div>
          
          <div className={`p-3 rounded-lg ${!showVirtualized ? 'bg-red-50 border border-red-200' : 'bg-gray-100'}`}>
            <h6 className="font-medium text-red-800 mb-1">Regular List Issues:</h6>
            <ul className="text-sm text-red-700 space-y-1">
              <li>• Renders ALL items in DOM</li>
              <li>• Performance degrades with more items</li>
              <li>• High memory usage</li>
              <li>• Can freeze browser with large datasets</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">
            <strong>Try this:</strong> Switch between virtualized and regular lists with different item counts. 
            Notice how the virtualized list maintains smooth performance even with 50,000 items!
          </p>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-green-800 font-semibold mb-2">Code Example:</h4>
        <pre className="bg-green-100 p-3 rounded text-sm overflow-x-auto">
{`import { FixedSizeList as List } from 'react-window';

// Row component
const Row = ({ index, style, data }) => (
  <div style={style}>
    {data[index].name}
  </div>
);

// Virtualized list
<List
  height={400}        // Container height
  itemCount={10000}   // Total items
  itemSize={50}       // Height per item
  itemData={items}    // Your data
>
  {Row}
</List>`}
        </pre>
      </div>
    </div>
  );
};

export default VirtualizationDemo;