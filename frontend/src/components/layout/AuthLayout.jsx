import React from 'react'
import { LuTrendingUpDown, LuArrowUpRight, LuArrowDownLeft, LuWallet, LuTrendingUp } from 'react-icons/lu';
import ProductHuntBadge from '../common/ProductHuntBadge';

const AuthLayout = ({children}) => {
  return (
    <div className="flex bg-[#0b090a] min-h-screen w-full relative overflow-hidden bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px]">
      
      {/* Background Ambient Glow Spheres - intensified for premium depth on both mobile and desktop */}
      <div className="w-80 h-80 rounded-full bg-[#ff6b35]/14 absolute -top-16 -left-16 blur-[100px] animate-float-1 pointer-events-none" />
      <div className="w-96 h-96 rounded-full bg-[#ffb703]/8 absolute bottom-12 right-12 blur-[130px] animate-float-2 pointer-events-none" />
      <div className="w-96 h-96 rounded-full bg-[#ff6b35]/8 absolute top-1/3 left-1/4 blur-[125px] animate-pulse-slow pointer-events-none" />
      <div className="w-80 h-80 rounded-full bg-[#ffb703]/6 absolute bottom-1/4 left-10 blur-[100px] animate-float-1 pointer-events-none" />

      {/* Left Pane (Forms) */}
      <div className="w-full md:w-[55vw] px-6 sm:px-10 md:px-16 py-10 flex flex-col justify-between z-10">
        <div className="flex items-center gap-3 animate-item">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff6b35] to-[#ffb703] shadow-lg shadow-[#ff6b35]/35">
            <LuWallet className="text-xl text-[#0b090a]" />
            <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
          </div>
          <h2 className="relative text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#ffb703] transition-all duration-300 ease-in-out hover:scale-102 group">
            Expense Tracker
            <span className="absolute left-0 -bottom-1 h-0.5 w-full bg-gradient-to-r from-[#ff6b35] to-[#ffb703] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-sm"></span>
          </h2>
        </div>

        <div className="my-auto w-full py-8">
          {/* Mobile-Only Dashboard Visual Preview Card - shown first on mobile */}
          <div className="block md:hidden mb-8 w-full max-w-md mx-auto animate-item">
            {/* Tagline section for Mobile */}
            <div className="space-y-2.5 mb-6 text-center">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ff6b35]/10 border border-[#ff6b35]/25 text-[10px] text-[#ff6b35] font-bold tracking-wide uppercase">
                <LuTrendingUp className="w-3 h-3" /> Smart Wealth Tracking
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                Control your money <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#ffb703]">before it controls you.</span>
              </h1>
              <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
                Gain deep financial insights with interactive charts, instant categorization, and budgeting algorithms.
              </p>
            </div>

            {/* Replaced static mockup image with exact same interactive CSS showcase on mobile */}
            <InteractiveDashboardShowcase />
          </div>

          {children}
        </div>

        <div className="text-xs text-slate-500 font-medium mt-6 animate-item">
          © {new Date().getFullYear()} Expense Tracker. All rights reserved.
        </div>
      </div>

      {/* Right Pane (Premium Dashboard Showcase) - Desktop Only */}
      <div className="hidden md:flex w-[45vw] min-h-screen bg-[#110b0b]/60 backdrop-blur-md relative overflow-hidden border-l border-white/5 items-center justify-center p-8 lg:p-12">
        {/* Decorative Grid Overlay inside the pane */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,107,53,0.08),transparent_60%)]" />
        <div className="w-64 h-64 rounded-full bg-[#ffb703]/5 absolute -top-10 -right-10 blur-3xl" />
        <div className="w-80 h-80 rounded-[50px] border-[8px] border-[#ff6b35]/5 absolute -bottom-16 -right-16 rotate-12" />

        <div className="w-full max-w-lg z-10 flex flex-col gap-8">
          
          {/* Tagline section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff6b35]/10 border border-[#ff6b35]/25 text-xs text-[#ff6b35] font-bold tracking-wide uppercase">
                <LuTrendingUp className="w-3.5 h-3.5" /> Smart Wealth Tracking
              </div>
              <ProductHuntBadge width={200} height={43} />
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              Control your money <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#ffb703]">before it controls you.</span>
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Gain deep financial insights with interactive charts, instant transaction categorization, and proactive budgeting algorithms.
            </p>
          </div>

          {/* Interactive CSS Dashboard Showcase Component */}
          <InteractiveDashboardShowcase />

        </div>
      </div>

    </div>
  )
}

export default AuthLayout

/* Extracted Reusable Interactive Dashboard Showcase Widget */
const InteractiveDashboardShowcase = () => {
  return (
    <div className="relative group transition-all duration-500 hover:scale-[1.01] w-full">
      {/* Soft Glow behind card */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#ff6b35]/15 to-[#ffb703]/15 rounded-3xl blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Main Interactive Glass Container */}
      <div className="relative bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/[0.08] backdrop-blur-2xl rounded-3xl p-5 sm:p-6 shadow-2xl shadow-black/80 space-y-6">
        
        {/* Top header row */}
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Balance</p>
            <h3 className="text-2xl lg:text-3xl font-extrabold text-white mt-1">$14,240.50</h3>
          </div>
          <div className="flex flex-col items-end">
            <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-bold">
              <LuArrowUpRight size={13} /> +18.4%
            </span>
            <p className="text-[10px] text-slate-500 mt-1 font-semibold">vs last month</p>
          </div>
        </div>

        {/* Glowing Mini Line Chart (Custom Inline SVG) */}
        <div>
          <div className="flex justify-between text-xs text-slate-500 mb-2 font-bold">
            <span>Savings Trend</span>
            <span className="text-[#ffb703]">+ $2,480.00 Saved</span>
          </div>
          <div className="w-full bg-[#0b090a]/50 border border-white/5 rounded-2xl p-4 overflow-hidden relative">
            <svg viewBox="0 0 400 120" className="w-full h-24 overflow-visible">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ff6b35" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ff6b35" />
                  <stop offset="50%" stopColor="#f07167" />
                  <stop offset="100%" stopColor="#ffb703" />
                </linearGradient>
              </defs>
              {/* Area under curve */}
              <path 
                d="M 10 100 Q 80 40 150 70 T 280 30 T 390 15 L 390 120 L 10 120 Z" 
                fill="url(#chartGrad)" 
              />
              {/* Curve line */}
              <path 
                d="M 10 100 Q 80 40 150 70 T 280 30 T 390 15" 
                fill="none" 
                stroke="url(#lineGrad)" 
                strokeWidth="3.5" 
                strokeLinecap="round"
              />
              {/* Glow indicators */}
              <circle cx="150" cy="70" r="4.5" fill="#ffb703" className="animate-ping absolute" />
              <circle cx="150" cy="70" r="3.5" fill="#ffb703" />

              <circle cx="390" cy="15" r="4.5" fill="#ff6b35" className="animate-ping absolute" />
              <circle cx="390" cy="15" r="3.5" fill="#ff6b35" />
            </svg>
          </div>
        </div>

        {/* Simulated Transaction List */}
        <div className="space-y-3">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Recent Transactions</p>
          <div className="space-y-2">
            
            {/* Transaction 1 */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.01] hover:bg-white/[0.04] border border-white/5 transition-colors duration-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <LuArrowDownLeft size={16} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-200">Salary Deposit</h5>
                  <p className="text-[10px] text-slate-500 font-semibold">Active Corp LLC • 2 hours ago</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-400">+$3,450.00</span>
            </div>

            {/* Transaction 2 */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.01] hover:bg-white/[0.04] border border-white/5 transition-colors duration-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#ff6b35]/10 flex items-center justify-center text-[#ff6b35]">
                  <LuArrowUpRight size={16} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-200">Starbucks Coffee</h5>
                  <p className="text-[10px] text-slate-500 font-semibold">Food & Dining • 4 hours ago</p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-300">-$12.40</span>
            </div>

            {/* Transaction 3 */}
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.01] hover:bg-white/[0.04] border border-white/5 transition-colors duration-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#ffb703]/10 flex items-center justify-center text-[#ffb703]">
                  <LuArrowUpRight size={16} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-200">AWS Cloud Server</h5>
                  <p className="text-[10px] text-slate-500 font-semibold">Bills & Utilities • Yesterday</p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-300">-$89.00</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}