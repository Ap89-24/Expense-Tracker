import React from 'react'
import Card from '../../assets/images/card.png';
import { LuTrendingUpDown } from 'react-icons/lu';

const AuthLayout = ({children}) => {
  return (
    <div className="flex bg-[#0b090a] min-h-screen w-full">
      <div className="w-full md:w-[60vw] px-6 sm:px-8 md:px-12 py-8 flex flex-col justify-center">
      <h2 className="relative inline-block text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#ffb703] transition-all duration-300 ease-in-out hover:scale-102 group">
            Expense Tracker
       <span className="absolute left-0 -bottom-1 h-0.5 w-full bg-gradient-to-r from-[#ff6b35] to-[#ffb703] animate-pulse rounded-sm"></span>
      </h2>

        {children}
      </div>

      <div className="hidden md:block w-[40vw] min-h-screen bg-[#120c0c] relative overflow-hidden border-l border-white/5">
        {/* Neon Glow Spheres */}
        <div className="w-48 h-48 rounded-full bg-[#ff6b35]/5 absolute -top-10 -left-10 blur-3xl" />
        <div className="w-64 h-64 rounded-full bg-[#ffb703]/5 absolute bottom-10 -right-10 blur-3xl" />
        <div className="w-48 h-56 rounded-[40px] border-[10px] border-[#ffb703]/10 absolute top-[30%] -right-10" />

        <div className="grid grid-cols-1 z-20 relative px-10">
          <StatsInfoCard
          icon={<LuTrendingUpDown />}
          label="Track your Income and Expenses"
          value="430,000"
          color="bg-gradient-to-r from-[#ff6b35] to-[#ffb703]"
          />
        </div>

        <img src={Card} className="w-64 lg:w-[85%] absolute bottom-10 shadow-2xl shadow-black/80 rounded-3xl right-10 border border-white/5" />
      </div>
    </div>
  )
}

export default AuthLayout

const StatsInfoCard = ({icon , label , value , color}) => {
      return  <div className="flex gap-6 bg-[#120c0c]/40 backdrop-blur-md p-5 rounded-2xl border border-white/5 mt-10 shadow-lg shadow-black/20">
      <div className={`w-12 h-12 flex items-center justify-center text-[24px] text-[#0b090a] ${color} rounded-full`}>
        {icon}
      </div>
      <div>
      <h6 className="text-xs text-slate-400 mb-1 font-bold">{label}</h6>
      <span className="text-[20px] font-bold text-slate-100">${value}</span>
      </div>
      </div>
}