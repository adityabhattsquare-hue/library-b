const express = require("express");
const router = express.Router();
const seatController = require("../controllers/seat.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

router.post("/create", authMiddleware, roleMiddleware("OWNER"), seatController.createSeats);
router.post("/assign", authMiddleware, roleMiddleware("OWNER"), seatController.assignSeat);
router.delete("/free/:studentId", authMiddleware, roleMiddleware("OWNER"), seatController.freeSeat);
router.get("/",authMiddleware,roleMiddleware("OWNER"),seatController.getAllSeats)


module.exports = router;
