import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { SiteShell } from "./SiteShell";
import { FloatingHeader } from "./FloatingHeader";

const SIDEBAR_ITEMS = [
  { label: "Overview", path: "/docs" },
  { label: "Quickstart Next.js", path: "/docs/quickstart/nextjs" },
  { label: "Concepts", path: "/docs/concepts" },
  { label: "Projects", path: "/docs/projects" },
  { label: "Gateway API Key", path: "/docs/gateway" },
  { label: "Provider Connections", path: "/docs/providers" },
  { label: "Model Alias", path: "/docs/alias" },
  { label: "Error Handling", path: "/docs/errors" },
  { label: "Security", path: "/docs/security" },
  { label: "FAQ", path: "/docs/faq" },
];

export function DocsLayout({ children }: { children: ReactNode }) {
  const location = useLocation();

  return (
    <SiteShell>
      <FloatingHeader />
      <div className="pt-24 mt-4 flex flex-col md:flex-row gap-8 lg:gap-12 pb-16">
        <aside className="w-full md:w-64 shrink-0">
          <div className="md:sticky md:top-32 space-y-1 overflow-x-auto md:overflow-visible flex flex-row md:flex-col pb-4 md:pb-0 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden shrink-0">
            {SIDEBAR_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex-none px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[13.5px] sm:text-[14px] font-medium transition-colors shrink-0 cursor-pointer ${
                  location.pathname === item.path
                    ? "bg-slate-200/50 text-[#0a1b33] font-semibold"
                    : "text-slate-500 hover:text-[#0a1b33] hover:bg-slate-100/50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </aside>
        <main className="flex-1 w-full min-w-0 max-w-3xl">
          {children}
        </main>
      </div>
    </SiteShell>
  );
}
