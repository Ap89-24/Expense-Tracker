import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { addThousandsSeparator } from "../../utils/helper";
import { LuBot, LuX, LuRefreshCw, LuSparkles, LuTrendingUp, LuTrendingDown } from "react-icons/lu";
import gsap from "gsap";

const AiAdvisorWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [displayedText, setDisplayedText] = useState("");
  
  const drawerRef = useRef(null);
  const backdropRef = useRef(null);

  // Fetch AI Insights from server
  const fetchInsights = async () => {
    setLoading(true);
    setDisplayedText("");
    try {
      const response = await axiosInstance.get(API_PATHS.AI.GET_INSIGHTS);
      if (response.data) {
        setData(response.data);
        
        // Stagger/typewriter text animation
        let index = 0;
        const text = response.data.insights || "No advice compiled yet. Start logging incomes and expenses!";
        const interval = setInterval(() => {
          setDisplayedText((prev) => prev + text.charAt(index));
          index++;
          if (index >= text.length) {
            clearInterval(interval);
          }
        }, 15);
        
        return () => clearInterval(interval);
      }
    } catch (error) {
      console.error("Error loading AI insights:", error);
      const errMsg = error.response?.data?.message || error.response?.data?.error || error.message;
      setDisplayedText(`Failed to retrieve insights: ${errMsg}. Please make sure your backend server is running and configured.`);
    } finally {
      setLoading(false);
    }
  };

  // Animate drawer open/close
  useEffect(() => {
    if (isOpen) {
      // Fetch insights on open
      fetchInsights();

      // GSAP Animations
      gsap.to(backdropRef.current, {
        opacity: 1,
        pointerEvents: "auto",
        duration: 0.35,
        ease: "power2.out"
      });
      gsap.to(drawerRef.current, {
        xPercent: 0,
        duration: 0.5,
        ease: "power3.out"
      });
    } else {
      gsap.to(backdropRef.current, {
        opacity: 0,
        pointerEvents: "none",
        duration: 0.3,
        ease: "power2.in"
      });
      gsap.to(drawerRef.current, {
        xPercent: 100,
        duration: 0.45,
        ease: "power3.in"
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const toggleWidget = () => setIsOpen(!isOpen);

  return createPortal(
    <>
      {/* Floating Action Button */}
      <button
        onClick={toggleWidget}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-[#ff6b35] to-[#ffb703] text-[#0b090a] flex items-center justify-center shadow-lg shadow-[#ff6b35]/20 hover:scale-110 active:scale-95 transition-all duration-300 group cursor-pointer"
        title="AI Financial Advisor"
      >
        <LuBot className="text-2xl group-hover:rotate-12 transition-transform duration-300" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
        </span>
      </button>

      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={toggleWidget}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-45 opacity-0 pointer-events-none transition-opacity duration-300"
      />

      {/* Slide-out Panel */}
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 h-full w-full sm:w-96 bg-[#0b090a]/95 backdrop-blur-2xl border-l border-white/10 z-50 transform translate-x-full shadow-2xl flex flex-col transition-all duration-300 overflow-hidden"
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff6b35]/25 to-[#ffb703]/10 flex items-center justify-center text-[#ff6b35]">
              <LuBot className="text-xl" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm">AI Wealth Companion</h3>
              <span className="text-xs text-emerald-400 flex items-center gap-1 font-medium mt-0.5">
                <LuSparkles size={10} className="animate-pulse" />
                Gemini 3.6 Flash Active
              </span>
            </div>
          </div>
          <button
            onClick={toggleWidget}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors duration-200 cursor-pointer"
          >
            <LuX size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
          {/* Stats Summary Cards */}
          {data?.stats && (
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Savings Rate</span>
                <p className={`text-base font-bold mt-1 ${data.stats.savingsRate >= 20 ? "text-emerald-400" : "text-rose-400"}`}>
                  {data.stats.savingsRate.toFixed(1)}%
                </p>
              </div>
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Spent this Month</span>
                <p className="text-base font-bold mt-1 text-[#ffb703]">
                  ₹{addThousandsSeparator(data.stats.totalExpense)}
                </p>
              </div>
            </div>
          )}

          {/* AI Response Panel */}
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 relative shadow-inner">
            <div className="absolute top-3 right-3 text-[#ff6b35]/25">
              <LuSparkles size={16} />
            </div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Advisor Insights</h4>
            {loading ? (
              <div className="flex flex-col gap-3 py-6 items-center justify-center text-center">
                <div className="w-8 h-8 border-3 border-[#ff6b35]/20 border-t-[#ff6b35] rounded-full animate-spin" />
                <span className="text-xs text-slate-400">Analyzing trends with Gemini...</span>
              </div>
            ) : (
              <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-line font-medium font-sans">
                {displayedText}
                {displayedText.length < (data?.insights?.length || 0) && (
                  <span className="inline-block w-1.5 h-4 bg-[#ff6b35] ml-1 animate-pulse" />
                )}
              </p>
            )}
          </div>

          {/* Comparative Variance List */}
          {data?.stats?.categoryComparisons && data.stats.categoryComparisons.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Category shifts (vs last month)</h4>
              <div className="space-y-3">
                {data.stats.categoryComparisons.map((c, index) => {
                  const isIncrease = c.diff > 0;
                  const absDiff = Math.abs(c.diff);
                  
                  return (
                    <div
                      key={`comp_${index}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/[0.01] border border-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sm">
                          💼
                        </div>
                        <div>
                          <span className="text-slate-200 text-xs font-bold capitalize block">{c.category}</span>
                          <span className="text-slate-500 text-[10px] font-medium">Spent ₹{addThousandsSeparator(c.currentSpent)}</span>
                        </div>
                      </div>
                      
                      <div className="text-right flex items-center gap-1.5">
                        <span className="text-slate-300 text-xs font-bold">₹{addThousandsSeparator(absDiff)}</span>
                        <span className={`text-[10px] font-extrabold flex items-center gap-0.5 px-2 py-0.5 rounded-full ${
                          isIncrease ? "bg-rose-500/15 text-rose-400" : "bg-emerald-500/15 text-emerald-400"
                        }`}>
                          {isIncrease ? <LuTrendingUp size={10} /> : <LuTrendingDown size={10} />}
                          {c.percentChange.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Action Panel Footer */}
        <div className="p-4 border-t border-white/5 bg-white/[0.01] flex gap-2">
          <button
            onClick={() => fetchInsights()}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs border border-white/10 hover:bg-white/5 text-slate-300 hover:text-white transition-all cursor-pointer disabled:opacity-50"
          >
            <LuRefreshCw className={`text-sm ${loading ? "animate-spin" : ""}`} />
            Refresh Recommendations
          </button>
        </div>
      </div>
    </>,
    document.body
  );
};

export default AiAdvisorWidget;
