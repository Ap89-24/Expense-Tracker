const express = require("express");
const aiControllerMod = require("../controllers/aiController");
const { getAiInsights } = aiControllerMod.default || aiControllerMod;
const authMiddlewareMod = require("../middlewares/authMiddleware");
const { protect } = authMiddlewareMod.default || authMiddlewareMod;

const router = express.Router();

router.get("/insights", protect, getAiInsights);

module.exports = router;
