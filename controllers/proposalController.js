const Proposal = require('../models/Proposal');

// GET all
exports.getProposals = async (req, res) => {
  const proposals = await Proposal.find();
  res.json({ proposals });
};

// GET by ID
exports.getProposal = async (req, res) => {
  const proposal = await Proposal.findById(req.params.id);
  res.json(proposal);
};

// POST create
exports.createProposal = async (req, res) => {
  console.log("Request Body:", req.body);
  const newProposal = new Proposal(req.body);
  await newProposal.save();
  res.status(201).json({ message: "Proposal created", proposal: newProposal });
};



// PUT update
exports.updateProposal = async (req, res) => {
  const updated = await Proposal.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

// DELETE
exports.deleteProposal = async (req, res) => {
  await Proposal.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted successfully' });
};

// exports.createProposal = async (req, res) => {
//   if (!req.permissions?.canAdd) { // req.permissions middleware se aayega
//     return res.status(403).json({ message: 'Not allowed' });
//   }
//   const newProposal = new Proposal(req.body);
//   await newProposal.save();
//   res.status(201).json({ message: "Proposal created", proposal: newProposal });
// };

// exports.updateProposal = async (req, res) => {
//   if (!req.permissions?.canEdit) {
//     return res.status(403).json({ message: 'Not allowed' });
//   }
//   const updated = await Proposal.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json(updated);
// };

// exports.deleteProposal = async (req, res) => {
//   if (!req.permissions?.canDelete) {
//     return res.status(403).json({ message: 'Not allowed' });
//   }
//   await Proposal.findByIdAndDelete(req.params.id);
//   res.json({ message: 'Deleted successfully' });
// };
