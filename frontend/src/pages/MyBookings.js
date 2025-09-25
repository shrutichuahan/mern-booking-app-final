import { useEffect, useState } from "react";
import { getMyBookings, cancelBooking } from "../services/api";
import "./MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await getMyBookings(token);
        setBookings(res.data);
      } catch (err) {
        setError("❌ Failed to load bookings.");
      }
    };

    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await cancelBooking(id, token);
      setBookings(bookings.filter((b) => b._id !== id));
    } catch (err) {
      alert("❌ Failed to cancel booking.");
    }
  };

  return (
    <div className="mybookings-container">
      <h2>My Bookings</h2>
      {error && <p className="mybookings-error">{error}</p>}

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="mybookings-list">
          {bookings.map((b) => (
            <div className="booking-card" key={b._id}>
              <h3>
                {b.trip.from} → {b.trip.to}
              </h3>
              <p>Date: {new Date(b.trip.date).toLocaleString()}</p>
              <p>Seats: {b.seats.join(", ")}</p>
              <p>Total Price: ₹{b.totalPrice}</p>
              <p>Status: {b.status}</p>
              <button onClick={() => handleCancel(b._id)}>Cancel</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
