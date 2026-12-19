const mongoose = require("mongoose");
const Expense = require("../models/Expense");
const Budget = require("../models/Budget");


// Add expense Source...

const addExpense = async (req , res) => {
    const userId = req.user.id;

    try {
        const {icon, category, amount, date} = req.body;

        //Validation: Check for missing fields...
        if (!category || !amount || !date) {
            return res.status(400).json({message: "All fields are required"});
        }

        const newExpense = new Expense({
            userId,
            icon,
            category: category.trim(),
            amount: Number(amount),
            date: new Date(date)
        });

        await newExpense.save();

        // Check if user has a budget for this category
        const budget = await Budget.findOne({ userId, category: category.trim() });
        let budgetWarning = null;

        if (budget) {
            // Calculate total spent in the current month for this category
            const startOfMonth = new Date();
            startOfMonth.setDate(1);
            startOfMonth.setHours(0, 0, 0, 0);

            const endOfMonth = new Date();
            endOfMonth.setMonth(endOfMonth.getMonth() + 1);
            endOfMonth.setDate(0);
            endOfMonth.setHours(23, 59, 59, 999);

            const monthlyExpenses = await Expense.aggregate([
                {
                    $match: {
                        userId: new mongoose.Types.ObjectId(String(userId)),
                        category: category.trim(),
                        date: { $gte: startOfMonth, $lte: endOfMonth }
                    }
                },
                {
                    $group: {
                        _id: null,
                        total: { $sum: "$amount" }
                    }
                }
            ]);

            const totalSpent = monthlyExpenses[0]?.total || 0;
            budgetWarning = {
                hasBudget: true,
                limit: budget.amount,
                spent: totalSpent,
                exceeded: totalSpent > budget.amount,
                percentUsed: (totalSpent / budget.amount) * 100
            };
        }

        res.status(200).json({
            ...newExpense.toObject(),
            budgetWarning
        });
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message})
    }
};

// Get all expense Source...

const getAllExpense = async (req , res) => {
    const userId = req.user.id;

    try {
        const expense = await Expense.find({userId}).sort({date: -1});
        res.json(expense);
    } catch (error) {
        res.status(500).json({message: "server error"})
    }
};


// Delete expense Source...

const deleteExpense = async (req , res) => {
    try {
        await Expense.findByIdAndDelete(req.params.id);
        res.json({message: "Expense deleted successfully"})
    } catch (error) {
        res.status(500).json({message: "server error"})
    }
};

// Download Excel...

const downloadExpenseExcel = async (req , res) => {
    const userId = req.user.id;

    try {
        const xlsx = require("xlsx");
        const expense = await Expense.find({userId}).sort({date: -1});

        //Prepare data for Excel...
        const data = expense.map((item) => ({
            Category: item.category,
            Amount: item.amount,
            Date: item.date.toLocaleDateString(),
        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb , ws , "Expense");
        const buffer = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });
        res.setHeader("Content-Disposition", 'attachment; filename="expense_details.xlsx"');
        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.send(buffer);
    } catch (error) {
        res.status(500).json({message: "server error"}); 
    }
};

module.exports = {
    addExpense,
    getAllExpense,
    deleteExpense,
    downloadExpenseExcel,
};