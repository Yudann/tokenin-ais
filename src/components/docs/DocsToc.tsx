import { cn } from "../../lib/utils";

interface Heading {
  id: string;
  title: string;
  level: number;
}

export function DocsToc({ headings = [] }: { headings: Heading[] }) {
  if (headings.length === 0) return null;

  return (
    <div className="space-y-4">
      <h4 className="text-sm font-semibold text-slate-800">Di halaman ini</h4>
      <ul className="space-y-2.5 text-[14px]">
        {headings.map((heading) => (
          <li
            key={heading.id}
            className={cn(
              "line-clamp-2",
              heading.level === 3 && "pl-4"
            )}
          >
            <a
              href={`#${heading.id}`}
              className="text-slate-500 hover:text-[#0a1b33] transition-colors"
            >
              {heading.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
