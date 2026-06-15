import React, { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface DocHeaderProps {
  title: string;
  description: string;
  icon?: React.ElementType;
}

export function DocHeader({ title, description, icon: Icon }: DocHeaderProps) {
  return (
    <div className="mb-12 space-y-6">
      {Icon && (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/70 bg-white shadow-sm">
          <Icon className="h-5 w-5 text-[#0a152d]" />
        </div>
      )}
      <div className="space-y-3">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[#0a1b33]">
          {title}
        </h1>
        <p className="text-lg leading-relaxed text-slate-500 max-w-2xl">
          {description}
        </p>
      </div>
    </div>
  );
}

interface DocSectionProps {
  id: string;
  title: string;
  children: ReactNode;
  level?: 2 | 3;
}

export function DocSection({ id, title, children, level = 2 }: DocSectionProps) {
  const Component = level === 2 ? 'h2' : 'h3';
  return (
    <section id={id} className={cn("scroll-mt-32 space-y-4 mb-10", level === 2 ? "mt-16" : "mt-8")}>
      <Component className={cn("font-display font-semibold tracking-tight text-[#0a1b33]", level === 2 ? "text-2xl border-b border-slate-200/60 pb-3" : "text-xl")}>
        {title}
      </Component>
      <div className="space-y-6 text-[15px] leading-7 text-slate-600">
        {children}
      </div>
    </section>
  );
}
