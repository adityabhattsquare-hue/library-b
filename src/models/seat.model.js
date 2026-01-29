const mongoose = require("mongoose");

const seatSchema = new mongoose.Schema(
  {
    library: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Library",
      required: true,
    },

    seatNumber: {
      type: Number,
      required: true,
    },

    
  morning: {
    isOccupied: { type: Boolean, default: false },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      default: null,
    },
  
  },

  evening: {
    isOccupied: { type: Boolean, default: false },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      default: null,
    },
   
  },
    fullday: {
    isOccupied: { type: Boolean, default: false },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      default: null,
    },
    
  },

  },
  { timestamps: true }
);

// prevent duplicate seat numbers in same library
seatSchema.index({ library: 1, seatNumber: 1 }, { unique: true });

module.exports = mongoose.model("Seat", seatSchema);
