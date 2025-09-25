const express = require("express");
const { createBooking, getMyBookings } = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");
const Booking = require("../models/Booking");

const router = express.Router();

router.post("/", protect, createBooking);

router.get("/me", protect, getMyBookings);

router.delete("/:id", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("trip");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    
    booking.trip.reservedSeats = booking.trip.reservedSeats.filter(
      (seat) => !booking.seats.includes(seat)
    );
    await booking.trip.save();

    await booking.deleteOne();

    res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    console.error("❌ Cancel Booking Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
