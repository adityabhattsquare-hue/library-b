const Fee = require("../models/Fee.model");
const Student = require("../models/Student.model");
const Library = require("../models/Library.model");

/**
 * =========================
 * PAY FEE (OWNER)
 * =========================
 */
exports.payFee = async (req, res) => {
  try {
    const { studentId, amount, paymentMode, remarks } = req.body;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Verify owner owns this library
    const library = await Library.findOne({
      _id: student.libraryId,
      ownerId: req.user.id
    });

    if (!library) {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    // Save fee
    const fee = await Fee.create({
      studentId,
      libraryId: student.libraryId,
      amount,
      paymentMode,
      remarks
    });

    // Update student dates
    const lastPaid = new Date();
    const nextDue = new Date(student.nextDueDate);
    nextDue.setMonth(nextDue.getMonth() + 1);

    student.lastFeePaidDate = lastPaid;
    student.nextDueDate = nextDue;
    student.status = "ACTIVE";
    await student.save();

    res.status(201).json({
      message: "Fee paid successfully",
      fee,
      nextDueDate: nextDue
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * =========================
 * FEE HISTORY (OWNER & STUDENT)
 * =========================
 */
exports.getFeeHistory = async (req, res) => {
  try {
    let studentId;

    if (req.user.role === "STUDENT") {
      const student = await Student.findOne({ userId: req.user.id });
      if (!student) {
        return res.status(404).json({ message: "Student record not found" });
      }
      studentId = student._id;
    } else {
      studentId = req.params.studentId;
    }

    const fees = await Fee.find({ studentId })
      .sort({ paidOn: -1 });

    res.status(200).json(fees);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getFeeDashboard = async (req, res) => {
  try {
    const { monthYear, status } = req.query;
    // monthYear format: "2026-07"

    if (!monthYear) {
      return res.status(400).json({ message: "Month & Year required" });
    }

    const [year, month] = monthYear.split("-");

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    let query = {
      libraryId: req.user.library,
    };

    // 🔹 PAID Fees
    if (status === "PAID") {
      query.lastFeePaidDate = {
        $gte: startDate,
        $lte: endDate,
      };
    }

    // 🔹 DUE Fees
    if (status === "DUE") {
      query.$or = [
        {
          nextDueDate: {
            $gte: startDate,
            $lte: endDate,
          },
        },
        { lastFeePaidDate: null },
      ];
    }

    const students = await Student.find(query)
      .select("name phone feeAmount lastFeePaidDate nextDueDate shift seat");

    res.status(200).json({
      success: true,
      count: students.length,
      students,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
