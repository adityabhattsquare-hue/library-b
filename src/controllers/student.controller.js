const User = require("../models/user.model");
const Student = require("../models/student.model");
const Library = require("../models/Library.model");
const Fee = require("../models/Fee.model");
const Seat = require("../models/seat.model");

/**
 * =========================
 * ADD STUDENT (OWNER)
 * =========================
 */
exports.addStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      seat,       // seatno
      shift,      // "morning" | "evening"
      joiningDate,
      feeAmount
    } = req.body;

    // 🔍 Find library
    const library = await Library.findOne({ ownerId: req.user.id });
    if (!library) {
      return res.status(404).json({ message: "Library not found" });
    }

    // ❌ Check duplicate student
    const existingUser = await Student.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Phone number already registered",
      });
    }

    // 📅 Fee dates
    const joinDate = new Date(joiningDate);
    const nextDueDate = new Date(joinDate);
    nextDueDate.setMonth(nextDueDate.getMonth() + 1);

    // 🪑 Fetch seat
    const seatDoc = await Seat.findOne({seatNumber:seat,library:req.user.library});
    if (!seatDoc) {
      return res.status(404).json({ message: "Seat not found" });
    }

    // ❌ Seat conflict check
    if (shift === "morning" && seatDoc.morning.isOccupied) {
      return res.status(400).json({ message: "Seat already occupied in morning shift" });
    }

    if (shift === "evening" && seatDoc.evening.isOccupied) {
      return res.status(400).json({ message: "Seat already occupied in evening shift" });
    }

    // 👤 Create student
    const student = await Student.create({
      userId: library.ownerId,
      libraryId: library._id,
      name,
      email,
      phone,
      shift,
      joiningDate: joinDate,
      feeAmount,
      seat: seatDoc._id,
      lastFeePaidDate: null,
      nextDueDate,
      status: "ACTIVE",
    });

    // 🔗 Assign student to seat (SHIFT-WISE)
    if (shift === "morning") {
      seatDoc.morning.isOccupied = true;
      seatDoc.morning.student = student._id;
    }

    if (shift === "evening") {
      seatDoc.evening.isOccupied = true;
      seatDoc.evening.student = student._id;
    }
    if (shift === "fullday") {
      seatDoc.fullday.isOccupied = true;
      seatDoc.fullday.student = student._id;
    }

    await seatDoc.save();

    return res.status(201).json({
      success: true,
      message: "Student added and seat assigned successfully",
      student,
    });

  } catch (error) {
    console.error("Add student error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


/**
 * =========================
 * GET ALL STUDENTS (OWNER)
 * =========================
 */
exports.getAllStudents = async (req, res) => {
  try {
    const library = await Library.findOne({ ownerId: req.user.id });
    if (!library) {
      return res.status(404).json({ message: "Library not found" });
    }

    const students = await Student.find({ libraryId: library._id })
      .populate("userId", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * =========================
 * GET SINGLE STUDENT
 * =========================
 */
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate("userId", "name email phone");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * =========================
 * UPDATE STUDENT
 * =========================
 */
exports.updateStudent = async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student updated successfully",
      updatedStudent
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * =========================
 * UPDATE STUDENT STATUS
 * =========================
 */
exports.updateStudentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student status updated",
      student
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * =========================
 * STUDENT DASHBOARD
 * =========================
 */
exports.studentDashboard = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.id })
      .populate("libraryId", "name");

    if (!student) {
      return res.status(404).json({ message: "Student record not found" });
    }

    const today = new Date();
    const remainingDays = Math.ceil(
      (student.nextDueDate - today) / (1000 * 60 * 60 * 24)
    );

    const feeHistory = await Fee.find({ studentId: student._id })
      .sort({ paidOn: -1 });

    res.status(200).json({
      libraryName: student.libraryId.name,
      shift: student.shift,
      feeAmount: student.feeAmount,
      nextDueDate: student.nextDueDate,
      remainingDays,
      status: student.status,
      feeHistory
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

