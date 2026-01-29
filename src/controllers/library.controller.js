const Library = require("../models/Library.model");
const Student = require("../models/student.model");
const Fee = require("../models/Fee.model");

/**
 * =========================
 * CREATE LIBRARY (OWNER)
 * =========================
 */
exports.createLibrary = async (req, res) => {
  try {
    const { name, address, totalseats, } = req.body;

    const library = await Library.create({
      ownerId: req.user.id,
      name,
      address,
      totalseats,
    });

    res.status(201).json({
      message: "Library created successfully",
      library
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * =========================
 * GET LIBRARY DETAILS
 * =========================
 */
exports.getLibraryDetails = async (req, res) => {
  try {
    const library = await Library.findOne({
      ownerId: req.user.id
    });

    if (!library) {
      return res.status(404).json({ message: "Library not found" });
    }

    res.status(200).json(library);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * =========================
 * UPDATE LIBRARY
 * =========================
 */
exports.updateLibrary = async (req, res) => {
  try {
    const updatedLibrary = await Library.findOneAndUpdate(
      { ownerId: req.user.id },
      req.body,
      { new: true }
    );

    if (!updatedLibrary) {
      return res.status(404).json({ message: "Library not found" });
    }

    res.status(200).json({
      message: "Library updated successfully",
      updatedLibrary
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * =========================
 * LIBRARY DASHBOARD (OWNER)
 * =========================
 */
exports.getLibraryDashboard = async (req, res) => {
  try {
    const library = await Library.findOne({ ownerId: req.user.id });

    if (!library) {
      return res.status(404).json({ message: "Library not found" });
    }

    const totalStudents = await Student.countDocuments({
      libraryId: library._id
    });

    const activeStudents = await Student.countDocuments({
      libraryId: library._id,
      status: "ACTIVE"
    });

    const dueStudents = await Student.countDocuments({
      libraryId: library._id,
      status: "DUE"
    });

    const totalCollection = await Fee.aggregate([
      { $match: { libraryId: library._id } },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    res.status(200).json({
      libraryName: library.name,
      totalStudents,
      activeStudents,
      dueStudents,
      totalCollection: totalCollection[0]?.total || 0
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
