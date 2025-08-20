const mongoose = require("mongoose");

const traineeAttendanceSchema = new mongoose.Schema({
  batchId: { type: String, required: true },
  date: { type: String, required: true },
  classTiming: { type: String },
  records: [
    {
      traineeId: String,
      traineeName: String,
      present: Boolean,
    },
  ],
});

module.exports = mongoose.model("TraineeAttendance", traineeAttendanceSchema);
