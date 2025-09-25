const Booking = require("../models/Booking");
const Trip = require("../models/Trip");


exports.createBooking = async (req, res) => {
  try {
    const { tripId, seats } = req.body;

    const trip = await Trip.findById(tripId);
    if (!trip) return res.status(404).json({ message: "Trip not found" });

    const alreadyBooked = seats.some((seat) =>
      trip.reservedSeats.includes(seat)
    );
    if (alreadyBooked) {
      return res.status(400).json({ message: "Some seats already booked" });
    }

    trip.reservedSeats.push(...seats);
    await trip.save();

    const totalPrice = seats.length * trip.price;

    const booking = await Booking.create({
      user: req.user.id,
      trip: tripId,
      seats,
      totalPrice,
      status: "confirmed",
    });

    res.status(201).json({ booking });
  } catch (err) {
    console.error("❌ Booking Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate("trip");
    res.json(bookings);
  } catch (err) {
    console.error("❌ Get Bookings Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate("trip");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    
    if (
      booking.user.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

   
    booking.trip.reservedSeats = booking.trip.reservedSeats.filter(
      (seat) => !booking.seats.includes(seat)
    );
    await booking.trip.save();

    booking.status = "cancelled";
    await booking.save();

    res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    console.error("❌ Cancel Booking Error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
