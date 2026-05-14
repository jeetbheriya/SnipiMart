const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUsers } = require("../controller/authController.js");
const { protect } = require('../middleware/authMiddleware.js');

router.post("/register", registerUser);
router.post("/login", loginUser);
// router.post("./logout", logoutUser);
router.get("/users", protect, getUsers);

module.exports = router;

