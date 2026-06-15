import { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface SiteShellProps {
  children: ReactNode;
  className?: string;
  hideHeader?: boolean;
}

export function SiteShell({ children, className, hideHeader }: SiteShellProps) {
  return (
    <div className={cn("min-h-screen bg-[#f9fafb] flex flex-col font-sans", className)}>
      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-8 py-4 md:py-6">
        {children}
      </main>
    </div>
  );
}
