import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";
import { Menu, X, ArrowRight } from "lucide-react";

export function FloatingHeader() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col w-[94%] sm:w-[90%] max-w-[800px] border rounded-[24px] transition-all duration-300 overflow-hidden",
          isScrolled 
            ? "bg-white/95 backdrop-blur-xl border-slate-200/60 shadow-[0_12px_40px_rgba(0,0,0,0.06)]" 
            : "bg-white/90 backdrop-blur-md border-slate-200/40 sm:bg-transparent sm:border-transparent sm:shadow-none"
        )}
      >
        {/* Top bar row */}
        <div className="flex items-center justify-between px-4 py-2.5 sm:py-3 w-full">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 flex items-center justify-center bg-[#0a152d] rounded-lg text-white font-bold text-sm shrink-0">
              T
            </div>
            <span className="font-semibold text-slate-800 text-[15px] block">Token-in</span>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 px-4">
            <Link to="/directory" className={cn("text-[13px] font-semibold transition-colors", location.pathname === '/directory' ? "text-[#0a1b33]" : "text-slate-600 hover:text-[#0a1b33]")}>Directory</Link>
            <Link to="/docs" className={cn("text-[13px] font-semibold transition-colors", location.pathname.startsWith('/docs') ? "text-[#0a1b33]" : "text-slate-600 hover:text-[#0a1b33]")}>Docs</Link>
            <Link to="/pricing" className={cn("text-[13px] font-semibold transition-colors", location.pathname === '/pricing' ? "text-[#0a1b33]" : "text-slate-600 hover:text-[#0a1b33]")}>Pricing</Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <Link to="/login" className="text-[13px] font-semibold text-slate-600 hover:text-[#0a1b33] transition-colors">
              Log in
            </Link>
            <Link to="/register" className="flex items-center gap-2 bg-[#0a152d] px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white shadow-md hover:scale-105 transition-transform shrink-0">
              <span>Mulai Gratis</span>
            </Link>
          </div>

          {/* Mobile Hamburg Trigger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer Section */}
        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden border-t border-slate-100/80 bg-white overflow-hidden"
            >
              <div className="px-5 py-5 flex flex-col gap-4">
                <Link 
                  to="/directory" 
                  className={cn(
                    "py-2 text-[14px] font-semibold transition-colors border-b border-slate-50", 
                    location.pathname === '/directory' ? "text-[#0a1b33]" : "text-slate-600"
                  )}
                >
                  Directory
                </Link>
                <Link 
                  to="/docs" 
                  className={cn(
                    "py-2 text-[14px] font-semibold transition-colors border-b border-slate-50", 
                    location.pathname.startsWith('/docs') ? "text-[#0a1b33]" : "text-slate-600"
                  )}
                >
                  Docs
                </Link>
                <Link 
                  to="/pricing" 
                  className={cn(
                    "py-2 text-[14px] font-semibold transition-colors border-b border-slate-50", 
                    location.pathname === '/pricing' ? "text-[#0a1b33]" : "text-slate-600"
                  )}
                >
                  Pricing
                </Link>
                <Link 
                  to="/login" 
                  className="py-2 text-[14px] font-semibold text-slate-600 hover:text-[#0a1b33] border-b border-slate-50"
                >
                  Log in
                </Link>
                <Link 
                  to="/register" 
                  className="flex items-center justify-center gap-2 bg-[#0a152d] px-5 py-3 rounded-xl text-[14px] font-semibold text-white shadow-md active:scale-95 transition-transform shrink-0 w-full text-center mt-2 cursor-pointer"
                >
                  <span>Mulai Gratis</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Backdrop overlay for mobile menu drawer open state */}
      {isMenuOpen && (
        <div 
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[40] md:hidden transition-opacity duration-300"
        />
      )}
    </>
  );
}
