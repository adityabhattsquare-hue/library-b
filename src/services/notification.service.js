const cron = require("node-cron");
const Student = require("../models/student.model");
const User = require("../models/user.model");

/**
 * Runs every day at 9 AM
 * ┌───────────── minute (0)
 * │ ┌───────────── hour (9)
 * │ │ ┌───────────── day of month (*)
 * │ │ │ ┌───────────── month (*)
 * │ │ │ │ ┌───────────── day of week (*)
 */
cron.schedule("0 9 * * *", async () => {
  console.log("🔔 Running Fee Reminder Cron Job");

  try {
    const today = new Date();
    const reminderDate = new Date();
    reminderDate.setDate(today.getDate() + 5); // 5 days before due

    const students = await Student.find({
      nextDueDate: { $lte: reminderDate },
      status: { $ne: "INACTIVE" }
    }).populate("userId", "name email phone");

    for (const student of students) {
      const remainingDays = Math.ceil(
        (student.nextDueDate - today) / (1000 * 60 * 60 * 24)
      );

      console.log(
        `📩 Reminder: ${student.userId.name} | Due in ${remainingDays} days`
      );

      // 🔥 Later plug Email / WhatsApp / SMS here
    }

  } catch (error) {
    console.error("Cron Error:", error);
  }
});
