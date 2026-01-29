const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");
const {
  createLibrary,
  getLibraryDetails,
  updateLibrary,
  getLibraryDashboard
} = require("../controllers/library.controller");

const router = express.Router();

// OWNER only
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("OWNER"),
  createLibrary
);

router.get(
  "/details",
  authMiddleware,
  roleMiddleware("OWNER"),
  getLibraryDetails
);

router.put(
  "/update",
  authMiddleware,
  roleMiddleware("OWNER"),
  updateLibrary
);

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("OWNER"),
  getLibraryDashboard
);

module.exports = router;
