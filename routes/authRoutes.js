const express = require("express");
const authController = require("../controllers/authController");
const router = express.Router();
const auth = require("../middleware/auth");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/profile", auth, authController.getprofile);

module.exports = router;
