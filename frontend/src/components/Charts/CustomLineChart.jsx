import React from 'react' 
import {
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
CartesianGrid,
Area,
AreaChart,
} from "recharts";

const CustomLineChart = ({data}) => {

    const CustomTooltip = ({active , payload}) => {
        if(active && payload && payload.length) {
        return (
            <div className="bg-[#0c101e]/90 backdrop-blur-md rounded-xl p-3 border border-white/5 shadow-2xl">
            <p className="text-xs font-extrabold text-[#ff6b35] mb-1 uppercase tracking-wide">{payload[0].payload.category}</p>
            <p className="text-xs text-slate-400 mt-1">
            Amount: <span className="text-sm font-extrabold text-slate-100">₹{payload[0].payload.amount}</span>
            </p>
            </div>
        )
    }
    return null;
}

  return (
    <div className="bg-transparent">
      <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
      <defs>
        <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#ff6b35" stopOpacity={0} />
        </linearGradient>
      </defs>

      <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
      <XAxis dataKey="month" tick={{fontSize: 11 , fill: "#94a3b8"}} stroke="none" />
      <YAxis tick={{fontSize: 11 , fill: "#94a3b8"}} stroke="none" />
      <Tooltip content={<CustomTooltip />} />


      <Area type="monotone" dataKey="amount" stroke="#ff6b35" fill="url(#incomeGradient)" strokeWidth={3} dot={{r: 3 , fill: "#ffb703"}} />
      </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CustomLineChart
