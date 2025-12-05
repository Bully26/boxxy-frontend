interface Message {
  id: string;
  text: string;
  type: 'error' | 'warning' | 'info';
}

interface MessagesPanelProps {
  messages?: Message[];
  language?: string;
  onClear?: () => void;
  onLanguageChange?: (lang: string) => void;
}

export default function MessagesPanel({
  messages = [],
  language = 'C++',
  onClear,
  onLanguageChange,
}: MessagesPanelProps) {
  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
        <span className="text-sm font-semibold text-gray-900">Messages</span>
        <div className="flex items-center space-x-2">
          <button
            onClick={onClear}
            className="px-3 py-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 rounded transition-colors font-medium"
          >
            Clear
          </button>
          <button
            onClick={() => onLanguageChange?.(language)}
            className="px-3 py-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 rounded transition-colors font-medium"
          >
            {language}
          </button>
        </div>
      </div>
      <div className="flex-1 bg-gray-50 text-gray-700 p-4 overflow-auto font-mono text-sm">
        {messages.length === 0 ? (
          <div className="text-gray-400 text-center py-8">No messages</div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className="mb-2 text-gray-600">
              {msg.text}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
