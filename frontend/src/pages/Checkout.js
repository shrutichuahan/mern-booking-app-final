import { useLocation, useNavigate } from "react-router-dom";
import { createBooking } from "../services/api";

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { trip, selectedSeats } = location.state || {};

  if (!trip || !selectedSeats) return <p>No booking data!</p>;

  const totalPrice = selectedSeats.length * trip.price;

  const confirmBooking = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await createBooking(
        { tripId: trip._id, seats: selectedSeats },
        token
      );
      alert("✅ Booking Successful!");
      // Redirect to Ticket Page with booking details
      navigate("/ticket", { state: { booking: res.data.booking } });
    } catch (err) {
      alert("❌ Booking failed!");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>
      <p><b>{trip.from} → {trip.to}</b></p>
      <p>Seats: {selectedSeats.join(", ")}</p>
      <p>Total Price: ₹{totalPrice}</p>

      <h3>Payment Method</h3>
      <label>
        <input type="radio" name="payment" defaultChecked /> Cash on Delivery (Mock)
      </label>
      <br />
      <label>
        <input type="radio" name="payment" /> Online Payment (Mock)
      </label>

      <br /><br />
      <button onClick={confirmBooking}>Confirm Booking</button>
    </div>
  );
}

export default Checkout;
