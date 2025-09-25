import { useState } from "react";
import { createBooking } from "../services/api";
import "./Booking.css";

function Booking() {
  const [tripId, setTripId] = useState("");
  const [seats, setSeats] = useState("");
  const [message, setMessage] = useState("");

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const seatArray = seats.split(",").map((s) => s.trim());

      const res = await createBooking({ tripId, seats: seatArray }, token);
      setMessage(`✅ Booking Successful! ID: ${res.data.booking._id}`);
    } catch (err) {
      setMessage("❌ Booking Failed. Please try again.");
    }
  };

  return (
    <div className="booking-container">
      <h2>Book Your Trip</h2>
      <form onSubmit={handleBooking} className="booking-form">
        <input
          type="text"
          placeholder="Enter Trip ID"
          value={tripId}
          onChange={(e) => setTripId(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter Seats (comma separated, e.g. A1,A2)"
          value={seats}
          onChange={(e) => setSeats(e.target.value)}
          required
        />
        <button type="submit">Book Now</button>
      </form>

      {message && <p className="booking-message">{message}</p>}
    </div>
  );
}

export default Booking;
