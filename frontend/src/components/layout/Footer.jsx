import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { 
  LuArrowUp, 
  LuGithub, 
  LuLinkedin 
} from "react-icons/lu";

const Footer = () => {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect touch devices to toggle automatic shimmer sweep
  useEffect(() => {
    const detectDevice = () => {
      const hasTouch = 
        ("ontouchstart" in window) ||
        (navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints > 0);
      setIsMobile(hasTouch);
    };

    detectDevice();
    window.addEventListener("resize", detectDevice);
    return () => window.removeEventListener("resize", detectDevice);
  }, []);

  // Cursor & Spotlight Tracking Handler
  const handleMouseMove = (e) => {
    if (isMobile || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Direct performance update via CSS Variables
    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);

    // Smooth position update for background trailing orb
    if (glowRef.current) {
      glowRef.current.style.left = `${x}px`;
      glowRef.current.style.top = `${y}px`;
    }
  };

  const handleTouchMove = (e) => {
    if (!containerRef.current || e.touches.length === 0) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const y = e.touches[0].clientY - rect.top;

    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);

    if (glowRef.current) {
      glowRef.current.style.left = `${x}px`;
      glowRef.current.style.top = `${y}px`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      className="footer-spotlight-container w-full bg-[#0b090a] border-t border-white/[0.05] mt-auto relative z-10 overflow-hidden backdrop-blur-md select-none"
    >
      {/* 1. Custom Trailing Glow Cursor Orb (Desktop Only) */}
      {!isMobile && (
        <div 
          ref={glowRef}
          className="footer-glow-cursor"
          style={{ left: "50%", top: "50%" }}
        />
      )}

      {/* Decorative top ambient glow line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ff6b35]/25 to-transparent" />

      {/* Floating Background Parallax SVGs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 z-0">
        {/* Floating Coin (Left) */}
        <div className="absolute left-[8%] top-[25%] w-10 h-10 text-white/[0.04] animate-float-vector-1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V6m0 12v2m0-12c-1.11 0-2.08-.402-2.599-1M12 18c1.11 0 2.08-.402 2.599-1" />
          </svg>
        </div>

        {/* Floating Chart Line (Right) */}
        <div className="absolute right-[10%] top-[15%] w-12 h-12 text-white/[0.03] animate-float-vector-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
          </svg>
        </div>

        {/* Floating Rupee/Currency Node (Center Bottom) */}
        <div className="absolute left-[45%] bottom-[15%] w-8 h-8 text-white/[0.03] animate-float-vector-3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6h8M12 10h8M12 6c-3 0-5 2-5 5h5v4c0 3-2 5-5 5M8 6h12" />
          </svg>
        </div>
      </div>

      {/* 2. Large Brand Spotlight Heading */}
      <div className="w-full py-12 md:py-16 border-b border-white/[0.04] bg-gradient-to-b from-[#0b090a]/20 to-[#0a0708]/80 relative z-10 select-none cursor-default">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center relative">
          <span className="text-[9px] md:text-[11px] uppercase tracking-[0.5em] text-[#ff6b35]/60 font-black mb-3.5">
            Take Control of Your Wealth
          </span>
          <h1 
            className={`footer-spotlight-text font-black tracking-tighter text-[9.5vw] sm:text-[8vw] lg:text-[7vw] leading-none uppercase select-none transition-all duration-300 ${
              isMobile ? "mobile-sweep" : ""
            }`}
          >
            Expense Tracker
          </h1>
        </div>
      </div>

      {/* 3. Structured Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          
          {/* Logo & Description Column (Left) */}
          <div className="md:col-span-5 flex flex-col space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#ffb703] tracking-wider uppercase">
                Expense Tracker
              </span>
            </div>
            
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-sm">
              Control your money before it controls you. Access interactive charts, instant transaction categorization, AI wealth insights, and smart budgets in one unified space.
            </p>

            {/* Live Stats Indicators */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-2">
              {/* System status */}
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Systems: Operational
                </span>
              </div>
            </div>
          </div>

          {/* Modern Numbered Navigation Column (Center) */}
          <div className="md:col-span-3 md:col-start-7 flex flex-col space-y-5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Navigation
            </h4>
            <nav className="flex flex-col space-y-3.5">
              <Link to="/dashboard" className="footer-nav-link">
                <span className="nav-index">01 /</span> Dashboard
              </Link>
              <Link to="/income" className="footer-nav-link">
                <span className="nav-index">02 /</span> Income details
              </Link>
              <Link to="/expense" className="footer-nav-link">
                <span className="nav-index">03 /</span> Expenses
              </Link>
              <Link to="/budgets" className="footer-nav-link">
                <span className="nav-index">04 /</span> Smart Budgets
              </Link>
            </nav>
          </div>

          {/* Social Links & Connect Column (Right) */}
          <div className="md:col-span-3 flex flex-col space-y-5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Connect Hub
            </h4>
            <div className="flex gap-3">
              <a 
                href="https://github.com/Ap89-24" 
                target="_blank" 
                rel="noreferrer" 
                className="social-icon-wrapper social-icon-github w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center text-slate-400 bg-white/[0.01] hover:bg-white/[0.03] transition-all"
                aria-label="GitHub"
              >
                <LuGithub className="w-4.5 h-4.5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/aman-patel-7098b8282/" 
                target="_blank" 
                rel="noreferrer" 
                className="social-icon-wrapper social-icon-linkedin w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center text-slate-400 bg-white/[0.01] hover:bg-white/[0.03] transition-all"
                aria-label="LinkedIn"
              >
                <LuLinkedin className="w-4.5 h-4.5" />
              </a>
            </div>
            
            <p className="text-slate-500 text-[11px] leading-relaxed">
              Stay in touch. Follow our feeds for design patterns, release logs, and smart budget advice.
            </p>
          </div>

        </div>
      </div>

      {/* 4. Bottom Copyright & Back-to-Top bar */}
      <div className="border-t border-white/[0.04] bg-[#090708]/70 py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-row justify-between items-center">
          <p className="text-[11px] text-slate-500 font-medium">
            © {new Date().getFullYear()} Expense Tracker. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="group relative w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff6b35]/15 to-[#ffb703]/5 hover:from-[#ff6b35]/25 hover:to-[#ffb703]/10 border border-[#ff6b35]/20 hover:border-[#ff6b35]/50 flex items-center justify-center text-[#ff6b35] transition-all duration-300 shadow-md shadow-[#ff6b35]/5 cursor-pointer hover:scale-[1.05]"
            title="Scroll to Top"
          >
            <LuArrowUp className="w-4.5 h-4.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
