import React from 'react'
import CustomPieChart from '../Charts/CustomPieChart';
import { addThousandsSeparator } from '../../utils/helper';

const COLORS = ["#ff6b35" , "#f43f5e" , "#ffb703"];
const FinanceOverview = ({totalBalance , totalIncome , totalExpense}) => {

    const balanceData  = [
        {name: "Total Balance", amount: totalBalance},
        {name: "Total Expenses", amount: totalExpense},
        {name: "Total Income", amount: totalIncome},
    ];


  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <h5 className="text-lg">Financial Overview</h5>
      </div>

      <div className="relative flex items-center justify-center">
        <CustomPieChart
          data={balanceData}
          colors={COLORS}
        />
        <div className="absolute top-[38%] flex flex-col items-center justify-center pointer-events-none text-center">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
            Total Balance
          </p>
          <p className="text-2xl font-extrabold text-slate-100 mt-1">
            ₹{addThousandsSeparator(totalBalance)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default FinanceOverview
