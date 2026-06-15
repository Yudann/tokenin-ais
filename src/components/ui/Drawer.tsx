import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";

type DrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
};

export function DetailDrawer({
  open,
  onOpenChange,
  title,
  subtitle,
  children,
  footer,
  size = "md",
}: DrawerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onOpenChange]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]" data-lenis-prevent>
          {/* Backdrop */}
          <motion.div
            key="drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-slate-950/15 backdrop-blur-sm"
          />

          {/* Drawer Content */}
          <motion.div
            key="drawer-content"
            initial={{ x: "100%", opacity: 0.95 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.95 }}
            transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
            ref={containerRef}
            className={cn(
              "fixed top-0 right-0 h-full w-full bg-white shadow-2xl border-l border-slate-100 flex flex-col overflow-hidden outline-none",
              size === "sm" ? "max-w-[380px]" : size === "lg" ? "max-w-[740px]" : "max-w-[520px]"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-slate-50/40">
              <div>
                <h3 className="text-base font-semibold text-slate-900 leading-snug">{title}</h3>
                {subtitle && (
                  <p className="mt-0.5 text-xs text-slate-500 font-medium leading-normal">{subtitle}</p>
                )}
              </div>
              <button
                onClick={() => onOpenChange(false)}
                className="p-1 px-[5px] pb-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200/50 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4.5 h-4.5 mt-0.5 inline-block" />
              </button>
            </div>

            {/* Content body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 text-[13px] text-slate-700 leading-relaxed bg-white">
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className="border-t border-slate-100 px-6 py-4 bg-slate-50/50 flex items-center justify-end gap-3 shrink-0">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
