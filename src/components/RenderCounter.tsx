import React, { useRef, useEffect } from 'react';
import { Activity } from 'lucide-react';

interface RenderCounterProps {
  componentName: string;
  showIcon?: boolean;
}

const RenderCounter: React.FC<RenderCounterProps> = ({ componentName, showIcon = true }) => {
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
    console.log(`🔄 ${componentName} rendered ${renderCount.current} times`);
  });

  return (
    <div className="inline-flex items-center bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
      {showIcon && <Activity className="w-3 h-3 mr-1" />}
      <span>{componentName}: {renderCount.current} renders</span>
    </div>
  );
};

export default RenderCounter;