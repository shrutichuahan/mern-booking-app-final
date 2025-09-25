const express = require("express");
const { createTrip, getTrips, deleteTrip } = require("../controllers/tripController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();


router.post("/", protect, admin, createTrip);


router.get("/", getTrips);


router.delete("/:id", protect, admin, deleteTrip);

module.exports = router;
