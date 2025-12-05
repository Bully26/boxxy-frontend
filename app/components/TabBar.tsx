interface Tab {
  id: string;
  name: string;
  active: boolean;
}

interface TabBarProps {
  tabs: Tab[];
  onTabChange?: (id: string) => void;
  onTabClose?: (id: string) => void;
}

export default function TabBar({ tabs, onTabChange, onTabClose }: TabBarProps) {
  return (
    <div className="bg-gray-50 border-b border-gray-200 flex px-2 py-1">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`
            px-4 py-2 text-sm cursor-pointer rounded-t-lg font-medium transition-colors
            ${
              tab.active
                ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }
          `}
          onClick={() => onTabChange?.(tab.id)}
        >
          {tab.name}
        </div>
      ))}
    </div>
  );
}
