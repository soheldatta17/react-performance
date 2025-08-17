import React, { Suspense, useState } from 'react';
import { BookOpen, Zap, Code, Monitor, ArrowRight } from 'lucide-react';
import RenderCounter from './components/RenderCounter';
import LazyLoadingDemo from './components/LazyLoadingDemo';
import MemoDemo from './components/MemoDemo';
import UseMemoDemo from './components/UseMemoDemo';
import UseCallbackDemo from './components/UseCallbackDemo';
import VirtualizationDemo from './components/VirtualizationDemo';
import ContextOptimizationDemo from './components/ContextOptimizationDemo';
import KeysDemo from './components/KeysDemo';
import EffectCleanupDemo from './components/EffectCleanupDemo';
import AnonymousFunctionsDemo from './components/AnonymousFunctionsDemo';

// Lazy loaded component for code splitting demo
const CodeSplittingDemo = React.lazy(() => import('./components/CodeSplittingDemo'));

interface SectionProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, icon, description, children }) => (
  <section className="bg-white rounded-lg shadow-lg p-6 mb-8">
    <div className="flex items-center mb-4">
      <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg mr-3">
        {icon}
      </div>
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <p className="text-gray-600 text-sm mt-1">{description}</p>
      </div>
    </div>
    <div className="border-t pt-4">
      {children}
    </div>
  </section>
);

function App() {
  const [activeSection, setActiveSection] = useState<string>('lazy-loading');

  const sections = [
    { id: 'lazy-loading', title: 'Lazy Loading', icon: <Code className="w-5 h-5 text-blue-600" /> },
    { id: 'memo', title: 'React.memo', icon: <Monitor className="w-5 h-5 text-blue-600" /> },
    { id: 'use-memo', title: 'useMemo', icon: <Zap className="w-5 h-5 text-blue-600" /> },
    { id: 'use-callback', title: 'useCallback', icon: <ArrowRight className="w-5 h-5 text-blue-600" /> },
    { id: 'code-splitting', title: 'Code Splitting', icon: <Code className="w-5 h-5 text-blue-600" /> },
    { id: 'virtualization', title: 'Virtualization', icon: <Monitor className="w-5 h-5 text-blue-600" /> },
    { id: 'context', title: 'Context Optimization', icon: <Zap className="w-5 h-5 text-blue-600" /> },
    { id: 'anonymous', title: 'Anonymous Functions', icon: <ArrowRight className="w-5 h-5 text-blue-600" /> },
    { id: 'keys', title: 'List Keys', icon: <Code className="w-5 h-5 text-blue-600" /> },
    { id: 'effects', title: 'Effect Cleanup', icon: <Monitor className="w-5 h-5 text-blue-600" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="w-12 h-12 text-blue-600 mr-4" />
            <h1 className="text-4xl font-bold text-gray-800">React Performance Masterclass</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn and practice React optimization techniques with interactive demos and real-time performance monitoring.
          </p>
          <RenderCounter componentName="App" />
        </header>

        {/* Navigation */}
        <nav className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
                  activeSection === section.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-blue-50 shadow-md'
                }`}
              >
                {section.icon}
                <span className="ml-2">{section.title}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Content */}
        <main className="max-w-6xl mx-auto">
          {activeSection === 'lazy-loading' && (
            <Section
              title="Lazy Loading with React.lazy"
              icon={<Code className="w-5 h-5 text-blue-600" />}
              description="Load components only when needed to reduce initial bundle size"
            >
              <LazyLoadingDemo />
            </Section>
          )}

          {activeSection === 'memo' && (
            <Section
              title="React.memo for Component Memoization"
              icon={<Monitor className="w-5 h-5 text-blue-600" />}
              description="Prevent unnecessary re-renders when props haven't changed"
            >
              <MemoDemo />
            </Section>
          )}

          {activeSection === 'use-memo' && (
            <Section
              title="useMemo for Expensive Calculations"
              icon={<Zap className="w-5 h-5 text-blue-600" />}
              description="Memoize expensive computations to avoid recalculation"
            >
              <UseMemoDemo />
            </Section>
          )}

          {activeSection === 'use-callback' && (
            <Section
              title="useCallback for Function Memoization"
              icon={<ArrowRight className="w-5 h-5 text-blue-600" />}
              description="Memoize callback functions to prevent child re-renders"
            >
              <UseCallbackDemo />
            </Section>
          )}

          {activeSection === 'code-splitting' && (
            <Section
              title="Code Splitting"
              icon={<Code className="w-5 h-5 text-blue-600" />}
              description="Split your code into smaller chunks for better loading performance"
            >
              <Suspense fallback={
                <div className="flex items-center justify-center p-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="ml-2">Loading Code Splitting Demo...</span>
                </div>
              }>
                <CodeSplittingDemo />
              </Suspense>
            </Section>
          )}

          {activeSection === 'virtualization' && (
            <Section
              title="List Virtualization"
              icon={<Monitor className="w-5 h-5 text-blue-600" />}
              description="Efficiently render large lists by only rendering visible items"
            >
              <VirtualizationDemo />
            </Section>
          )}

          {activeSection === 'context' && (
            <Section
              title="Context API Optimization"
              icon={<Zap className="w-5 h-5 text-blue-600" />}
              description="Optimize Context usage to prevent unnecessary re-renders"
            >
              <ContextOptimizationDemo />
            </Section>
          )}

          {activeSection === 'anonymous' && (
            <Section
              title="Avoiding Anonymous Functions"
              icon={<ArrowRight className="w-5 h-5 text-blue-600" />}
              description="Learn why anonymous functions cause re-renders and how to fix them"
            >
              <AnonymousFunctionsDemo />
            </Section>
          )}

          {activeSection === 'keys' && (
            <Section
              title="Proper List Keys"
              icon={<Code className="w-5 h-5 text-blue-600" />}
              description="Use proper keys for efficient list reconciliation"
            >
              <KeysDemo />
            </Section>
          )}

          {activeSection === 'effects' && (
            <Section
              title="Effect Cleanup"
              icon={<Monitor className="w-5 h-5 text-blue-600" />}
              description="Prevent memory leaks by cleaning up timers and subscriptions"
            >
              <EffectCleanupDemo />
            </Section>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 py-8 border-t border-gray-200">
          <p className="text-gray-600">
            Open your browser's console to see render logs and performance metrics!
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;