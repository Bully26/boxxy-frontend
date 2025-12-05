interface MenuBarProps {
  title: string;
}

export default function MenuBar({ title }: MenuBarProps) {
  const menuItems = ['File', 'Edit', 'Actions', 'View', 'Options', 'Help'];

  return (
    <div className="bg-white border-b border-gray-200 text-gray-900 shadow-sm">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-4">
          {menuItems.map((item) => (
            <button
              key={item}
              className="px-3 py-1 text-sm font-medium hover:bg-blue-50 rounded transition-colors text-gray-700"
            >
              {item}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <button className="w-8 h-8 hover:bg-gray-100 rounded flex items-center justify-center text-gray-600">
            _
          </button>
          <button className="w-8 h-8 hover:bg-gray-100 rounded flex items-center justify-center text-gray-600">
            □
          </button>
          <button className="w-8 h-8 hover:bg-red-100 rounded flex items-center justify-center text-gray-600 hover:text-red-600 transition-colors">
            ×
          </button>
        </div>
      </div>
      <div className="px-4 text-center text-sm py-2 border-t border-gray-100 bg-gray-50 font-medium text-gray-700">
        {title}
      </div>
    </div>
  );
}
