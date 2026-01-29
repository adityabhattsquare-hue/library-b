const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");
const {
  ownerDashboardAnalytics
} = require("../controllers/dashboard.controller");

const router = express.Router();

router.get(
  "/owner",
  authMiddleware,
  roleMiddleware("OWNER"),
  ownerDashboardAnalytics
);

module.exports = router;
