const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  batchId: { type: String, required: true },
  date: { type: String, required: true }, // Format: YYYY-MM-DD
  records: [
    {
      username: String,
      present: Boolean,
    },
  ],
  classTiming: { type: String }, // Optional: e.g. "10:00 AM - 12:00 PM"
});

module.exports = mongoose.model('Attendance', attendanceSchema);
