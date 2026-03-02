import { 
  Home, FolderKanban, CheckSquare, Map, Users, 
  ShoppingCart, FileText, Key, GitCommit, BarChart2, MessageSquareWarning,
  MessageSquare, Settings, Bell, ChevronDown
} from 'lucide-react';
import clsx from 'clsx';

export const Sidebar = () => {
  return (
    <aside className="w-64 max-w-[260px] flex flex-col h-full border-r border-koela-border bg-white overflow-y-auto hidden md:flex">
      <div className="p-4 flex items-center space-x-2">
        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold text-xs">
          K
        </div>
        <span className="font-semibold text-koela-text">Koela UI</span>
        <ChevronDown size={14} className="ml-auto text-koela-muted cursor-pointer" />
      </div>

      <div className="flex-1 py-4">
          <MenuSection title="Workspace">
            <MenuItem icon={<Home size={18} />} label="Overview" />
            <MenuItem icon={<FolderKanban size={18} />} label="Projects" />
            <MenuItem icon={<CheckSquare size={18} />} label="Tasks" />
            <MenuItem icon={<Map size={18} />} label="Roadmap" />
            <MenuItem icon={<Users size={18} />} label="Audience" />
            <MenuItem icon={<ShoppingCart size={18} />} label="Orders" />
          </MenuSection>

          <MenuSection title="Resources">
            <MenuItem icon={<FileText size={18} />} label="Documentation" />
            <MenuItem icon={<Key size={18} />} label="API Keys" />
            <MenuItem icon={<GitCommit size={18} />} label="Changelog" />
            <MenuItem icon={<MessageSquareWarning size={18} />} label="Reports" />
          </MenuSection>

          <MenuSection title="Team" collapsable defaultExpanded>
            <MenuItem icon={<Users size={18} />} label="Members" active />
            <div className="ml-9 border-l border-koela-border pl-4 mt-2 space-y-1">
                <SubMenuItem label="Activity Log" />
                <SubMenuItem label="Billing" />
                <SubMenuItem label="Manage" />
                <SubMenuItem label="Roles & Permissions" />
            </div>
          </MenuSection>

          <MenuSection title="Insights">
              <MenuItem icon={<BarChart2 size={18} />} label="Analytics" />
              <MenuItem icon={<FileText size={18} />} label="Reports" />
              <MenuItem icon={<MessageSquare size={18} />} label="User Feedback" />
              <MenuItem icon={<BarChart2 size={18} />} label="Performance" />
          </MenuSection>

          <MenuSection title="Settings">
              <MenuItem icon={<Settings size={18} />} label="General" />
              <MenuItem icon={<Bell size={18} />} label="Notifications" />
          </MenuSection>
      </div>

      <div className="p-4 border-t border-koela-border flex items-center cursor-pointer hover:bg-koela-gray/50 transition-colors">
        <img src="https://i.pravatar.cc/150?u=isaac" alt="Isaac Reed" className="w-8 h-8 rounded-full" />
        <div className="ml-3 flex-1 overflow-hidden">
            <p className="text-sm font-semibold truncate">Isaac Reed</p>
            <p className="text-xs text-koela-muted truncate">@isaacreed</p>
        </div>
        <ChevronDown size={16} className="text-koela-muted" />
      </div>
    </aside>
  );
};

const MenuSection = ({ title, children, collapsable, defaultExpanded }: any) => {
    return (
        <div className="mb-6 px-4">
            <div className="flex items-center justify-between mb-2 cursor-pointer group">
                <h3 className="text-xs font-semibold text-koela-muted uppercase tracking-wider">{title}</h3>
                {collapsable && <ChevronDown size={14} className="text-koela-muted opacity-0 group-hover:opacity-100 transition-opacity" />}
            </div>
            <div className="space-y-1">
                {children}
            </div>
        </div>
    )
}

const MenuItem = ({ icon, label, active }: any) => {
    return (
        <a href="#" className={clsx(
            "flex items-center space-x-3 px-3 py-2 rounded-md text-sm transition-colors",
            active ? "bg-koela-gray text-koela-text font-medium" : "text-koela-muted hover:bg-koela-gray/50 hover:text-koela-text"
        )}>
            <span className={clsx(active ? "text-koela-text" : "text-koela-muted")}>{icon}</span>
            <span>{label}</span>
        </a>
    )
}

const SubMenuItem = ({ label, active }: any) => {
    return (
        <a href="#" className={clsx(
            "block py-1.5 text-xs transition-colors",
            active ? "text-koela-text font-medium" : "text-koela-muted hover:text-koela-text"
        )}>
            {label}
        </a>
    )
}
