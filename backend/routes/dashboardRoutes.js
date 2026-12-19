const express = require("express");
const authMiddlewareMod = require("../middlewares/authMiddleware");
const { protect } = authMiddlewareMod.default || authMiddlewareMod;
const dashboardControllerMod = require("../controllers/dashboardController");
const { getDashboardData } = dashboardControllerMod.default || dashboardControllerMod;

const router = express.Router();

router.get("/" , protect , getDashboardData);

module.exports = router;