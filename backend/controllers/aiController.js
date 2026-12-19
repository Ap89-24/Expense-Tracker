const mongoose = require("mongoose");
const Expense = require("../models/Expense");
const Income = require("../models/Income");

// Safely attempt to require the Gemini SDK to prevent crashes if not installed
let GoogleGenerativeAI;
try {
    const sdk = require("@google/generative-ai");
    GoogleGenerativeAI = sdk.GoogleGenerativeAI;
} catch (e) {
    console.warn("@google/generative-ai package is not installed. Running in template-based fallback mode.");
}

const getAiInsights = async (req, res) => {
    const userId = req.user.id;
    const userObjectId = new mongoose.Types.ObjectId(String(userId));

    try {
        // Current month bounds
        const currentStart = new Date();
        currentStart.setDate(1);
        currentStart.setHours(0, 0, 0, 0);

        const currentEnd = new Date();
        currentEnd.setMonth(currentEnd.getMonth() + 1);
        currentEnd.setDate(0);
        currentEnd.setHours(23, 59, 59, 999);

        // Previous month bounds
        const prevStart = new Date();
        prevStart.setMonth(prevStart.getMonth() - 1);
        prevStart.setDate(1);
        prevStart.setHours(0, 0, 0, 0);

        const prevEnd = new Date();
        prevEnd.setDate(0);
        prevEnd.setHours(23, 59, 59, 999);

        // Group expenses by category for current month
        const currentExpenses = await Expense.aggregate([
            {
                $match: {
                    userId: userObjectId,
                    date: { $gte: currentStart, $lte: currentEnd }
                }
            },
            {
                $group: {
                    _id: "$category",
                    total: { $sum: "$amount" }
                }
            }
        ]);

        // Group expenses by category for previous month
        const prevExpenses = await Expense.aggregate([
            {
                $match: {
                    userId: userObjectId,
                    date: { $gte: prevStart, $lte: prevEnd }
                }
            },
            {
                $group: {
                    _id: "$category",
                    total: { $sum: "$amount" }
                }
            }
        ]);

        // Map previous expenses for O(1) lookup
        const prevMap = {};
        prevExpenses.forEach(item => {
            prevMap[item._id] = item.total;
        });

        // Compute comparative variance
        const categoryComparisons = currentExpenses.map(item => {
            const prevTotal = prevMap[item._id] || 0;
            const diff = item.total - prevTotal;
            const percentChange = prevTotal > 0 ? (diff / prevTotal) * 100 : 100;
            return {
                category: item._id,
                currentSpent: item.total,
                previousSpent: prevTotal,
                diff,
                percentChange
            };
        }).sort((a, b) => b.currentSpent - a.currentSpent);

        // Fetch current month total income and expenses
        const totalIncomeData = await Income.aggregate([
            {
                $match: {
                    userId: userObjectId,
                    date: { $gte: currentStart, $lte: currentEnd }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: "$amount" }
                }
            }
        ]);

        const totalExpenseData = await Expense.aggregate([
            {
                $match: {
                    userId: userObjectId,
                    date: { $gte: currentStart, $lte: currentEnd }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: "$amount" }
                }
            }
        ]);

        const totalIncome = totalIncomeData[0]?.total || 0;
        const totalExpense = totalExpenseData[0]?.total || 0;
        const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

        let insightsText = "";
        let isAiGenerated = false;

        // Try using Google Gemini API if key is present
        if (process.env.GEMINI_API_KEY && GoogleGenerativeAI) {
            try {
                const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
                const model = ai.getGenerativeModel({ model: "gemini-3.6-flash" }, { timeout: 20000 });

                const prompt = `
                You are a premium, friendly personal finance AI advisor. Analyze this user's monthly financial metrics and write a concise, conversational, and direct set of 3 smart recommendations. Do not use bullet points or markdown headings. Write as a friendly assistant speaking directly to the user (use "you" and "your"). Keep it under 150 words. Be encouraging but direct.

                Financial Stats for this Month:
                - Total Income: ₹${totalIncome}
                - Total Expenses: ₹${totalExpense}
                - Savings Rate: ${savingsRate.toFixed(1)}%
                
                Category Comparisons (Current vs. Previous Month):
                ${categoryComparisons.map(c => `- ${c.category}: spent ₹${c.currentSpent} (change from last month: ${c.percentChange.toFixed(0)}%)`).join('\n')}
                `;

                const result = await model.generateContent(prompt);
                insightsText = result.response.text();
                isAiGenerated = true;
            } catch (aiError) {
                console.error("Gemini API call failed, reverting to local templates:", aiError.message);
            }
        }

        // Fallback to local heuristic templates if AI did not generate
        if (!isAiGenerated) {
            const tips = [];
            
            if (totalIncome === 0) {
                tips.push("You haven't logged any income this month. Start by adding your salary or freelance earnings to establish your balance.");
            } else if (savingsRate < 20) {
                tips.push(`Your savings rate is currently at ${savingsRate.toFixed(0)}%, which is below the recommended 20%. Try cutting down on non-essential categories to build a stronger safety net.`);
            } else {
                tips.push(`Great job! You saved ${savingsRate.toFixed(0)}% of your income this month. You're building solid wealth. Keep it up!`);
            }

            // Find category with biggest increase
            let biggestIncreaser = null;
            categoryComparisons.forEach(c => {
                if (c.diff > 0 && (!biggestIncreaser || c.diff > biggestIncreaser.diff)) {
                    biggestIncreaser = c;
                }
            });

            if (biggestIncreaser) {
                tips.push(`Your spending in "${biggestIncreaser.category}" has increased by ₹${biggestIncreaser.diff} compared to last month. Setting a budget cap here could save you significant money.`);
            }

            // Find top spending category
            let topSpender = null;
            categoryComparisons.forEach(c => {
                if (!topSpender || c.currentSpent > topSpender.currentSpent) {
                    topSpender = c;
                }
            });

            if (topSpender && topSpender.currentSpent > 0) {
                tips.push(`"${topSpender.category}" is your highest expense category at ₹${topSpender.currentSpent}. Look for small opportunities to reduce costs in this area.`);
            }

            insightsText = tips.join(" ");
        }

        res.status(200).json({
            insights: insightsText,
            isAiGenerated,
            stats: {
                totalIncome,
                totalExpense,
                savingsRate,
                categoryComparisons
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Server error generating insights", error: error.message });
    }
};

module.exports = { getAiInsights };
