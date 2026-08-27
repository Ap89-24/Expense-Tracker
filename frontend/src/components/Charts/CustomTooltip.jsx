import React from 'react'

const CustomTooltip = ({active , payload}) => {
  if (active && payload && payload.length) {
    return (
        <div className="bg-[#0c101e]/90 backdrop-blur-md rounded-xl p-3 border border-white/5 shadow-2xl">
         <p className="text-xs font-extrabold text-[#ff6b35] mb-1 uppercase tracking-wide">{payload[0].name}</p>
         <p className="text-xs text-slate-400">
          Amount: <span className="text-sm font-extrabold text-slate-100">₹{payload[0].value}</span>
          </p>
         </div>
     );
   }

  return null;
}

export default CustomTooltip
