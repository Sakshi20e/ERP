// backend\models\CertificateDistribution.js

const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema({
  batchId: {
    type: String,
    required: true,
  },
  centerName: String,
  jobRole: String,
  batchSize: Number,
  batchEnrolled: Number,
  candidateId: String,
  candidateName: String,
  distributionMode: String,
  distributionDate: String,
});

module.exports = mongoose.model("CertificateDistribution", certificateSchema);
