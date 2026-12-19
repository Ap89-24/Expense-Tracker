const express = require("express");

const expenseControllerMod = require("../controllers/expenseController");
const {
    addExpense,
    getAllExpense,
    deleteExpense,
    downloadExpenseExcel
} = expenseControllerMod.default || expenseControllerMod;

const authMiddlewareMod = require("../middlewares/authMiddleware");
const { protect } = authMiddlewareMod.default || authMiddlewareMod;

const router = express.Router();

router.post("/add", protect , addExpense);
router.get("/get", protect , getAllExpense);
router.get("/downloadexcel" , protect , downloadExpenseExcel);
router.delete("/:id" , protect , deleteExpense);


module.exports = router;