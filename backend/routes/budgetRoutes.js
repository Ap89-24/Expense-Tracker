const express = require("express");
const { setBudget, getBudgets, deleteBudget } = require("../controllers/budgetController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/set", protect, setBudget);
router.get("/list", protect, getBudgets);
router.delete("/:id", protect, deleteBudget);

module.exports = router;
