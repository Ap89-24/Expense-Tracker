const mongoose = require("mongoose");
const Budget = require("../models/Budget");
const Expense = require("../models/Expense");

// Set or update a budget
const setBudget = async (req, res) => {
    const userId = req.user.id;
    const { category, amount } = req.body;

    if (!category || amount === undefined || amount === null || isNaN(amount) || amount < 0) {
        return res.status(400).json({ message: "Valid category and amount are required" });
    }

    try {
        const budget = await Budget.findOneAndUpdate(
            { userId, category: category.trim() },
            { amount: Number(amount) },
            { upsert: true, new: true, runValidators: true }
        );
        res.status(200).json(budget);
    } catch (error) {
        res.status(500).json({ message: "Server error setting budget", error: error.message });
    }
};

// Get all budgets with spent amount for the current month
const getBudgets = async (req, res) => {
    const userId = req.user.id;
    const userObjectId = new mongoose.Types.ObjectId(String(userId));

    try {
        // Current month bounds
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);

        const endOfMonth = new Date();
        endOfMonth.setMonth(endOfMonth.getMonth() + 1);
        endOfMonth.setDate(0);
        endOfMonth.setHours(23, 59, 59, 999);

        // Fetch all budgets
        const budgets = await Budget.find({ userId }).sort({ category: 1 });

        // Aggregate expenses for the current month by category
        const expenses = await Expense.aggregate([
            {
                $match: {
                    userId: userObjectId,
                    date: { $gte: startOfMonth, $lte: endOfMonth }
                }
            },
            {
                $group: {
                    _id: "$category",
                    totalSpent: { $sum: "$amount" }
                }
            }
        ]);

        // Map aggregated expenses to a lookup object
        const expenseMap = {};
        expenses.forEach(item => {
            expenseMap[item._id] = item.totalSpent;
        });

        // Combine budget and spending info
        const result = budgets.map(budget => {
            const spent = expenseMap[budget.category] || 0;
            return {
                _id: budget._id,
                category: budget.category,
                amount: budget.amount,
                spent,
                exceeded: spent > budget.amount,
                createdAt: budget.createdAt,
                updatedAt: budget.updatedAt
            };
        });

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: "Server error fetching budgets", error: error.message });
    }
};

// Delete budget
const deleteBudget = async (req, res) => {
    try {
        await Budget.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Budget deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server error deleting budget", error: error.message });
    }
};

module.exports = {
    setBudget,
    getBudgets,
    deleteBudget,
};
