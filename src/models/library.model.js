// src/models/Library.model.js
const mongoose = require('mongoose')

const librarySchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: true
    },

    address: {
      type: String
    },
    totalseats: {
      type: Number
    },

    shifts: {
      type: [String],
      enum: ["Morning", "Evening","Fullday"],
      default: ["Morning", "Evening","Fullday"]
    },


    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports= mongoose.model("Library", librarySchema);
