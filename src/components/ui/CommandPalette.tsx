import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, LayoutDashboard, BarChart3, ClipboardList, 
  Terminal, KeyRound, Plug, Boxes, Settings, BookOpen,
  Plus, ArrowRight, ShieldCheck, HelpCircle
} from "lucide-react";
import { cn } from "../../lib/utils";

type CommandItem = {
  id: string;
  label: string;
  group: "Navigation" | "Actions" | "Docs / Help";
  icon: React.ComponentType<{ className?: string }>;
  shortcut?: string;
  action: () => void;
};

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Trigger triggers for page dialogs
  onCreateProject?: () => void;
  onCreateApiKey?: () => void;
  onConnectProvider?: () => void;
  onCreateAlias?: () => void;
};

export function CommandPalette({
  open,
  onOpenChange,
  onCreateProject,
  onCreateApiKey,
  onConnectProvider,
  onCreateAlias,
}: CommandPaletteProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Toggle open on Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  // Reset indices on search or reopen
  useEffect(() => {
    if (open) {
      setSearch("");
      setSelectedIndex(0);
      // Let it render first, then focus
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  const items: CommandItem[] = [
    {
      id: "nav-overview",
      label: "Ke Overview Dashboard",
      group: "Navigation",
      icon: LayoutDashboard,
      shortcut: "G O",
      action: () => { navigate("/dashboard"); onOpenChange(false); },
    },
    {
      id: "nav-usage",
      label: "Ke halaman Analytics & Usage",
      group: "Navigation",
      icon: BarChart3,
      shortcut: "G U",
      action: () => { navigate("/dashboard/usage"); onOpenChange(false); },
    },
    {
      id: "nav-logs",
      label: "Ke halaman Logs Request",
      group: "Navigation",
      icon: ClipboardList,
      shortcut: "G L",
      action: () => { navigate("/dashboard/logs"); onOpenChange(false); },
    },
    {
      id: "nav-playground",
      label: "Buka AI Model Playground",
      group: "Navigation",
      icon: Terminal,
      shortcut: "G P",
      action: () => { navigate("/dashboard/playground"); onOpenChange(false); },
    },
    {
      id: "nav-keys",
      label: "Kelola Gateway API Keys",
      group: "Navigation",
      icon: KeyRound,
      shortcut: "G K",
      action: () => { navigate("/dashboard/api-keys"); onOpenChange(false); },
    },
    {
      id: "nav-providers",
      label: "Kelola Connected API Providers",
      group: "Navigation",
      icon: Plug,
      shortcut: "G R",
      action: () => { navigate("/dashboard/providers"); onOpenChange(false); },
    },
    {
      id: "nav-projects",
      label: "Kelola Project Workspace",
      group: "Navigation",
      icon: Boxes,
      shortcut: "G W",
      action: () => { navigate("/dashboard/projects"); onOpenChange(false); },
    },
    {
      id: "nav-settings",
      label: "Ke Pengaturan Akun & Profil",
      group: "Navigation",
      icon: Settings,
      shortcut: "G S",
      action: () => { navigate("/dashboard/settings"); onOpenChange(false); },
    },
    // Actions Group
    {
      id: "action-project",
      label: "Buat Project Baru",
      group: "Actions",
      icon: Plus,
      action: () => { onOpenChange(false); onCreateProject?.(); },
    },
    {
      id: "action-key",
      label: "Buat API Gateway Key Baru",
      group: "Actions",
      icon: Plus,
      action: () => { onOpenChange(false); onCreateApiKey?.(); },
    },
    {
      id: "action-provider",
      label: "Hubungkan Custom LLM Provider",
      group: "Actions",
      icon: Plus,
      action: () => { onOpenChange(false); onConnectProvider?.(); },
    },
    {
      id: "action-alias",
      label: "Definisikan Routing Model Alias",
      group: "Actions",
      icon: Plus,
      action: () => { onOpenChange(false); onCreateAlias?.(); },
    },
    // Docs Group
    {
      id: "help-limits",
      label: "Dokumentasi Rate Limits & Kuota",
      group: "Docs / Help",
      icon: BookOpen,
      action: () => { window.open("/docs", "_blank"); onOpenChange(false); },
    },
    {
      id: "help-quickstart",
      label: "Dokumentasi Quickstart API Integration",
      group: "Docs / Help",
      icon: HelpCircle,
      action: () => { window.open("/docs", "_blank"); onOpenChange(false); },
    },
  ];

  // Filter keys
  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase()) ||
    item.group.toLowerCase().includes(search.toLowerCase())
  );

  // Arrow Key navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        filtered[selectedIndex].action();
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      onOpenChange(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-start justify-center pt-24 p-4">
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-slate-950/20 backdrop-blur-md"
          />

          {/* Palette panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            ref={containerRef}
            onKeyDown={handleKeyDown}
            className="relative bg-white w-full max-w-xl rounded-[22px] border border-slate-200 shadow-[0_32px_120px_rgba(15,23,42,0.22)] overflow-hidden flex flex-col z-10"
          >
            {/* Search Topbar */}
            <div className="flex items-center gap-3 px-4.5 py-4 border-b border-slate-100 bg-slate-50/50">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Cari menu, aksi, atau dokumentasi... (cth: logs, key)"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full bg-transparent border-none text-[14px] font-medium text-slate-800 outline-none placeholder:text-slate-400"
              />
              <span className="shrink-0 text-[11px] font-bold px-2 py-1 border border-slate-200 text-slate-400 rounded-lg bg-white select-none shadow-sm">
                ESC
              </span>
            </div>

            {/* Scrollable list */}
            <div className="max-h-[380px] overflow-y-auto p-2 space-y-3" data-lenis-prevent>
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-[13px] text-slate-400 font-medium">
                  Modul tidak ditemukan untuk "{search}"
                </div>
              ) : (
                // Grouping elements
                ["Navigation", "Actions", "Docs / Help"].map((groupName) => {
                  const groupItems = filtered.filter((i) => i.group === groupName);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="space-y-1">
                      <div className="px-3.5 pt-2 pb-1 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest select-none">
                        {groupName}
                      </div>
                      {groupItems.map((item) => {
                        // Find global index in "filtered" array
                        const globalIdx = filtered.findIndex((fi) => fi.id === item.id);
                        const isSelected = globalIdx === selectedIndex;
                        const Icon = item.icon;

                        return (
                          <div
                            key={item.id}
                            onClick={() => item.action()}
                            onMouseEnter={() => setSelectedIndex(globalIdx)}
                            className={cn(
                              "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-medium cursor-pointer transition-all select-none",
                              isSelected
                                ? "bg-[#0a152d] text-white"
                                : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <Icon className={cn("w-4 h-4", isSelected ? "text-white" : "text-slate-400")} />
                              <span>{item.label}</span>
                            </div>
                            <div className="flex items-center gap-1.5 font-mono text-[11px] shrink-0">
                              {item.shortcut ? (
                                <span className={cn(
                                  "px-1.5 py-0.5 rounded text-[10px] font-semibold",
                                  isSelected ? "bg-white/15 text-white" : "bg-slate-100 text-slate-500"
                                )}>
                                  {item.shortcut}
                                </span>
                              ) : (
                                <ArrowRight className={cn("w-3.5 h-3.5 opacity-0", isSelected && "opacity-100 animate-pulse")} />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer tips */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-400 font-medium flex justify-between items-center select-none">
              <span className="flex items-center gap-1">
                Navigasi dengan <kbd className="font-semibold bg-white border px-1 rounded shadow-sm">↑↓</kbd> dan <kbd className="font-semibold bg-white border px-1 rounded shadow-sm">Enter</kbd>
              </span>
              <span>
                Tekan <kbd className="font-semibold bg-white border px-1 rounded shadow-sm">⌘ K</kbd> untuk buka-tutup
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
