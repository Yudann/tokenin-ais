import React from "react";

interface EmptyStateProps {
  icon: React.ElementType;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 rounded-[16px] bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 text-slate-400">
        <Icon className="w-6 h-6" strokeWidth={1.5} />
      </div>
      <h3 className="text-[15px] font-semibold text-[#0f172a] mb-1">{title}</h3>
      <p className="text-[13px] text-slate-500 max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {action}
    </div>
  );
}
