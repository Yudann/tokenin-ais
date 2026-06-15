import React, { useEffect } from "react";
import { DashboardSidebar } from "./dashboard-sidebar";
import { DashboardTopbar } from "./dashboard-topbar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  // Prevent browser window level scrolling on the dashboard
  useEffect(() => {
    document.documentElement.classList.add("overflow-hidden", "h-screen");
    document.body.classList.add("overflow-hidden", "h-screen");
    return () => {
      document.documentElement.classList.remove("overflow-hidden", "h-screen");
      document.body.classList.remove("overflow-hidden", "h-screen");
    };
  }, []);

  return (
    <div className="h-screen bg-[#f6f8fb] text-slate-950 font-sans flex flex-col overflow-hidden">
      <DashboardTopbar />
      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar />
        <main className="flex-1 min-w-0 overflow-y-auto relative w-full" data-lenis-prevent>
          {children}
        </main>
      </div>
    </div>
  );
}
