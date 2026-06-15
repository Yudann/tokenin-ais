import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ChevronDown, MoreVertical, HelpCircle } from "lucide-react";
import { cn } from "../../lib/utils";

// Dropdown base
type DropdownProps = {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "left" | "right";
  className?: string;
  dropdownClassName?: string;
};

export function Dropdown({
  trigger,
  children,
  align = "left",
  className,
  dropdownClassName,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  return (
    <div className={cn("relative inline-block text-left", className)} ref={containerRef}>
      <div onClick={handleToggle} className="cursor-pointer">
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onClick={() => setIsOpen(false)} // Close on select
            className={cn(
              "absolute mt-1.5 min-w-[220px] rounded-[18px] border border-slate-200 bg-white p-1 shadow-[0_18px_50px_rgba(15,23,42,0.12)] z-40 origin-top",
              align === "right" ? "right-0" : "left-0",
              dropdownClassName
            )}
            data-lenis-prevent
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Dropdown item
type DropdownItemProps = {
  key?: any;
  onClick?: (e: React.MouseEvent) => void;
  children: React.ReactNode;
  className?: string;
  danger?: boolean;
  selected?: boolean;
};

export function DropdownItem({
  onClick,
  children,
  className,
  danger,
  selected,
}: DropdownItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full flex items-center justify-between text-left px-3.5 py-2.5 text-[13px] rounded-xl font-medium transition-all cursor-pointer",
        danger
          ? "text-red-600 hover:bg-red-50 hover:text-red-700"
          : selected
          ? "bg-[#0a152d]/5 text-[#0a152d]"
          : "text-slate-700 hover:bg-slate-50 hover:text-slate-900",
        className
      )}
    >
      <span className="flex items-center gap-2">{children}</span>
      {selected && <Check className="w-3.5 h-3.5 shrink-0 text-[#0a152d]" strokeWidth={2.5} />}
    </button>
  );
}

export function DropdownSeparator() {
  return <div className="h-px bg-slate-100 my-1" />;
}

// Custom Select Component
type CustomSelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; icon?: React.ComponentType<{ className?: string }> }[];
  className?: string;
  placeholder?: string;
};

export function CustomSelect({
  value,
  onChange,
  options,
  className,
  placeholder = "Pilih opsi...",
}: CustomSelectProps) {
  const activeOption = options.find((opt) => opt.value === value);

  const trigger = (
    <button
      type="button"
      className={cn(
        "flex h-11 w-full items-center justify-between rounded-xl border border-slate-200/70 bg-white px-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#0a152d] focus:ring-4 focus:ring-indigo-100/10 transition-all font-medium text-left cursor-pointer",
        className
      )}
    >
      <span className="flex items-center gap-2">
        {activeOption?.icon && <activeOption.icon className="w-4 h-4 text-slate-400" />}
        {activeOption ? activeOption.label : <span className="text-slate-400">{placeholder}</span>}
      </span>
      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
    </button>
  );

  return (
    <Dropdown trigger={trigger} className="w-full" dropdownClassName="w-full">
      <div className="space-y-0.5" data-lenis-prevent>
        {options.map((opt) => {
          const Icon = opt.icon;
          return (
            <DropdownItem
              key={opt.value}
              selected={opt.value === value}
              onClick={() => onChange(opt.value)}
            >
              {Icon && <Icon className="w-4 h-4 text-slate-400" />}
              <span>{opt.label}</span>
            </DropdownItem>
          );
        })}
      </div>
    </Dropdown>
  );
}

// 3-Dot Row Action Menu
type ActionMenuOption = {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  onClick: () => void;
  danger?: boolean;
};

type ActionMenuProps = {
  options: ActionMenuOption[];
  align?: "left" | "right";
  className?: string;
};

export function ActionMenu({ options, align = "right", className }: ActionMenuProps) {
  const trigger = (
    <button
      type="button"
      className={cn(
        "p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer",
        className
      )}
      aria-label="Actions"
    >
      <MoreVertical className="w-4 h-4" />
    </button>
  );

  return (
    <Dropdown trigger={trigger} align={align}>
      <div className="space-y-0.5" data-lenis-prevent>
        {options.map((opt, i) => {
          const Icon = opt.icon;
          return (
            <DropdownItem
              key={i}
              danger={opt.danger}
              onClick={(e) => {
                e.stopPropagation();
                opt.onClick();
              }}
            >
              {Icon && <Icon className={cn("w-4 h-4", opt.danger ? "text-red-500" : "text-slate-400")} />}
              <span>{opt.label}</span>
            </DropdownItem>
          );
        })}
      </div>
    </Dropdown>
  );
}

// Popover Box Component
type PopoverProps = {
  trigger: React.ReactNode;
  title?: string;
  content: React.ReactNode;
  align?: "left" | "right";
  className?: string;
};

export function Popover({ trigger, title, content, align = "left", className }: PopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={cn("relative inline-block", className)} ref={containerRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.16 }}
            className={cn(
              "absolute mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl p-4 z-40 origin-top text-[12.5px] leading-relaxed text-slate-600",
              align === "right" ? "right-0" : "left-0"
            )}
            data-lenis-prevent
          >
            {title && (
              <h4 className="font-semibold text-slate-800 text-[13px] mb-1">{title}</h4>
            )}
            <div>{content}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Tooltip Component
type TooltipProps = {
  children: React.ReactNode;
  content: string;
};

export function Tooltip({ children, content }: TooltipProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.1 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-slate-900 text-white rounded-lg text-[11px] font-medium whitespace-nowrap shadow-md z-50 pointer-events-none"
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
