import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, AlertTriangle } from "lucide-react";
import { cn } from "../../lib/utils";

// Consistent Z-Index Scale
export const zIndex = {
  base: "z-0",
  sticky: "z-20",
  dropdown: "z-40",
  overlay: "z-50",
  modal: "z-[60]",
  drawer: "z-[70]",
  toast: "z-[80]",
  command: "z-[95]",
};

export type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
};

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = "md",
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Prevent background scroll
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

  // Escape key handler
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onOpenChange]);

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Overlay backdrop */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-slate-950/25 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            key="modal-content"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            ref={modalRef}
            tabIndex={-1}
            className={cn(
              "relative bg-white w-full rounded-[28px] border border-slate-200/70 shadow-[0_30px_100px_rgba(15,23,42,0.18)] outline-none flex flex-col overflow-hidden z-10",
              sizeClasses[size] || sizeClasses.md
            )}
          >
            {/* Header */}
            <div className="flex items-start justify-between px-6 py-5 border-b border-slate-100 bg-slate-50/50">
              <div className="pr-4">
                <h2 className="text-base font-semibold text-slate-900 leading-snug">{title}</h2>
                {description && (
                  <p className="mt-1 text-[13px] text-slate-500 leading-normal">{description}</p>
                )}
              </div>
              <button
                onClick={() => onOpenChange(false)}
                className="p-1 px-[5px] pb-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200/50 transition-colors cursor-pointer shrink-0"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 mt-0.5 inline-block" />
              </button>
            </div>

            {/* Content area */}
            <div className="flex-1 max-h-[70vh] overflow-y-auto px-6 py-5 text-[13px] text-slate-700 leading-relaxed" data-lenis-prevent>
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4 bg-slate-50/20">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

type ConfirmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  actionLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "danger" | "warning";
  onConfirm?: () => void;
  onAction?: () => void;
  requireMatchText?: string; // e.g. require typing project name to confirm
};

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  actionLabel,
  cancelLabel = "Batal",
  variant = "default",
  onConfirm,
  onAction,
  requireMatchText,
}: ConfirmDialogProps) {
  const [matchInput, setMatchInput] = React.useState("");

  useEffect(() => {
    if (!open) {
      setMatchInput("");
    }
  }, [open]);

  const isDisabled = requireMatchText ? matchInput !== requireMatchText : false;

  const handleConfirm = () => {
    if (isDisabled) return;
    const trigger = onConfirm || onAction;
    if (trigger) trigger();
    onOpenChange(false);
  };

  const finalConfirmLabel = confirmLabel || actionLabel || "Confirm";

  const footer = (
    <>
      <button
        onClick={() => onOpenChange(false)}
        className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 cursor-pointer"
      >
        {cancelLabel}
      </button>
      <button
        onClick={handleConfirm}
        disabled={isDisabled}
        className={cn(
          "inline-flex h-9 items-center justify-center rounded-xl px-4 text-[13px] font-semibold text-white shadow-sm transition active:scale-[0.98] cursor-pointer",
          variant === "danger"
            ? "bg-red-600 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed"
            : variant === "warning"
            ? "bg-amber-600 hover:bg-amber-700 disabled:bg-amber-300 disabled:cursor-not-allowed"
            : "bg-[#0a152d] hover:bg-[#13203d] disabled:bg-slate-300 disabled:cursor-not-allowed"
        )}
      >
        {finalConfirmLabel}
      </button>
    </>
  );

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      size="sm"
      footer={footer}
    >
      <div className="space-y-4">
        <div className="flex gap-3">
          <div
            className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border",
              variant === "danger"
                ? "bg-red-50 border-red-100 text-red-655"
                : variant === "warning"
                ? "bg-amber-50 border-amber-100 text-amber-600"
                : "bg-indigo-50 border-indigo-100 text-[#0a152d]"
            )}
          >
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
          <div className="text-[13px] text-slate-600 leading-relaxed pt-1">
            {description}
          </div>
        </div>

        {requireMatchText && (
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2 mt-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              Ketik <span className="font-mono text-slate-900 bg-slate-200 px-1 rounded">{requireMatchText}</span> untuk konfirmasi
            </label>
            <input
              type="text"
              value={matchInput}
              onChange={(e) => setMatchInput(e.target.value)}
              placeholder={`Masukkan "${requireMatchText}"`}
              className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-[13px] text-slate-800 focus:outline-none focus:border-[#0a152d] focus:ring-2 focus:ring-indigo-100 transition-all font-medium"
            />
          </div>
        )}
      </div>
    </Modal>
  );
}
