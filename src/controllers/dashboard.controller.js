const Student = require("../models/student.model");
const Fee = require("../models/Fee.model");
const Library = require("../models/Library.model");

exports.ownerDashboardAnalytics = async (req, res) => {
  try {
    const library = await Library.findOne({ ownerId: req.user.id });
    if (!library) {
      return res.status(404).json({ message: "Library not found" });
    }

    const libraryId = library._id;

    const totalStudents = await Student.countDocuments({ libraryId });

    const activeStudents = await Student.countDocuments({
      libraryId,
      status: "ACTIVE"
    });

    const dueStudents = await Student.countDocuments({
      libraryId,
      status: "DUE"
    });

    // Monthly collection
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const monthlyCollection = await Fee.aggregate([
      {
        $match: {
          libraryId,
          paidOn: { $gte: startOfMonth }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    // Today's collection
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const todayCollection = await Fee.aggregate([
      {
        $match: {
          libraryId,
          paidOn: { $gte: startOfDay }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    res.status(200).json({
      totalStudents,
      activeStudents,
      dueStudents,
      monthlyCollection: monthlyCollection[0]?.total || 0,
      todayCollection: todayCollection[0]?.total || 0
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
