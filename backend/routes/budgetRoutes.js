const express = require("express");
const budgetControllerMod = require("../controllers/budgetController");
const { setBudget, getBudgets, deleteBudget } = budgetControllerMod.default || budgetControllerMod;
const authMiddlewareMod = require("../middlewares/authMiddleware");
const { protect } = authMiddlewareMod.default || authMiddlewareMod;

const router = express.Router();

router.post("/set", protect, setBudget);
router.get("/list", protect, getBudgets);
router.delete("/:id", protect, deleteBudget);

module.exports = router;
