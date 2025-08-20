// backend\routes\certificateDistributionRoutes.js

const express = require("express");
const router = express.Router();
const controller = require("../controllers/certificateDistributionController");

router.post("/", controller.createDistribution);
router.get("/batch/:batchId", controller.getByBatchId);

router.delete("/:id", controller.deleteDistribution);


module.exports = router;
