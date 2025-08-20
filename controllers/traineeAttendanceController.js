const TraineeAttendance = require("../models/TraineeAttendance");

exports.createTraineeAttendance = async (req, res) => {
  try {
    const { batchId, date, classTiming, records } = req.body;
    const attendance = new TraineeAttendance({ batchId, date, classTiming, records });
    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    console.error("Error saving trainee attendance:", error);
    res.status(500).json({ error: "Failed to save trainee attendance" });
  }
};

exports.getTraineeAttendanceByBatch = async (req, res) => {
  try {
    const { batchId } = req.params;
    const records = await TraineeAttendance.find({ batchId });
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch trainee attendance records" });
  }
};
