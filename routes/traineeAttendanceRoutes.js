const express = require("express");
const router = express.Router();
const controller = require("../controllers/traineeAttendanceController");

router.post("/", controller.createTraineeAttendance);
router.get("/:batchId", controller.getTraineeAttendanceByBatch);

module.exports = router;
