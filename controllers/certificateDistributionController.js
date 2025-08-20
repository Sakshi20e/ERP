// backend\controllers\certificateDistributionController.js


const CertificateDistribution = require("../models/CertificateDistribution");

exports.createDistribution = async (req, res) => {
  try {
    const cert = new CertificateDistribution(req.body);
    await cert.save();
    res.status(201).json(cert);
  } catch (error) {
    console.error("Error saving certificate:", error);
    res.status(500).json({ error: "Failed to save certificate distribution" });
  }
};

exports.getByBatchId = async (req, res) => {
  try {
    const { batchId } = req.params;
    // console.log("Getting certificates for batchId:", batchId);

    const records = await CertificateDistribution.find({ batchId: batchId });

    // console.log("📦 Records found:", records.length);
    res.json(records);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ error: "Failed to get certificate data" });
  }
};

exports.deleteDistribution = async (req, res) => {
  try {
    const { id } = req.params;
    await CertificateDistribution.findByIdAndDelete(id);
    res.json({ message: "Certificate record deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting record:", err);
    res.status(500).json({ error: "Failed to delete certificate record" });
  }
};
