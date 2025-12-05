interface StatusBarProps {
  line: number;
  column: number;
}

export default function StatusBar({ line, column }: StatusBarProps) {
  return (
    <div className="bg-gray-50 text-gray-700 px-4 py-3 flex items-center justify-between text-xs border-t border-gray-200 font-medium">
      <div className="text-gray-600">Line {line}, Column {column}</div>
      <div className="flex space-x-4">
        <button className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded transition-colors">Compile</button>
        <button className="px-3 py-1 bg-green-50 hover:bg-green-100 text-green-600 rounded transition-colors">Run</button>
        <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors">Compile and Run</button>
      </div>
    </div>
  );
}
