const Training = require('../models/trainingModel');

// Create
exports.createTraining = async (req, res) => {
  try {
    const { title, trainer, date, duration, batch } = req.body;
    const training = await Training.create({ title, trainer, date, duration, batch });
    res.status(201).json(training);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Read All
exports.getTrainings = async (req, res) => {
  try {
    const trainings = await Training.find();
    res.json(trainings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Read by ID
exports.getTrainingById = async (req, res) => {
  try {
    const training = await Training.findById(req.params.id);
    if (!training) return res.status(404).json({ message: 'Not found' });
    res.json(training);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update
exports.updateTraining = async (req, res) => {
  try {
    const training = await Training.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(training);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete
exports.deleteTraining = async (req, res) => {
  try {
    await Training.findByIdAndDelete(req.params.id);
    res.json({ message: 'Training deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
