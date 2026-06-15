import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Check } from "lucide-react";
import { useToast } from "./Toast";
import { cn } from "../../lib/utils";

type CopyButtonProps = {
  value: string;
  label?: string; // name of the copied item for toast
  className?: string;
  iconSize?: number;
};

export function CopyButton({ value, label = "Teks", className, iconSize = 14 }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} disalin`, "Teks telah disalin ke clipboard.");
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      // Fallback
      toast.success(`${label} disalin`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      onClick={handleCopy}
      className={cn(
        "cursor-pointer flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 shadow-sm transition-all relative overflow-hidden",
        className
      )}
      title={`Salin ${label}`}
      aria-label={`Salin ${label}`}
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.div
            key="check"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Check className="text-emerald-600" style={{ width: iconSize, height: iconSize }} strokeWidth={2.5} />
          </motion.div>
        ) : (
          <motion.div
            key="copy"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Copy style={{ width: iconSize, height: iconSize }} strokeWidth={1.8} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
