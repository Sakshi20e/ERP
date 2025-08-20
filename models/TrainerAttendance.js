// backend/models/TrainerAttendance.js
const mongoose = require("mongoose");

const trainerAttendanceSchema = new mongoose.Schema({
  batchId: { type: String, required: true },
  date: { type: String, required: true },
  classTiming: { type: String },
  records: [
    {
      trainerId: String,
      trainerName: String,
      present: Boolean,
    },
  ],
});

module.exports = mongoose.model("TrainerAttendance", trainerAttendanceSchema);
