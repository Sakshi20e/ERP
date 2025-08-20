// File: routes/reportRoutes.js
const express = require('express');
const router = express.Router();
const { getCandidateTrainingReport, getBatchWiseCandidateReport, getBatchIds } = require('../controllers/reportController');



router.get('/batch-ids', getBatchIds);
router.get('/candidate-training-status', getCandidateTrainingReport);
router.get('/batch-candidates/:batchId', getBatchWiseCandidateReport);

module.exports = router;