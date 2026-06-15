import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, AlertCircle, AlertTriangle, Info } from "lucide-react";
import { cn } from "../../lib/utils";

type ToastType = "success" | "error" | "warning" | "info";

export type Toast = {
  id: string;
  title: string;
  description?: string;
  type?: ToastType;
};

type ToastContextType = {
  toasts: Toast[];
  addToast: (title: string, type?: ToastType, description?: string) => void;
  removeToast: (id: string) => void;
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  warning: (title: string, description?: string) => void;
  info: (title: string, description?: string) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((title: string, type: ToastType = "success", description?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, [removeToast]);

  const success = useCallback((title: string, description?: string) => addToast(title, "success", description), [addToast]);
  const error = useCallback((title: string, description?: string) => addToast(title, "error", description), [addToast]);
  const warning = useCallback((title: string, description?: string) => addToast(title, "warning", description), [addToast]);
  const info = useCallback((title: string, description?: string) => addToast(title, "info", description), [addToast]);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, success, error, warning, info }}>
      {children}
      {/* Toast Portal */}
      <div className="fixed top-6 right-6 z-[80] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -20, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: 50, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="pointer-events-auto w-full bg-white border border-slate-200/90 rounded-[18px] p-4 shadow-[0_12px_32px_rgba(15,23,42,0.12)] flex items-start gap-3 overflow-hidden"
            >
              {/* Type Icons */}
              <div className="shrink-0 mt-0.5">
                {t.type === "success" && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                )}
                {t.type === "error" && (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                )}
                {t.type === "warning" && (
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                )}
                {t.type === "info" && (
                  <Info className="w-5 h-5 text-sky-500" />
                )}
              </div>

              {/* Title and Desc */}
              <div className="flex-1 min-w-0">
                <h4 className="text-[13px] font-semibold text-slate-900 leading-snug">{t.title}</h4>
                {t.description && (
                  <p className="mt-1 text-[11.5px] text-slate-500 leading-normal">{t.description}</p>
                )}
              </div>

              {/* Dismiss Button */}
              <button
                type="button"
                onClick={() => removeToast(t.id)}
                className="shrink-0 text-slate-400 hover:text-slate-700 p-0.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
