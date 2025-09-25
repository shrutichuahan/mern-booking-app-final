// frontend/src/pages/TripDetails.js
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchTrips } from "../services/api";

function TripDetails() {
  const { id } = useParams(); // trip id from URL
  const [trip, setTrip] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getTrip = async () => {
      try {
        const res = await fetchTrips();
        const tripData = res.data.find((t) => t._id === id);
        setTrip(tripData);
      } catch (err) {
        console.error("Error fetching trip:", err);
      }
    };
    getTrip();
  }, [id]);

  const toggleSeat = (seat) => {
    if (trip.reservedSeats.includes(seat)) return; // already booked
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  if (!trip) return <p>Loading...</p>;

  const seats = Array.from({ length: trip.totalSeats }, (_, i) => `A${i + 1}`);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Trip Details</h2>
      <p><b>{trip.from} → {trip.to}</b></p>
      <p>Date: {new Date(trip.date).toLocaleString()}</p>
      <p>Price per seat: ₹{trip.price}</p>

      <h3>Select Seats</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 60px)", gap: "10px" }}>
        {seats.map((seat) => (
          <button
            key={seat}
            onClick={() => toggleSeat(seat)}
            style={{
              padding: "10px",
              background: trip.reservedSeats.includes(seat)
                ? "red"
                : selectedSeats.includes(seat)
                ? "green"
                : "lightgray",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: trip.reservedSeats.includes(seat) ? "not-allowed" : "pointer",
            }}
          >
            {seat}
          </button>
        ))}
      </div>

      <button
        style={{ marginTop: "20px", padding: "10px 20px" }}
        disabled={selectedSeats.length === 0}
        onClick={() => navigate("/checkout", { state: { trip, selectedSeats } })}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}

export default TripDetails;
