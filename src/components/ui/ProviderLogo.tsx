import { cn } from "../../lib/utils";

interface ProviderLogoProps {
  name: string;
  src: string;
  className?: string;
  imageClassName?: string;
}

export function ProviderLogo({ name, src, className, imageClassName }: ProviderLogoProps) {
  return (
    <div className={cn("flex items-center justify-center shrink-0 bg-white border border-slate-200/60 shadow-sm rounded-[18px]", className)}>
      <img
        src={src}
        alt={`${name} logo`}
        className={cn("w-auto h-full object-contain", imageClassName)}
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          if (e.currentTarget.nextElementSibling) {
            (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'block';
          }
        }}
      />
      <span className="hidden text-sm font-semibold text-slate-800 text-center px-2">{name}</span>
    </div>
  );
}
