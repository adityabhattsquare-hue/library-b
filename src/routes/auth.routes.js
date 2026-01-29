const express = require("express");
const { body } = require("express-validator");
const { register, login } = require("../controllers/auth.controller");

const router = express.Router();

router.post(
  "/register",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
    body("phone").notEmpty()
  ],
  register
);

router.post(
  "/login",
  [
    body("email").isEmail(),
    body("password").exists()
  ],
  login
);

module.exports = router;
