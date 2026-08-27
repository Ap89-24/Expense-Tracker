import React from 'react'

const InfoCard = ({icon , label , color , value}) => {
  const getGlowStyles = () => {
    if (color === "bg-primary") return "hover:shadow-[0_0_20px_rgba(255,107,53,0.12)] hover:border-[#ff6b35]/30";
    if (color === "bg-orange-500") return "hover:shadow-[0_0_20px_rgba(255,183,3,0.12)] hover:border-[#ffb703]/30";
    return "hover:shadow-[0_0_20px_rgba(240,113,103,0.12)] hover:border-rose-500/30";
  };

  const getIconStyles = () => {
    if (color === "bg-primary") return "bg-gradient-to-tr from-[#ff6b35] to-[#ffb703] text-[#0b090a]";
    if (color === "bg-orange-500") return "bg-[#ff6b35]/10 text-[#ff6b35]";
    return "bg-rose-500/10 text-rose-400";
  };

  return (
    <div className={`flex gap-6 card transition-all duration-300 ${getGlowStyles()}`}>
      <div className={`w-14 h-14 flex items-center justify-center text-[26px] ${getIconStyles()} rounded-2xl shadow-inner`}>
        {icon}
      </div>
      <div>
        <h6 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
          {label}
        </h6>
        <span className="text-[24px] font-extrabold text-slate-100">₹{value}</span>
      </div>
    </div>
  );
}

export default InfoCard
