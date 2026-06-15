import { Link, useLocation } from "react-router-dom";
import { docsNavigation } from "../../lib/docs-data";
import { cn } from "../../lib/utils";

export function DocsSidebar() {
  const location = useLocation();

  return (
    <nav className="w-full space-y-8 pb-10">
      {docsNavigation.map((group, i) => (
        <div key={i}>
          <h4 className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {group.title}
          </h4>
          <div className="space-y-1">
            {group.items.map((item, j) => {
               const isActive = location.pathname === item.path || (location.pathname === '/docs' && item.path === '/docs') || (location.pathname.startsWith(item.path) && item.path !== '/docs');
               // Specific exact match for root '/docs' so it doesn't highlight everywhere
               const isExact = location.pathname === item.path;

               return (
                <Link
                  key={j}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium transition-colors",
                    isExact
                      ? "bg-[#0a152d] text-white"
                      : "text-slate-500 hover:bg-slate-100 hover:text-[#0a1b33]"
                  )}
                >
                  <item.icon className={cn("h-4 w-4 shrink-0", isExact ? "text-white/80" : "text-slate-400")} />
                  {item.title}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
