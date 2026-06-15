import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Terminal, ChevronDown, Settings, Check, Plus, FolderGit2, Search, Sparkles, LogOut, HelpCircle, KeyRound, MessageSquare, Menu } from "lucide-react";
import { cn } from "../../lib/utils";
import { Dropdown, DropdownItem, DropdownSeparator } from "../ui/Dropdown";

const initialProjects = [
  { id: 1, name: "Webuildy AI", owner: "Personal", status: "Production" },
  { id: 2, name: "Portfolio Bot", owner: "Personal", status: "Development" },
  { id: 3, name: "Client Demo", owner: "Personal", status: "Staging" },
  { id: 4, name: "Internal Support", owner: "Personal", status: "Production" },
];

export function DashboardTopbar() {
  const location = useLocation();
  const [activeProject, setActiveProject] = useState(initialProjects[0]);
  const [searchProjectQuery, setSearchProjectQuery] = useState("");
  const [projectsList, setProjectsList] = useState(initialProjects);

  const isNavActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  const handleSelectProject = (proj: typeof initialProjects[0]) => {
    setActiveProject(proj);
  };

  const filteredProjects = projectsList.filter(p => 
    p.name.toLowerCase().includes(searchProjectQuery.toLowerCase())
  );

  const triggerSearchClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering dropdown click closure
  };

  const handleTriggerCreateProject = () => {
    window.dispatchEvent(new CustomEvent("open-modal", { detail: { type: "create-project" } }));
  };

  return (
    <header className="h-14 shrink-0 flex items-center justify-between px-3 sm:px-4 lg:px-6 bg-white/80 backdrop-blur border-b border-slate-200/60 z-20 relative">
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={() => window.dispatchEvent(new Event("toggle-sidebar"))}
          className="lg:hidden p-1.5 -ml-1 text-slate-500 hover:text-slate-800 rounded-lg focus:outline-none focus:bg-slate-100 mr-1 cursor-pointer shrink-0"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Link to="/dashboard" className="flex items-center gap-2 shrink-0">
          <Terminal className="w-4.5 h-4.5 text-[#0a152d]" strokeWidth={2.5} />
          <span className="font-semibold text-[14px] text-[#0f172a] font-display tracking-tight hidden xs:inline sm:inline">Token-in</span>
        </Link>
        <div className="h-5 w-px bg-slate-200 mx-0.5 sm:mx-1 shrink-0"></div>
        
        {/* Project Selector - Custom Premium Dropdown System */}
        <Dropdown
          trigger={
            <button className="flex items-center gap-1.5 hover:bg-slate-50 px-2 py-1.5 -ml-2 rounded-lg transition-colors cursor-pointer text-left">
              <span className="text-[12px] text-slate-400 font-medium">{activeProject.owner}</span>
              <span className="text-slate-300">/</span>
              <span className="text-[13px] font-bold text-slate-800">{activeProject.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>
          }
          dropdownClassName="w-64"
        >
          {/* Project List dropdown content */}
          <div className="p-1" data-lenis-prevent>
            {/* Search Input inline */}
            <div className="flex items-center gap-2 px-2.5 py-2 border-b border-slate-100 bg-slate-50/50 rounded-t-xl" onClick={triggerSearchClick}>
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchProjectQuery}
                onChange={(e) => setSearchProjectQuery(e.target.value)}
                placeholder="Cari project..."
                className="w-full bg-transparent border-none text-[11.5px] text-slate-800 outline-none placeholder:text-slate-400 font-medium"
              />
            </div>

            <div className="px-2 pt-2.5 pb-1 select-none">
              <span className="text-[9.5px] font-extrabold text-slate-400 uppercase tracking-widest block">Workspaces</span>
            </div>

            <div className="space-y-0.5 max-h-48 overflow-y-auto mt-1" data-lenis-prevent>
              {filteredProjects.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-400">Project tidak ditemukan</div>
              ) : (
                filteredProjects.map((p) => {
                  const isSelected = p.id === activeProject.id;
                  return (
                    <DropdownItem
                      key={p.id}
                      selected={isSelected}
                      onClick={() => handleSelectProject(p)}
                      className="px-2.5 py-2.5"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FolderGit2 className="w-4 h-4 text-slate-400 shrink-0" />
                        <div className="flex flex-col min-w-0 text-left">
                          <span className="font-semibold text-slate-850 truncate leading-tight block">{p.name}</span>
                          <span className="text-[10px] text-slate-400 font-normal leading-tight mt-0.5">{p.status}</span>
                        </div>
                      </div>
                    </DropdownItem>
                  );
                })
              )}
            </div>

            <DropdownSeparator />

            {/* Shortcut callback to centrally declared modal */}
            <DropdownItem
              onClick={handleTriggerCreateProject}
              className="text-[#0a152d] hover:bg-slate-50 py-2.5 font-bold"
            >
              <Plus className="w-4 h-4 text-[#0a152d]" strokeWidth={2.5} /> Create Project
            </DropdownItem>
          </div>
        </Dropdown>
      </div>

      <div className="flex items-center gap-6">
        <nav className="hidden sm:flex items-center gap-5 text-[13px] font-semibold text-slate-600">
          <Link to="/dashboard/playground" className={cn("transition-colors", isNavActive("/dashboard/playground") ? "text-[#0a152d]" : "text-slate-500 hover:text-slate-900")}>Playground</Link>
          <Link to="/dashboard/api-keys" className={cn("transition-colors", isNavActive("/dashboard/api-keys") ? "text-[#0a152d]" : "text-slate-500 hover:text-slate-900")}>API Keys</Link>
          <Link to="/dashboard" className={cn("transition-colors", (isNavActive("/dashboard") && !isNavActive("/dashboard/playground") && !isNavActive("/dashboard/api-keys") && !isNavActive("/dashboard/docs")) ? "text-[#0a152d]" : "text-slate-500 hover:text-slate-900")}>Dashboard</Link>
          <span className="text-slate-200">|</span>
          <span className="text-slate-500 text-[11px] font-mono bg-slate-50 border border-slate-250/60 px-1.5 py-0.5 rounded leading-none shrink-0" title="Active Project Mode">
            {activeProject.status}
          </span>
        </nav>
        
        <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>

        <div className="flex items-center gap-3">
          {/* Settings Trigger Link */}
          <Link to="/dashboard/settings" title="Settings" className="text-slate-400 hover:text-slate-755 transition-colors">
            <Settings className="w-4 h-4" />
          </Link>
          
          {/* User Menu - Custom Dropdown */}
          <Dropdown
            trigger={
              <button className="w-7.5 h-7.5 rounded-full overflow-hidden ml-1 border border-slate-205 shadow-sm hover:border-slate-300 transition-colors cursor-pointer">
                <img src="https://ui-avatars.com/api/?name=User&background=f1f5f9&color=64748b" alt="User Avatar" className="w-full h-full object-cover" />
              </button>
            }
            align="right"
            dropdownClassName="w-48"
          >
            <div className="px-3.5 py-2.5">
              <span className="text-[12px] font-bold text-slate-800 block">Personal Account</span>
              <span className="text-[10px] text-slate-500 mt-0.5 block truncate">yudannnnn80@gmail.com</span>
            </div>
            <DropdownSeparator />
            <DropdownItem onClick={() => window.open("/docs", "_blank")}>
              <HelpCircle className="w-4 h-4 text-slate-400" /> Docs & Support
            </DropdownItem>
            <DropdownItem onClick={() => window.location.href = "/dashboard/settings"}>
              <Settings className="w-4 h-4 text-slate-400" /> Account Settings
            </DropdownItem>
            <DropdownSeparator />
            <DropdownItem onClick={() => alert("Logout mock action.")} danger>
              <LogOut className="w-4 h-4" /> Logout
            </DropdownItem>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
