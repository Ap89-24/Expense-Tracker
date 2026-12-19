const express = require("express");

const incomeControllerMod = require("../controllers/incomeController");
const {
    addIncome,
    getAllIncome,
    deleteIncome,
    downloadIncomeExcel
} = incomeControllerMod.default || incomeControllerMod;

const authMiddlewareMod = require("../middlewares/authMiddleware");
const { protect } = authMiddlewareMod.default || authMiddlewareMod;

const router = express.Router();

router.post("/add", protect , addIncome);
router.get("/get", protect , getAllIncome);
router.get("/downloadexcel" , protect , downloadIncomeExcel);
router.delete("/:id" , protect , deleteIncome);


module.exports = router;