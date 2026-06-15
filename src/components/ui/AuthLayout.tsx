import React, { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

interface AuthLayoutProps {
  children: ReactNode;
  heading: string;
  description: string;
  steps: { number: number; text: string; active?: boolean }[];
}

const containerVars = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.18,
    },
  },
};

const itemVars = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function AuthLayout({ children, heading, description, steps }: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen w-full bg-[#050914] text-white selection:bg-white/30 p-2 transition-all duration-500 lg:h-screen lg:overflow-hidden lg:p-4">
      {/* Left Column Visual Panel */}
      <div className="relative hidden lg:flex w-[52%] h-full flex-col items-center justify-end overflow-hidden rounded-[32px] border border-white/10 bg-[#07101f] px-12 pb-28 shadow-2xl">
        <div className="absolute inset-0 bg-[#07101f]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_62%_36%,rgba(59,130,246,0.28),transparent_34%),radial-gradient(circle_at_20%_80%,rgba(14,165,233,0.14),transparent_30%)]" />
        <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,9,20,0.82),transparent_55%)]" />

        {/* Floating Abstract Elements */}
        <motion.div
          className="absolute right-20 top-28 h-36 w-36 rotate-12 rounded-[32px] border border-white/20 bg-gradient-to-br from-blue-400 via-blue-600 to-[#0a152d] shadow-[0_0_80px_rgba(59,130,246,0.45)]"
          animate={{ y: [0, -10, 0], rotate: [12, 9, 12] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="absolute top-1/3 right-12 z-20 flex flex-col items-end gap-3 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-3 py-1.5 backdrop-blur-xl shadow-sm"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-semibold text-white/90">Provider Connected</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-3 py-1.5 backdrop-blur-xl shadow-sm"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            <span className="text-[11px] font-semibold text-white/90">API Key Generated</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-3 py-1.5 backdrop-blur-xl shadow-sm mr-8"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            <span className="text-[11px] font-semibold text-white/90">Request Success 200</span>
          </motion.div>
        </div>

        <motion.div
          variants={containerVars}
          initial="hidden"
          animate="show"
          className="relative z-10 w-full max-w-sm space-y-8"
        >
          <motion.div variants={itemVars}>
            <Link to="/" className="flex items-center gap-3 w-fit">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#0a152d] shadow-sm">
                <span className="text-sm font-bold tracking-tighter">T</span>
              </div>
              <span className="text-xl font-semibold tracking-tight text-white">Token-in</span>
            </Link>
          </motion.div>

          <motion.div variants={itemVars} className="space-y-4">
            <h1 className="font-display text-4xl font-medium tracking-tight text-white">{heading}</h1>
            <p className="text-sm leading-relaxed text-white/60">{description}</p>
          </motion.div>

          <motion.div variants={itemVars} className="space-y-3 pt-4">
            {steps.map((step) => (
              <StepItem key={step.number} {...step} />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Right Column Form */}
      <section className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-12 sm:px-12 lg:overflow-hidden lg:px-16 lg:py-6 xl:px-24">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-xl space-y-8 lg:space-y-6 sm:space-y-10"
        >
          {/* Mobile Logo */}
          <Link to="/" className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#0a152d]">
              <span className="text-sm font-bold tracking-tighter">T</span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-white">Token-in</span>
          </Link>
          
          {children}
        </motion.div>
      </section>
    </main>
  );
}

const StepItem: React.FC<{ number: number; text: string; active?: boolean }> = ({ number, text, active }) => {
  return (
    <div
      className={cn(
        "flex h-14 items-center gap-4 rounded-2xl px-4 text-sm font-semibold transition-all",
        active
          ? "bg-white text-[#0a152d] border border-white shadow-[0_8px_30px_rgba(255,255,255,0.12)] scale-[1.02] origin-left"
          : "bg-white/[0.07] text-white border border-white/10"
      )}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
          active ? "bg-[#0a152d] text-white" : "bg-white/10 text-white/45"
        )}
      >
        {number}
      </div>
      <span>{text}</span>
    </div>
  );
}

export function SocialButton({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <button className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] text-sm font-semibold text-white transition-all hover:border-white/20 hover:bg-white/[0.07] active:scale-[0.98] w-full">
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </button>
  );
}

interface InputGroupProps {
  label: string;
  placeholder: string;
  type: string;
  rightElement?: ReactNode;
  helperText?: string;
  action?: ReactNode;
}

export function InputGroup({ label, placeholder, type, rightElement, helperText, action }: InputGroupProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-white block">{label}</label>
        {action && <div className="text-xs font-semibold text-white/55 hover:text-white transition-colors">{action}</div>}
      </div>
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          className={cn(
            "h-12 w-full rounded-2xl border border-white/10 bg-white/[0.07] px-4 text-sm text-white outline-none transition-all placeholder:text-white/22 focus:border-blue-400/50 focus:bg-white/[0.09] focus:ring-4 focus:ring-blue-400/10",
            rightElement && "pr-12"
          )}
        />
        {rightElement && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 hover:text-white/70 transition-colors">
            {rightElement}
          </div>
        )}
      </div>
      {helperText && <p className="text-xs text-white/35 pt-1">{helperText}</p>}
    </div>
  );
}

export function AuthDivider() {
  return (
    <div className="relative">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-white/10" />
      </div>
      <div className="relative flex justify-center text-xs uppercase tracking-[0.2em]">
        <span className="bg-[#050914] px-4 text-white/35">ATAU</span>
      </div>
    </div>
  );
}

