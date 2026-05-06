const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Admin route
router.get("/admin", auth, role("admin"), (req, res) => {
  res.json("Welcome Admin");
});

// Student route
router.get("/student", auth, role("student"), (req, res) => {
  res.json("Welcome Student");
});

module.exports = router;