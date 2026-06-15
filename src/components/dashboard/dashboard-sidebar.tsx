import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, BarChart3, ClipboardList, 
  Terminal, KeyRound, Plug, Boxes, Settings, X
} from "lucide-react";

const navGroups = [
  {
    title: "Metrics",
    items: [
      { label: "Overview", path: "/dashboard", icon: LayoutDashboard },
      { label: "Usage", path: "/dashboard/usage", icon: BarChart3 },
      { label: "Logs", path: "/dashboard/logs", icon: ClipboardList },
    ]
  },
  {
    title: "Build",
    items: [
      { label: "Playground", path: "/dashboard/playground", icon: Terminal },
      { label: "API Keys", path: "/dashboard/api-keys", icon: KeyRound },
      { label: "Providers", path: "/dashboard/providers", icon: Plug },
      { label: "Projects", path: "/dashboard/projects", icon: Boxes },
    ]
  },
  {
    title: "Account",
    items: [
      { label: "Settings", path: "/dashboard/settings", icon: Settings },
    ]
  }
];

export function DashboardSidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleToggle = () => setIsOpen(prev => !prev);
    const handleClose = () => setIsOpen(false);

    window.addEventListener("toggle-sidebar", handleToggle);
    window.addEventListener("close-sidebar", handleClose);

    // Auto-close sidebar on router navigation
    handleClose();

    return () => {
      window.removeEventListener("toggle-sidebar", handleToggle);
      window.removeEventListener("close-sidebar", handleClose);
    };
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Backdrop shadow for mobile drawer view */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[45] lg:hidden transition-opacity duration-300"
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 bg-[#f8fafc] border-r border-[#0000000a] z-[50] flex flex-col h-full w-[240px]
        transition-transform duration-300 ease-out lg:translate-x-0 lg:static lg:w-[232px] lg:z-auto lg:h-auto
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        {/* Mobile Header indicator inside Sidebar */}
        <div className="h-14 items-center justify-between px-5 border-b border-slate-200/50 flex lg:hidden shrink-0">
          <span className="font-semibold text-slate-800 text-[13px] tracking-tight">Navigation</span>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto" data-lenis-prevent>
          {navGroups.map((group, i) => (
            <div key={i}>
              <div className="px-3 mb-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                {group.title}
              </div>
              <div className="space-y-0.5">
                {group.items.map(item => {
                  const active = isActive(item.path);
                  const Icon = item.icon;
                  return (
                    <Link 
                      key={item.path}
                      to={item.path} 
                      className={`flex h-8 items-center gap-2.5 rounded-[10px] px-3 text-[13px] font-medium transition-colors ${
                        active 
                          ? "bg-[#eef2ff] text-[#0a152d]"
                          : "text-slate-600 hover:text-[#0f172a] hover:bg-slate-200/50"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? 'text-[#0a152d]' : 'text-slate-400'}`} strokeWidth={active ? 2.5 : 2} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
