"use client";
import { useState } from 'react';
import MenuBar from './components/MenuBar';
import TabBar from './components/TabBar';
import EditorPane from './components/EditorPane';
import MessagesPanel from './components/MessagesPanel';
import TestCasesPanel from './components/TestCasesPanel';
import StatusBar from './components/StatusBar';

function App() {
  const [tabs] = useState([
    { id: '1', name: 'Untitled-1', active: true },
  ]);

  const [cursorPosition] = useState({ line: 1, column: 1 });

  return (
    <div className="h-screen flex flex-col bg-gray-100 text-gray-900">
      <MenuBar title="Untitled-1 - CP Editor" />
      <TabBar tabs={tabs} />

      <div className="flex-1 flex overflow-hidden p-4 gap-4">
        <div className="flex-1 flex flex-col min-w-0 gap-4">
          <EditorPane />
          <StatusBar line={cursorPosition.line} column={cursorPosition.column} />
        </div>

        <div className="w-[500px] flex flex-col gap-4">
          <div className="h-[40%] min-h-[200px]">
            <MessagesPanel />
          </div>
          <div className="flex-1 min-h-0">
            <TestCasesPanel />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
