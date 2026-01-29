const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");
const {
  payFee,
  getFeeHistory,
  getFeeDashboard
} = require("../controllers/fee.controller");

const router = express.Router();

// OWNER pays fee
router.post(
  "/pay",
  authMiddleware,
  roleMiddleware("OWNER"),
  payFee
);

// Fee history
router.get(
  "/history/:studentId",
  authMiddleware,
  roleMiddleware(["OWNER", "STUDENT"]),
  getFeeHistory
);
router.get("/fees/dashboard", authMiddleware, getFeeDashboard);


module.exports = router;
