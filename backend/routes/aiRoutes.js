const express = require("express");
const { getAiInsights } = require("../controllers/aiController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/insights", protect, getAiInsights);

module.exports = router;
