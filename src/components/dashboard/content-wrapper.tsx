import React from "react";

export function ContentWrapper({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-6 py-8 md:px-8 md:py-10 ${className}`}>
      {children}
    </div>
  );
}
