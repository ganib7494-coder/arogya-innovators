const express = require("express");
const router = express.Router();
const facilityController = require("../controllers/facilityController");

// Public endpoints - no auth required for viewing facilities
router.get("/", facilityController.getAllFacilities);
router.get("/:id", facilityController.getFacilityById);

module.exports = router;