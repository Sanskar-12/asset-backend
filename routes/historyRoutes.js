const express = require("express");
const router = express.Router();
const historyController = require("../controllers/historyController");
const authMiddleware = require("../middleware/auth");

// History routes
router.get(
  "/asset/:assetId",
  authMiddleware,
  historyController.getAssetHistory,
);
router.get("/", authMiddleware, historyController.getAllHistory);
router.get(
  "/activity/recent",
  authMiddleware,
  historyController.getRecentActivity,
);
router.get(
  "/activity/monthly",
  authMiddleware,
  historyController.getMonthlyActivityData,
);

module.exports = router;
