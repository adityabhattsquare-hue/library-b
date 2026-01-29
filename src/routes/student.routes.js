const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");
const {
  addStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  updateStudentStatus,
  studentDashboard
} = require("../controllers/student.controller");

const router = express.Router();

// OWNER routes
router.post(
  "/add",
  authMiddleware,
  roleMiddleware("OWNER"),
  addStudent
);

router.get(
  "/all",
  authMiddleware,
  roleMiddleware("OWNER"),
  getAllStudents
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("OWNER"),
  getStudentById
);

router.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware("OWNER"),
  updateStudent
);

router.patch(
  "/status/:id",
  authMiddleware,
  roleMiddleware("OWNER"),
  updateStudentStatus
);

// STUDENT dashboard
router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("STUDENT"),
  studentDashboard
);

module.exports = router;
