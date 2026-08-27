import React, { useEffect, useState } from 'react'
import CustomPieChart from '../Charts/CustomPieChart'
import { addThousandsSeparator } from '../../utils/helper';

const COLORS = ["#ff6b35", "#ffb703", "#875cf5", "#f07167"];

const RecentIncomeWithChart = ({data , totalIncome}) => {

    const [chartData , setChartData] = useState([]);

    const prepareChartData = () => {
        const dataArr = data.map((item) => ({
            name: item?.source,
            amount: item?.amount,
        }));

        setChartData(dataArr);
    }

    useEffect(()=> {
        prepareChartData();

        return () => {}
    } , [data]);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <h5 className="text-lg">Last 60 Days Income</h5>
      </div> 

      <div className="relative flex items-center justify-center">
        <CustomPieChart
          data={chartData}
          colors={COLORS}
        />
        <div className="absolute top-[38%] flex flex-col items-center justify-center pointer-events-none text-center">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
            Total Income
          </p>
          <p className="text-2xl font-extrabold text-slate-100 mt-1">
            ₹{addThousandsSeparator(totalIncome)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default RecentIncomeWithChart
