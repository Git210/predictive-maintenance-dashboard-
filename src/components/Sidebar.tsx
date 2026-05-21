import {
  LayoutDashboard,
  Truck,
  BarChart3,
  Brain,
  Wrench,
  Network,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export type Page = 'dashboard' | 'fleet' | 'analytics' | 'ml-insights' | 'maintenance' | 'architecture';

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({ currentPage, onPageChange, collapsed, onToggleCollapse }: SidebarProps) {
  const navItems = [
    { id: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'fleet' as Page, label: 'Fleet Monitor', icon: Truck },
    { id: 'analytics' as Page, label: 'Sensor Analytics', icon: BarChart3 },
    { id: 'ml-insights' as Page, label: 'ML Insights', icon: Brain },
    { id: 'maintenance' as Page, label: 'Maintenance', icon: Wrench },
    { id: 'architecture' as Page, label: 'Architecture', icon: Network },
  ];

  return (
    <aside
      className={`bg-gray-900 border-r border-gray-800 flex flex-col transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-56'
      }`}
    >
      <nav className="flex-1 py-4 space-y-1 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50 border border-transparent'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-yellow-400' : ''}`} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <button
        onClick={onToggleCollapse}
        className="p-3 border-t border-gray-800 text-gray-500 hover:text-gray-300 transition-colors flex justify-center"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>
    </aside>
  );
}
