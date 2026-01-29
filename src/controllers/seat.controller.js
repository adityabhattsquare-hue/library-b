const Seat = require("../models/seat.model");
const Student = require("../models/student.model");

exports.createSeats = async (req, res) => {
  try {
    const { seats, shift } = req.body;

    const seat = [];

    for (let i = 1; i <= seats; i++) {
      seat.push({
        library: req.user.library,
        seatNumber: i,
        
      });
    }

    await Seat.insertMany(seat);

    res.json({ message: "Seats created successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.assignSeat = async (req, res) => {
  try {
    const { studentId, seatId } = req.body;

    const seat = await Seat.findById(seatId);
    if (!seat || seat.status === "OCCUPIED") {
      return res.status(400).json({ message: "Seat not available" });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (student.seat) {
      return res
        .status(400)
        .json({ message: "Student already has a seat" });
    }

    // Assign seat
    seat.status = "OCCUPIED";
    seat.student = student._id;

    student.seat = seat._id;

    await seat.save();
    await student.save();

    res.json({ message: "Seat assigned successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.freeSeat = async (req, res) => {
  try {
    const { studentId } = req.params;

    const student = await Student.findById(studentId).populate("seat");

    if (!student || !student.seat) {
      return res.status(400).json({ message: "No seat assigned" });
    }

    const seat = await Seat.findById(student.seat._id);

    seat.status = "AVAILABLE";
    seat.student = null;

    student.seat = null;

    await seat.save();
    await student.save();

    res.json({ message: "Seat freed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllSeats = async (req, res) => {
  try {
    const seats = await Seat.find({
      library: req.user.library,
    })
      .populate("morning.student", "name phone shift")
      .populate("evening.student", "name phone shift")
      .populate("fullday.student", "name phone shift");

    return res.status(200).json({
      success: true,
      seats,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
