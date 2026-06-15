import { ReactNode } from "react";
import { FloatingHeader } from "../ui/FloatingHeader";
import { DocsSidebar } from "./DocsSidebar";
import { DocsToc } from "./DocsToc";

interface DocsShellProps {
  children: ReactNode;
  tocHeadings?: { id: string; title: string; level: number }[];
}

export function DocsShell({ children, tocHeadings = [] }: DocsShellProps) {
  return (
    <div className="min-h-screen bg-[#f9fafb] text-[#0a1b33] font-sans">
      <FloatingHeader />
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-8 px-4 pb-24 pt-28 lg:grid-cols-[280px_minmax(0,1fr)_220px] lg:px-8">
        <aside className="hidden lg:block relative">
          <div className="sticky top-28 bottom-8 overflow-y-auto w-[280px] h-[calc(100vh-8rem)] scrollbar-hide" data-lenis-prevent>
            <DocsSidebar />
          </div>
        </aside>
        
        <main className="w-full min-w-0 flex-1 max-w-[760px] mx-auto lg:mx-0">
           {children}
        </main>
        
        <aside className="hidden lg:block relative">
           <div className="sticky top-28 overflow-y-auto h-[calc(100vh-8rem)] scrollbar-hide" data-lenis-prevent>
             <DocsToc headings={tocHeadings} />
           </div>
        </aside>
      </div>
    </div>
  );
}
