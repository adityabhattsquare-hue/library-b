const mongoose = require('mongoose')

const feeSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    libraryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Library",
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    paidOn: {
      type: Date,
      default: Date.now
    },

    paymentMode: {
      type: String,
      enum: ["CASH", "UPI", "BANK", "ONLINE"],
      default: "CASH"
    },

    remarks: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Fee',feeSchema)