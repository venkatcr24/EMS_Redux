const express = require("express");
const { signUp,login } = require("../controller/authController");
const { signupValidation, loginValidation } = require("../validation/authValidation");
const router = express.Router();

router.post('/signup',signupValidation,signUp);
router.post('/login',loginValidation,login);

module.exports = router;