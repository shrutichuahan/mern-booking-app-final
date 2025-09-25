const Trip = require("../models/Trip");


exports.createTrip = async (req, res) => {
  try {
    const { from, to, date, price, totalSeats } = req.body;

    const trip = await Trip.create({
      from,
      to,
      date,
      price,
      totalSeats,
      reservedSeats: [],
    });

    res.status(201).json(trip);
  } catch (err) {
    console.error("❌ Error creating trip:", err.message);
    res.status(500).json({ message: "Error creating trip", error: err.message });
  }
};


exports.getTrips = async (req, res) => {
  try {
    const trips = await Trip.find();
    res.json(trips);
  } catch (err) {
    console.error("❌ Error fetching trips:", err.message);
    res.status(500).json({ message: "Error fetching trips", error: err.message });
  }
};


exports.deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.id);

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.json({ message: "Trip deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting trip:", err.message);
    res.status(500).json({ message: "Error deleting trip", error: err.message });
  }
};
