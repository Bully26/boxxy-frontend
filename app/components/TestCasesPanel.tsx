"use client";
import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface TestCase {
  id: string;
  input: string;
  output: string;
  expected: string;
  passed?: boolean;
}

interface TestCasesPanelProps {
  testCases?: TestCase[];
  checker?: string;
  onAddTest?: () => void;
  onRunTest?: (id: string) => void;
  onDeleteTest?: (id: string) => void;
}

export default function TestCasesPanel({
  testCases = [{ id: '1', input: '2576917', output: '', expected: '', passed: false }],
  checker = 'Ignore trailing spaces',
  onAddTest,
  onRunTest,
  onDeleteTest,
}: TestCasesPanelProps) {
  const [activeTab, setActiveTab] = useState<'input' | 'output' | 'expected'>('input');
  const [selectedTestId, setSelectedTestId] = useState(testCases[0]?.id || '1');

  const selectedTest = testCases.find((t) => t.id === selectedTestId) || testCases[0];
  const passedTests = testCases.filter((t) => t.passed).length;

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <span className="text-sm font-semibold text-gray-900">Test Cases</span>
          <span className="text-xs text-gray-600">
            <span className="text-green-600 font-semibold">{passedTests}</span> / {testCases.length}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={onAddTest}
            className="px-3 py-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 rounded transition-colors font-medium"
          >
            Add Test
          </button>
          <button className="px-3 py-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 rounded transition-colors flex items-center space-x-1 font-medium">
            <span>More</span>
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-medium text-gray-700">Checker:</span>
          <button className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors flex items-center space-x-1">
            <span>{checker}</span>
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>
        <button className="px-3 py-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 rounded transition-colors font-medium">
          Add Checker
        </button>
      </div>

      <div className="flex items-center space-x-2 px-4 py-2 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center space-x-1">
          <Check className="w-4 h-4 text-gray-400" />
          <span className="text-xs font-medium text-gray-700">Input #{selectedTestId}</span>
        </div>
        <button
          onClick={() => onRunTest?.(selectedTestId)}
          className="px-3 py-1 text-xs bg-green-50 hover:bg-green-100 text-green-600 rounded transition-colors font-medium"
        >
          Run
        </button>
        <button
          onClick={() => setActiveTab('output')}
          className={`px-3 py-1 text-xs rounded transition-colors font-medium ${activeTab === 'output'
              ? 'bg-blue-100 text-blue-600'
              : 'text-gray-600 hover:bg-gray-100'
            }`}
        >
          Output #{selectedTestId}
        </button>
        <span className="text-xs text-gray-400">**</span>
        <button
          onClick={() => setActiveTab('expected')}
          className={`px-3 py-1 text-xs rounded transition-colors font-medium ${activeTab === 'expected'
              ? 'bg-blue-100 text-blue-600'
              : 'text-gray-600 hover:bg-gray-100'
            }`}
        >
          Expected #{selectedTestId}
        </button>
        <button
          onClick={() => onDeleteTest?.(selectedTestId)}
          className="px-2 py-1 text-xs text-red-600 hover:text-red-700 transition-colors font-medium"
        >
          Del
        </button>
      </div>

      <div className="flex-1 bg-gray-50 p-4 overflow-auto">
        <textarea
          value={
            activeTab === 'input'
              ? selectedTest?.input
              : activeTab === 'output'
                ? selectedTest?.output
                : selectedTest?.expected
          }
          className="w-full h-full bg-white text-gray-900 font-mono text-sm resize-none outline-none border border-gray-200 rounded p-3"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
