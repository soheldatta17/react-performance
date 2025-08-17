import React from 'react';
import { Package, Download } from 'lucide-react';

const CodeSplittingDemo: React.FC = () => {
  console.log('🎯 CodeSplittingDemo component loaded dynamically!');

  return (
    <div className="space-y-4">
      <div className="bg-green-100 border border-green-300 rounded-lg p-4">
        <div className="flex items-center mb-2">
          <Package className="w-5 h-5 text-green-600 mr-2" />
          <h3 className="text-green-800 font-semibold">Code Splitting Success!</h3>
        </div>
        <p className="text-green-700 text-sm">
          This component was loaded as a separate JavaScript chunk when you navigated to this section.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-blue-800 font-semibold mb-2">What is Code Splitting?</h4>
        <p className="text-blue-700 text-sm leading-relaxed mb-3">
          Code splitting is the practice of splitting your code into smaller bundles that can be 
          loaded on-demand. This reduces the initial bundle size and improves loading performance.
        </p>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-start">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
            <span className="text-blue-700">Routes can be split into separate chunks</span>
          </div>
          <div className="flex items-start">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
            <span className="text-blue-700">Heavy components can be loaded lazily</span>
          </div>
          <div className="flex items-start">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
            <span className="text-blue-700">Third-party libraries can be split</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-medium mb-3 flex items-center">
          <Download className="w-4 h-4 mr-2" />
          Check Your Network Tab
        </h4>
        <p className="text-sm text-gray-600 mb-3">
          Open your browser's developer tools and look at the Network tab. When you first 
          navigated to this section, you should have seen a new JavaScript chunk being downloaded.
        </p>
        
        <div className="bg-white border rounded-lg p-3">
          <h5 className="font-medium text-sm mb-2">What to look for:</h5>
          <ul className="text-xs space-y-1 text-gray-600">
            <li>• New .js file loaded when switching to this section</li>
            <li>• File name containing "assets" and a hash</li>
            <li>• Smaller initial bundle size compared to bundling everything together</li>
          </ul>
        </div>
      </div>

      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <h4 className="text-purple-800 font-semibold mb-2">Benefits of Code Splitting:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="bg-purple-100 p-3 rounded">
            <h5 className="font-medium text-purple-800">Faster Initial Load</h5>
            <p className="text-purple-700 mt-1">Smaller initial bundle means faster app startup</p>
          </div>
          <div className="bg-purple-100 p-3 rounded">
            <h5 className="font-medium text-purple-800">Better Caching</h5>
            <p className="text-purple-700 mt-1">Unchanged chunks can be cached longer</p>
          </div>
          <div className="bg-purple-100 p-3 rounded">
            <h5 className="font-medium text-purple-800">On-Demand Loading</h5>
            <p className="text-purple-700 mt-1">Load features only when users need them</p>
          </div>
          <div className="bg-purple-100 p-3 rounded">
            <h5 className="font-medium text-purple-800">Parallel Loading</h5>
            <p className="text-purple-700 mt-1">Multiple chunks can be loaded simultaneously</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-green-800 font-semibold mb-2">Code Example:</h4>
        <pre className="bg-green-100 p-3 rounded text-sm overflow-x-auto">
{`// Dynamic import for code splitting
const CodeSplittingDemo = React.lazy(() => 
  import('./components/CodeSplittingDemo')
);

// Use with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <CodeSplittingDemo />
</Suspense>

// Route-based splitting
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));`}
        </pre>
      </div>
    </div>
  );
};

export default CodeSplittingDemo;