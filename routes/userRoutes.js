const express = require("express");
const router = express.Router();
const authController = require("../controllers/userController");
const authMiddleware = require("../middleware/auth");

// Auth routes
router.post("/register", authController.register);
router.post("/login", authController.login);

// User routes (protected)
router.get("/users", authMiddleware, authController.getAllUsers);
router.get("/users/:id", authMiddleware, authController.getUserById);
router.put("/users/:id", authMiddleware, authController.updateUser);
router.delete("/users/:id", authMiddleware, authController.deleteUser);

module.exports = router;
