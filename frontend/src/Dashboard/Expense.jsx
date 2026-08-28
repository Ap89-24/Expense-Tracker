import React, { useEffect, useState } from 'react'
import { useUserAuth } from '../hooks/useUserAuth';
import DashboardLayout from '../components/layout/DashboardLayout';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';
import toast from 'react-hot-toast';
import ExpenseOverview from '../components/Expense/ExpenseOverview';
import AddExpenseForm from '../components/Expense/AddExpenseForm';
import Modal from '../components/Modal';
import ExpenseList from '../components/Expense/ExpenseList';
import DeleteAlert from '../components/DeleteAlert';

const Expense = () => {
    useUserAuth();

     const [expenseData , setExpenseData] = useState([]);
      const [loading , setLoading] = useState(false);
      const [openDeleteAlert , setOpenDeleteAlert] = useState({
        show: false,
        data: null,
      });
      const [OpenAddExpenseModal, setOpenAddExpenseModal] = useState(false);

  //Get all expense details...
  const fetchExpenseDetails = async () => {
    if(loading) return;

    setLoading(true);

    try {
      const response = await axiosInstance.get(
        `${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`
      );

      if (response.data) {
        setExpenseData(response.data);
      }
    } catch (error) {
      console.log("Something went wrong. Please try again." , error);
    } finally {
      setLoading(false);
    }
  };

  //Handle add expense...
  const handleAddExpense = async (expense) => {
    const {category , amount , date , icon} = expense;

    //Validate Checks...
    if (!category.trim()) {
      toast.error("Category is required.")
      return;
    }

    if(!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error("Amount should be a valid number greater than 0.");
      return;
    }

    if(!date) {
      toast.error("Date is required.");
      return;
    }

    try {
      const response = await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE , {
        category,
        amount,
        date,
        icon,
      });
      console.log(API_PATHS.EXPENSE.ADD_EXPENSE);

      setOpenAddExpenseModal(false);

      const { budgetWarning } = response.data;
      if (budgetWarning && budgetWarning.exceeded) {
        toast(() => (
          <div className="flex flex-col gap-1">
            <span className="font-bold text-rose-500 flex items-center gap-1">⚠️ Budget Exceeded!</span>
            <span className="text-xs text-slate-300">
              You spent <strong>₹{budgetWarning.spent}</strong> of your <strong>₹{budgetWarning.limit}</strong> budget for <strong className="capitalize">{category}</strong>.
            </span>
          </div>
        ), {
          duration: 7000,
          style: {
            background: "#1c1917",
            color: "#f8fafc",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            borderRadius: "12px",
          }
        });
      } else if (budgetWarning && budgetWarning.percentUsed >= 80) {
        toast(() => (
          <div className="flex flex-col gap-1">
            <span className="font-bold text-amber-500 flex items-center gap-1">⚠️ Approaching Budget Limit</span>
            <span className="text-xs text-slate-300">
              You have used <strong>{budgetWarning.percentUsed.toFixed(0)}%</strong> (₹{budgetWarning.spent}/₹{budgetWarning.limit}) of your <strong className="capitalize">{category}</strong> budget.
            </span>
          </div>
        ), {
          duration: 7000,
          style: {
            background: "#1c1917",
            color: "#f8fafc",
            border: "1px solid rgba(245, 158, 11, 0.3)",
            borderRadius: "12px",
          }
        });
      } else {
        toast.success("Expense added successfully");
      }

      fetchExpenseDetails();
    } catch (error) {
      console.error(
        "Error adding expense",
        error.response?.data?.message || error.message
      );
      toast.error(error.response?.data?.message || "Failed to add expense");
    }
  };

    //Delete expense...
    const deleteExpense = async (id) => {
      try {
        await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id))
        setOpenDeleteAlert({show: false , data: null});
        toast.success("Expense details deleted successfully");
        fetchExpenseDetails();
      } catch (error) {
        console.error(
          "Error deleting expense:",
          error.response?.data?.message || error.message
        )
      }
    };
  
    //handle download expense details...
    const handleDownloadExpenseDetails = async () => {

      try{
      const response = await axiosInstance.get(
        API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
        {
          responseType: "blob",
        }
      )

      // Create a URL for the blob...
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download" , "expense_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch(error) {
        console.error("Error downloading expense details" , error);
        toast.error("Failed to download expense details. Please try again.")
    }
    };

  useEffect(() => {
    fetchExpenseDetails();
    return () => {
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
    
  return (
    <DashboardLayout activeMenu="Expense">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="animate-item">
            <ExpenseOverview
              transactions={expenseData}
              onExpenseIncome={() => setOpenAddExpenseModal(true)}
            />
          </div>

          <div className="animate-item">
            <ExpenseList
              transactions={expenseData}
              onDelete={(id) => {
                setOpenDeleteAlert({ show: true, data: id });
              }}
              onDownload={handleDownloadExpenseDetails}
            />
          </div>
        </div>

      <Modal
      isOpen={OpenAddExpenseModal}
      onClose={() => setOpenAddExpenseModal(false)}
      title="Add Expense"
      >
      <AddExpenseForm onAddExpense={handleAddExpense} />
      </Modal>

      <Modal
      isOpen={openDeleteAlert.show}
      onClose={() => setOpenDeleteAlert({show: false , data: null})}
      title="Delete Expense"
      >
       <DeleteAlert
       content="Are you sure you want to delete this expense details?"
       onDelete={()=> deleteExpense(openDeleteAlert.data)}
       onClose={() => setOpenDeleteAlert({show: false , data: null})}
       />
      </Modal>
    </div>
    </DashboardLayout>
  )
}

export default Expense
