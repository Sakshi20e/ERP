const ProjectInitiation = require('../models/ProjectInitiation');

exports.createProject = async (req, res) => {
  try {
    const project = new ProjectInitiation(req.body);
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllProjects = async (req, res) => {
  try {
    const projects = await ProjectInitiation.find().sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching projects', error });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await ProjectInitiation.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Not found' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await ProjectInitiation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    await ProjectInitiation.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDropdownOptions = async (req, res) => {
  try {
    const projects = await ProjectInitiation.find({}, 'stateName scheme piaName sanctionOrderNo');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dropdown options' });
  }
};

exports.getSchemes = async (req, res) => {
  try {
    const schemes = await ProjectInitiation.distinct('scheme');
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch schemes', error: error.message });
  }
};

exports.getSanctionsByScheme = async (req, res) => {
  try {
    const { scheme } = req.params;
    const sanctions = await ProjectInitiation.find({ scheme }).distinct('sanctionOrderNo');
    res.json(sanctions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStatesBySanction = async (req, res) => {
  try {
    const { sanction } = req.params;
    const states = await ProjectInitiation.find({ sanctionOrderNo: sanction }).distinct('stateName');
    res.json(states);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDistrictsByState = async (req, res) => {
  try {
    const { state } = req.params;
    const districts = await ProjectInitiation.find({ stateName: state }).distinct('districtName');
    res.json(districts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createProject = async (req, res) => {
  try {
    // projectId aayi ho to ignore karo
    if (req.body.projectId) {
      delete req.body.projectId;
    }

    const project = new ProjectInitiation(req.body);
    await project.save();

    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

