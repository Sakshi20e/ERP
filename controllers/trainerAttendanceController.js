// backend/controllers/trainerAttendanceController.js
const TrainerAttendance = require("../models/TrainerAttendance");

exports.createTrainerAttendance = async (req, res) => {
  try {
    const { batchId, date, classTiming, records } = req.body;
    const attendance = new TrainerAttendance({ batchId, date, classTiming, records });
    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    console.error("Error saving attendance:", error);
    res.status(500).json({ error: "Failed to save attendance" });
  }
};

exports.getTrainerAttendanceByBatch = async (req, res) => {
  try {
    const { batchId } = req.params;
    const records = await TrainerAttendance.find({ batchId });
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch records" });
  }
};
