import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

// Field hint / helper text
export function FieldHint({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-[11.5px] leading-5 text-slate-500 font-medium", className)}>
      {children}
    </p>
  );
}

// Field error text
export function FieldError({ children, className }: { children: React.ReactNode; className?: string }) {
  if (!children) return null;
  return (
    <p className={cn("text-xs font-semibold text-red-600 animate-slide-down", className)}>
      {children}
    </p>
  );
}

// Combined Form field container
type FormFieldProps = {
  label: string;
  required?: boolean;
  hint?: React.ReactNode;
  error?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function FormField({
  label,
  required,
  hint,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-800 flex items-center gap-1">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      </div>
      <div>{children}</div>
      {hint && <FieldHint>{hint}</FieldHint>}
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}

// Text input
type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: boolean;
};

export const TextInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-11 w-full rounded-2xl border bg-white px-3.5 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:bg-white",
          error
            ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
            : "border-slate-200/90 focus:border-[#0a152d]/60 focus:ring-4 focus:ring-indigo-100/10",
          className
        )}
        {...props}
      />
    );
  }
);
TextInput.displayName = "TextInput";

// Password Input with Eye reveal
export const PasswordInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    const [reveal, setReveal] = useState(false);

    return (
      <div className="relative">
        <input
          ref={ref}
          type={reveal ? "text" : "password"}
          className={cn(
            "h-11 w-full rounded-2xl border bg-white pl-3.5 pr-11 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:bg-white",
            error
              ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
              : "border-slate-200/90 focus:border-[#0a152d]/60 focus:ring-4 focus:ring-indigo-100/10",
            className
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setReveal(!reveal)}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          {reveal ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    );
  }
);
PasswordInput.displayName = "PasswordInput";

// Textarea Input
type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  error?: boolean;
};

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "min-h-[110px] w-full rounded-2xl border bg-white px-3.5 py-3 text-[13px] font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:bg-white resize-y",
          error
            ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
            : "border-slate-200/90 focus:border-[#0a152d]/60 focus:ring-4 focus:ring-indigo-100/10",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

// Switch component
type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  className?: string;
  label?: string;
  description?: string;
};

export function Switch({ checked, onCheckedChange, className, label, description }: SwitchProps) {
  const handleToggle = () => {
    onCheckedChange(!checked);
  };

  return (
    <div className={cn("flex gap-3 select-none items-start", className)}>
      <div
        onClick={handleToggle}
        className={cn(
          "w-10 h-5 rounded-full p-[2px] transition-colors relative flex items-center shrink-0 cursor-pointer mt-0.5",
          checked ? "bg-[#0a152d]" : "bg-slate-200"
        )}
      >
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="w-4 h-4 rounded-full bg-white shadow-sm"
          animate={{ x: checked ? "19px" : "1px" }}
        />
      </div>
      {(label || description) && (
        <div className="flex flex-col cursor-pointer" onClick={handleToggle}>
          {label && <span className="text-[13px] font-bold text-slate-800 leading-tight">{label}</span>}
          {description && <span className="text-[11.5px] leading-relaxed text-slate-500 mt-1">{description}</span>}
        </div>
      )}
    </div>
  );
}

// Checkbox Component
type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  description?: string;
};

export function Checkbox({ label, description, className, ...props }: CheckboxProps) {
  return (
    <label className={cn("flex gap-2.5 select-none cursor-pointer items-start", className)}>
      <input
        type="checkbox"
        className="mt-1 w-4 h-4 rounded border-slate-300 text-[#0a152d] focus:ring-[#0a152d]/20 focus:ring-2 cursor-pointer"
        {...props}
      />
      <div>
        <span className="text-[13px] font-semibold text-slate-800 block leading-tight">{label}</span>
        {description && <span className="text-[11.5px] leading-relaxed text-slate-500 block mt-0.5">{description}</span>}
      </div>
    </label>
  );
}
