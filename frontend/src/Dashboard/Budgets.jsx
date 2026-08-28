import React, { useEffect, useState } from "react";
import { useUserAuth } from "../hooks/useUserAuth";
import DashboardLayout from "../components/layout/DashboardLayout";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import Input from "../components/Inputs/Input";
import DeleteAlert from "../components/DeleteAlert";
import { addThousandsSeparator } from "../utils/helper";
import { LuPlus, LuTrash2, LuIndianRupee, LuChartPie, LuWallet } from "react-icons/lu";

const Budgets = () => {
  useUserAuth();

  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({ show: false, id: null });

  const [newBudget, setNewBudget] = useState({
    category: "",
    amount: "",
  });

  // Get all budgets with spent data
  const fetchBudgets = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.BUDGET.GET_ALL);
      if (response.data) {
        setBudgets(response.data);
      }
    } catch (error) {
      console.error("Error fetching budgets:", error);
      toast.error("Failed to load budgets");
    } finally {
      setLoading(false);
    }
  };

  // Set or update a budget
  const handleSetBudget = async () => {
    const { category, amount } = newBudget;

    if (!category.trim()) {
      toast.error("Category name is required");
      return;
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error("Amount must be a valid number greater than 0");
      return;
    }

    try {
      await axiosInstance.post(API_PATHS.BUDGET.SET, {
        category: category.trim(),
        amount: Number(amount),
      });

      toast.success("Budget set successfully");
      setOpenAddModal(false);
      setNewBudget({ category: "", amount: "" });
      fetchBudgets();
    } catch (error) {
      console.error("Error setting budget:", error);
      toast.error(error.response?.data?.message || "Failed to set budget");
    }
  };

  // Delete a budget
  const handleDeleteBudget = async (id) => {
    try {
      await axiosInstance.delete(API_PATHS.BUDGET.DELETE_BUDGET(id));
      toast.success("Budget deleted successfully");
      setOpenDeleteAlert({ show: false, id: null });
      fetchBudgets();
    } catch (error) {
      console.error("Error deleting budget:", error);
      toast.error("Failed to delete budget");
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  // Aggregated analytics for header cards
  const totalBudgeted = budgets.reduce((sum, b) => sum + b.amount, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const remainingBudget = totalBudgeted - totalSpent;

  return (
    <DashboardLayout activeMenu="Budgets">
      <div className="my-5 mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="animate-item">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b35] to-[#ffb703]">
              Category Budgets
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Set monthly spending targets and monitor category limits in real-time.
            </p>
          </div>
          <button
            onClick={() => setOpenAddModal(true)}
            className="add-btn add-btn-fill animate-item self-start sm:self-center"
          >
            <LuPlus className="text-lg" />
            <span>Set Category Budget</span>
          </button>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="card animate-item flex items-center gap-4">
            <div className="p-3 rounded-xl bg-orange-500/10 text-orange-500">
              <LuWallet size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider font-bold">Total Budgeted</p>
              <h3 className="text-xl font-bold text-slate-100 mt-0.5">
                ₹{addThousandsSeparator(totalBudgeted)}
              </h3>
            </div>
          </div>

          <div className="card animate-item flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[#ff6b35]/10 text-[#ff6b35]">
              <LuIndianRupee size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider font-bold">Total Spent</p>
              <h3 className="text-xl font-bold text-slate-100 mt-0.5">
                ₹{addThousandsSeparator(totalSpent)}
              </h3>
            </div>
          </div>

          <div className="card animate-item flex items-center gap-4">
            <div className={`p-3 rounded-xl ${remainingBudget >= 0 ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"}`}>
              <LuChartPie size={24} />
            </div>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider font-bold">Remaining</p>
              <h3 className={`text-xl font-bold mt-0.5 ${remainingBudget >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                ₹{addThousandsSeparator(remainingBudget)}
              </h3>
            </div>
          </div>
        </div>

        {/* Budgets List Grid */}
        {budgets.length === 0 ? (
          <div className="card animate-item flex flex-col items-center justify-center text-center py-16">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-slate-500 mb-4">
              <LuChartPie size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-200">No budgets set</h3>
            <p className="text-slate-400 text-sm mt-1 max-w-sm">
              Keep your spending in check by adding target monthly limits for your expense categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {budgets.map((budget) => {
              const percent = budget.amount > 0 ? (budget.spent / budget.amount) * 100 : 0;
              const formattedPercent = percent.toFixed(0);

              // Determine visual color states
              let progressColor = "bg-emerald-500";
              let textStatusColor = "text-emerald-400";
              let glowColor = "shadow-emerald-500/10";
              let borderHighlight = "hover:border-emerald-500/20";

              if (percent >= 80 && percent <= 100) {
                progressColor = "bg-amber-500";
                textStatusColor = "text-amber-400";
                glowColor = "shadow-amber-500/10";
                borderHighlight = "hover:border-amber-500/20";
              } else if (percent > 100) {
                progressColor = "bg-rose-500";
                textStatusColor = "text-rose-400";
                glowColor = "shadow-rose-500/10";
                borderHighlight = "hover:border-rose-500/20";
              }

              return (
                <div
                  key={budget._id}
                  className={`card animate-item flex flex-col justify-between ${borderHighlight} hover:shadow-[0_0_25px_rgba(0,0,0,0.5)] transition-all duration-300`}
                >
                  <div>
                    {/* Category Details & Delete Action */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl font-bold">
                          💼
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-slate-200 capitalize">
                            {budget.category}
                          </h4>
                          <span className={`text-xs font-semibold ${textStatusColor}`}>
                            {formattedPercent}% Used
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => setOpenDeleteAlert({ show: true, id: budget._id })}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors duration-200"
                        title="Delete Budget"
                      >
                        <LuTrash2 size={16} />
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden mb-4">
                      <div
                        className={`${progressColor} h-full rounded-full transition-all duration-500 ease-out`}
                        style={{ width: `${Math.min(percent, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Pricing Overview */}
                  <div className="flex items-center justify-between text-sm mt-2 border-t border-white/5 pt-3">
                    <div>
                      <span className="text-slate-500 text-xs block font-bold uppercase tracking-wider">Spent</span>
                      <span className="text-slate-200 font-bold">
                        ₹{addThousandsSeparator(budget.spent)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500 text-xs block font-bold uppercase tracking-wider">Limit</span>
                      <span className="text-[#ffb703] font-bold">
                        ₹{addThousandsSeparator(budget.amount)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Add/Edit Budget Modal */}
        <Modal
          isOpen={openAddModal}
          onClose={() => setOpenAddModal(false)}
          title="Set Category Budget"
        >
          <div className="flex flex-col gap-4">
            <Input
              value={newBudget.category}
              onChange={(e) => setNewBudget({ ...newBudget, category: e.target.value })}
              label="Category Name"
              placeholder="e.g., Food, Entertainment, Utilities"
              type="text"
            />
            <Input
              value={newBudget.amount}
              onChange={(e) => setNewBudget({ ...newBudget, amount: e.target.value })}
              label="Monthly Limit (₹)"
              placeholder="e.g., 500"
              type="number"
            />
            <div className="flex justify-end mt-4">
              <button
                type="button"
                className="add-btn add-btn-fill"
                onClick={handleSetBudget}
              >
                Set Budget
              </button>
            </div>
          </div>
        </Modal>

        {/* Delete Budget Modal */}
        <Modal
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({ show: false, id: null })}
          title="Delete Budget"
        >
          <DeleteAlert
            content="Are you sure you want to delete this budget limit?"
            onDelete={() => handleDeleteBudget(openDeleteAlert.id)}
            onClose={() => setOpenDeleteAlert({ show: false, id: null })}
          />
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Budgets;
