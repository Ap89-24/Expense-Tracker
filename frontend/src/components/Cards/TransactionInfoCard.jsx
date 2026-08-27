import React from 'react'
import {
  LuUtensils,
  LuTrendingUp,
  LuTrendingDown,
  LuTrash2,
} from "react-icons/lu"

const TransactionInfoCard = ({
     title,
     icon,
     date,
     amount,
     type,
     hideDeleteBtn,
     onDelete,
    }) => {

      const getAmountStyles = () => 
        type === "income" ? "bg-[#ffb703]/10 text-[#ffb703]" : "bg-rose-500/10 text-rose-400";

  return (
    <div className="group relative flex items-center gap-4 mt-2 p-3 rounded-xl hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/5">
    <div className="w-12 h-12 flex items-center justify-center text-xl text-slate-300 bg-slate-800/80 border border-white/5 rounded-full">
    {icon ? (
      <img src={icon} alt={title} className="w-6 h-6 object-contain" />
    ) : (
      <LuUtensils />
    )}
      </div>  

      <div className="flex-1 flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-200 font-bold">{title}</p>
        <p className="text-xs text-slate-400 mt-1">{date}</p>
      </div>

      <div className="flex items-center gap-2">
      {!hideDeleteBtn && (
        <button className="text-slate-400 hover:text-rose-400 opacity-70 hover:opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all cursor-pointer"
        onClick={onDelete}>
        <LuTrash2 size={18} />
        </button>
      )}

      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl ${getAmountStyles()}`}>
      <h6 className="text-xs font-bold">
        {type === "income" ? "+" : "-"} ₹{amount}
      </h6>
      {type === "income" ? <LuTrendingUp /> : <LuTrendingDown />}
      </div>
      </div>
      </div>
    </div>
  )
}

export default TransactionInfoCard
