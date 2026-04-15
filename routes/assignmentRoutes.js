const express = require("express");
const router = express.Router();
const assignmentController = require("../controllers/assignmentController");
const authMiddleware = require("../middleware/auth");

// Assignment routes
router.post("/", authMiddleware, assignmentController.createAssignment);
router.get("/", authMiddleware, assignmentController.getAllAssignments);
router.get("/:id", authMiddleware, assignmentController.getAssignmentById);
router.post(
  "/:assignmentId/return",
  authMiddleware,
  assignmentController.returnAsset,
);
router.post("/transfer", authMiddleware, assignmentController.transferAsset);
router.get("/user/:userId", authMiddleware, assignmentController.getUserAssets);
router.get(
  "/history/:assetId",
  authMiddleware,
  assignmentController.getAssignmentHistory,
);

module.exports = router;
