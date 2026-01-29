const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    libraryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Library",
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
     
      unique: true,
      lowercase: true
    },

    phone: {
      type: String,
      required: true
    },

    shift: {
      type: String,
      enum: ["morning", "evening","fullday"],
      required: true
    },
    seat: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Seat",
  default: null,
},

    joiningDate: {
      type: Date,
      required: true
    },

    feeAmount: {
      type: Number,
      required: true
    },

    lastFeePaidDate: {
      type: Date
    },

    nextDueDate: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ["ACTIVE", "DUE", "INACTIVE"],
      default: "ACTIVE"
    }
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Student ||
  mongoose.model("Student", studentSchema);