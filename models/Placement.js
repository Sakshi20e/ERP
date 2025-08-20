const mongoose = require("mongoose");

const candidatePlacementSchema = new mongoose.Schema({
  candidateId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  employerName: String,
  jobRole: String,
  salary: Number,
  placementDate: String,
  status: {
    type: String,
    enum: ["Placed", "Not Placed"],
    default: "Not Placed"
  }
});

const placementSchema = new mongoose.Schema({
  batchId: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  batchEnrolled: {
    type: Number,
    required: true
  },
  dropout: {
    type: Number,
    required: true
  },
  trained: {
    type: Number,
    required: true
  },
  appointed: {
    type: Number,
    required: true
  },
  candidates: [candidatePlacementSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model("Placement", placementSchema);
