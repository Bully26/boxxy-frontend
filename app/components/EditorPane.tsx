"use client";
import { useState } from 'react';

interface EditorPaneProps {
  initialContent?: string;
  onChange?: (content: string) => void;
}

export default function EditorPane({ initialContent = '', onChange }: EditorPaneProps) {
  const [content, setContent] = useState(initialContent);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    onChange?.(newContent);
  };

  const lines = content.split('\n').length;

  return (
    <div className="flex h-full bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
      <div className="bg-gray-50 text-gray-500 text-right pr-4 py-3 min-w-[60px] select-none border-r border-gray-200">
        {Array.from({ length: Math.max(lines, 20) }, (_, i) => (
          <div key={i + 1} className="text-sm leading-6 font-mono">
            {i + 1}
          </div>
        ))}
      </div>
      <textarea
        value={content}
        onChange={handleChange}
        className="flex-1 bg-white text-gray-900 p-4 font-mono text-sm leading-6 resize-none outline-none placeholder-gray-400"
        spellCheck={false}
        placeholder="Start coding..."
      />
    </div>
  );
}
