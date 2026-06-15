import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";

interface DashboardHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function DashboardHeader({ title, subtitle, actions }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-display font-semibold tracking-tight text-[#0f172a]">{title}</h1>
        {subtitle && (
          <p className="text-[13px] text-slate-500 mt-1 max-w-2xl">{subtitle}</p>
        )}
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <Link to="/docs" className="text-[13px] font-medium text-slate-500 hover:text-slate-800 transition-colors flex items-center gap-1.5 px-2">
          <ExternalLink className="w-3.5 h-3.5" /> Docs
        </Link>
        {actions}
      </div>
    </div>
  );
}
