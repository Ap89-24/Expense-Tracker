import React from 'react'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell,
} from "recharts";


const CustomBarChart = ({data}) => {

    //Function to alternate colors...
    const getBarColor = (index) => {
        return index % 2 === 0 ? "#ff6b35" : "#ffb703";
    };

    const CustomTooltip = ({active , payload}) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-[#0c101e]/90 backdrop-blur-md rounded-xl p-3 border border-white/5 shadow-2xl">
                <p className="text-xs font-extrabold text-[#ff6b35] mb-1 uppercase tracking-wide">
                    {payload[0].payload.category}
                </p>
                <p className="text-xs text-slate-400 mt-2">
                Amount: <span className="text-sm font-extrabold text-slate-100">₹{payload[0].payload.amount}</span>
                </p>
                </div>
            )
        }
        return null;
    }

  return (
    <div className="bg-transparent mt-6">
     <ResponsiveContainer width="100%" height={300}>
     <BarChart data={data}>
        <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />

        <XAxis dataKey="month" tick={{fontSize: 11, fill: "#94a3b8"}} stroke="none" />
        <YAxis tick={{fontSize: 11, fill: "#94a3b8"}} stroke="none" />

        <Tooltip content={CustomTooltip} />

        <Bar
        dataKey="amount"
        fill="#FF8042"
        radius={[10, 10, 0, 0]}
        activeDot={{r: 8, fill: "yellow"}}
        activeStyles={{fill: "green"}}
        >
            {data.map((entry , index) => (
                <Cell key={index} fill={getBarColor(index)} />
            ))}
        </Bar>
        </BarChart>   
        </ResponsiveContainer> 
    </div>
  )
}

export default CustomBarChart
