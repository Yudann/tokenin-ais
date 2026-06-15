import { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  className?: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, primaryAction, secondaryAction, className, children }: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden rounded-[20px] sm:rounded-[32px] md:rounded-[40px] bg-white border border-slate-200/60 shadow-[0_40px_100px_-35px_rgba(15,23,42,0.20)] px-4 sm:px-8 md:px-12 py-8 sm:py-12 md:py-16", className)}>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-50 to-transparent rounded-full blur-3xl opacity-60 pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-slate-100 to-transparent rounded-full blur-3xl opacity-50 pointer-events-none -translate-x-1/4 translate-y-1/4" />
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/80 border border-slate-200/60 text-slate-600 text-sm font-semibold">
          {eyebrow}
        </div>
        
        <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight text-[#0a1b33] leading-tight">
          {title}
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-slate-500 leading-relaxed max-w-2xl">
          {description}
        </p>
        
        {(primaryAction || secondaryAction) && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-4 w-full sm:w-auto">
            {primaryAction}
            {secondaryAction}
          </div>
        )}
      </div>

      {children}
    </section>
  );
}
