// backend/routes/trainerAttendanceRoutes.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/trainerAttendanceController");

router.post("/", controller.createTrainerAttendance);
router.get("/:batchId", controller.getTrainerAttendanceByBatch);

module.exports = router;
