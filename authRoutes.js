const express = require("express");
const router = express.Router();
const authController = require("../Controllers/authcontrollers");

// Register
router.post("/register", authController.register);

// Login
router.post("/login", authController.login);

module.exports = router;
