const express = require("express");
const router = express.Router();
const {registerController,userLoginController} = require("../controllers/auth.controller");

router.post("/register", registerController);
router.post("/login", userLoginController);

module.exports = router;
