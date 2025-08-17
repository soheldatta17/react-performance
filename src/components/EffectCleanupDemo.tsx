import React, { useState, useEffect, useRef } from 'react';
import { Timer, Wifi, Volume2, Play, Square, Trash2 } from 'lucide-react';

const EffectCleanupDemo: React.FC = () => {
  const [showTimer, setShowTimer] = useState(false);
  const [showDataFetcher, setShowDataFetcher] = useState(false);
  const [showEventListener, setShowEventListener] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-blue-800 font-semibold mb-2">Effect Cleanup</h3>
        <p className="text-blue-700 text-sm leading-relaxed">
          Always clean up side effects to prevent memory leaks and unexpected behavior. 
          This includes timers, event listeners, subscriptions, and network requests.
        </p>
      </div>

      <div className="space-y-4">
        {/* Timer Example */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="flex items-center font-medium">
              <Timer className="w-4 h-4 mr-2" />
              Timer Cleanup
            </h4>
            <button
              onClick={() => setShowTimer(!showTimer)}
              className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                showTimer 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {showTimer ? <Square className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
              {showTimer ? 'Stop Timer' : 'Start Timer'}
            </button>
          </div>
          {showTimer && <TimerComponent />}
        </div>

        {/* Data Fetching Example */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="flex items-center font-medium">
              <Wifi className="w-4 h-4 mr-2" />
              Network Request Cleanup
            </h4>
            <button
              onClick={() => setShowDataFetcher(!showDataFetcher)}
              className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                showDataFetcher 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {showDataFetcher ? <Trash2 className="w-4 h-4 mr-1" /> : <Wifi className="w-4 h-4 mr-1" />}
              {showDataFetcher ? 'Stop Fetching' : 'Start Fetching'}
            </button>
          </div>
          {showDataFetcher && <DataFetcher />}
        </div>

        {/* Event Listener Example */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="flex items-center font-medium">
              <Volume2 className="w-4 h-4 mr-2" />
              Event Listener Cleanup
            </h4>
            <button
              onClick={() => setShowEventListener(!showEventListener)}
              className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                showEventListener 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              {showEventListener ? <Square className="w-4 h-4 mr-1" /> : <Volume2 className="w-4 h-4 mr-1" />}
              {showEventListener ? 'Stop Listening' : 'Start Listening'}
            </button>
          </div>
          {showEventListener && <EventListenerComponent />}
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h4 className="text-green-800 font-semibold mb-2">Cleanup Patterns:</h4>
        <pre className="bg-green-100 p-3 rounded text-sm overflow-x-auto">
{`useEffect(() => {
  // Setup
  const timer = setInterval(() => {
    console.log('tick');
  }, 1000);

  const controller = new AbortController();
  
  const handleResize = () => console.log('resized');
  window.addEventListener('resize', handleResize);

  // Cleanup function
  return () => {
    clearInterval(timer);           // Clear timers
    controller.abort();            // Cancel requests
    window.removeEventListener(    // Remove listeners
      'resize', 
      handleResize
    );
  };
}, []);`}
        </pre>
      </div>
    </div>
  );
};

// Timer component with cleanup
const TimerComponent: React.FC = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log('⏰ Timer started');
    const timer = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // Cleanup function
    return () => {
      console.log('🧹 Timer cleaned up');
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <span className="text-blue-800">Timer: {seconds} seconds</span>
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

// Data fetcher with AbortController
const DataFetcher: React.FC = () => {
  const [data, setData] = useState<string>('Loading...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    console.log('📡 Starting data fetch');

    const fetchData = async () => {
      try {
        // Simulate API call with delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        if (!controller.signal.aborted) {
          setData('Data loaded successfully!');
          setLoading(false);
          console.log('✅ Data fetch completed');
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setData('Error loading data');
          setLoading(false);
          console.log('❌ Data fetch failed');
        }
      }
    };

    fetchData();

    // Cleanup function
    return () => {
      console.log('🧹 Aborting data fetch');
      controller.abort();
    };
  }, []);

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
      <div className="flex items-center justify-between">
        <span className="text-green-800">{data}</span>
        {loading && <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin"></div>}
      </div>
    </div>
  );
};

// Event listener component
const EventListenerComponent: React.FC = () => {
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [keyPresses, setKeyPresses] = useState(0);

  useEffect(() => {
    console.log('👂 Event listeners added');

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
      console.log('🔄 Window resized');
    };

    const handleKeyPress = (event: KeyboardEvent) => {
      setKeyPresses(prev => prev + 1);
      console.log('⌨️ Key pressed:', event.key);
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('keydown', handleKeyPress);

    // Cleanup function
    return () => {
      console.log('🧹 Event listeners removed');
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  return (
    <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
      <div className="space-y-2 text-purple-800">
        <div>Window size: {windowSize.width} x {windowSize.height}</div>
        <div>Key presses: {keyPresses}</div>
        <div className="text-xs text-purple-600">Try resizing the window or pressing keys!</div>
      </div>
    </div>
  );
};

export default EffectCleanupDemo;