import React, { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { useUserAuth } from '../hooks/useUserAuth';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';
import { RiInfoCardFill } from 'react-icons/ri';
import InfoCard from '../components/Cards/InfoCard';
import { IoMdCard } from "react-icons/io"
import { LuHandCoins , LuWalletMinimal } from "react-icons/lu"
import { addThousandsSeparator } from '../utils/helper';
import RecentTransactions from '../components/Dashboard/RecentTransactions';
import FinanceOverview from '../components/Dashboard/FinanceOverview';
import ExpenseTransactions from '../components/Dashboard/ExpenseTransactions';
import Last30DaysExpenses from '../components/Dashboard/Last30DaysExpenses';
import RecentIncomeWithChart from '../components/Dashboard/RecentIncomeWithChart';
import RecentIncome from '../components/Dashboard/RecentIncome';
import AiAdvisorWidget from '../components/Dashboard/AiAdvisorWidget';

const Home = () => {
  useUserAuth();

  const navigate = useNavigate();

  const [dashboardData , setDashboardData] = useState(null);
  const [loading , setLoading] = useState(false);

  const fetchDashboardData = async () => {
    if (loading) return;

    setLoading(true);

    try {
      const response = await axiosInstance.get(`${API_PATHS.DASHBOARD.GET_DATA}`);

      if (response.data) {
        setDashboardData(response.data);
      }
    } catch (error) {
      console.log("Something went wrong. Please try again." , error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchDashboardData();
    return () => {
    };
  }, [])
  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="animate-item">
            <InfoCard
              icon={<IoMdCard />}
              label="Total Balance"
              value={addThousandsSeparator(dashboardData?.totalBalance || 0)}
              color="bg-primary"
            />
          </div>

          <div className="animate-item">
            <InfoCard
              icon={<LuWalletMinimal />}
              label="Total Income"
              value={addThousandsSeparator(dashboardData?.totalIncome || 0)}
              color="bg-orange-500"
            />
          </div>

          <div className="animate-item">
            <InfoCard
              icon={<LuHandCoins />}
              label="Total Expense"
              value={addThousandsSeparator(dashboardData?.totalExpense || 0)}
              color="bg-red-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="animate-item">
            <RecentTransactions
              transactions={dashboardData?.recentTransactions}
              onSeeMore={() => navigate("/expense")}
            />
          </div>

          <div className="animate-item">
            <FinanceOverview
              totalBalance={dashboardData?.totalBalance || 0}
              totalIncome={dashboardData?.totalIncome || 0}
              totalExpense={dashboardData?.totalExpense || 0}
            />
          </div>

          <div className="animate-item">
            <ExpenseTransactions
              transactions={dashboardData?.last30DaysExpenses?.transactions || []}
              onSeeMore={() => navigate("/expense")}
            />
          </div>

          <div className="animate-item">
            <Last30DaysExpenses
              data={dashboardData?.last30DaysExpenses?.transactions || []}
            />
          </div>

          <div className="animate-item">
            <RecentIncomeWithChart
              data={dashboardData?.last60DaysIncome?.transactions?.slice(0, 4) || []}
              totalIncome={dashboardData?.totalIncome || 0}
            />
          </div>

          <div className="animate-item">
            <RecentIncome
              transactions={dashboardData?.last60DaysIncome?.transactions || []}
              onSeeMore={() => navigate("/income")}
            />
          </div>
        </div>
      </div>
      <AiAdvisorWidget />
    </DashboardLayout>
  )
}

export default Home
