import { useEffect, useState } from "react";
import { createTrip, fetchTrips, deleteTrip } from "../services/api";
import "./AdminTrip.css";

function AdminTrip() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [price, setPrice] = useState("");
  const [totalSeats, setTotalSeats] = useState("");
  const [trips, setTrips] = useState([]);
  const [message, setMessage] = useState("");

  // ✅ Fetch all trips
  useEffect(() => {
    const getTrips = async () => {
      try {
        const res = await fetchTrips();
        setTrips(res.data);
      } catch (err) {
        setMessage("❌ Failed to load trips.");
      }
    };
    getTrips();
  }, []);

  // ✅ Create trip
  const handleCreate = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const token = localStorage.getItem("token");
      await createTrip({ from, to, date, price, totalSeats }, token);

      setMessage("✅ Trip Created Successfully!");
      setFrom("");
      setTo("");
      setDate("");
      setPrice("");
      setTotalSeats("");

      // Refresh trips
      const res = await fetchTrips();
      setTrips(res.data);
    } catch (err) {
      setMessage("❌ Failed to create trip.");
    }
  };

  // ✅ Delete trip
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await deleteTrip(id, token);
      setTrips(trips.filter((t) => t._id !== id));
    } catch (err) {
      alert("❌ Failed to delete trip.");
    }
  };

  return (
    <div className="admin-container">
      <h2>Admin - Manage Trips</h2>

      <form onSubmit={handleCreate} className="admin-form">
        <input
          type="text"
          placeholder="From"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          required
        />
        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Total Seats"
          value={totalSeats}
          onChange={(e) => setTotalSeats(e.target.value)}
          required
        />
        <button type="submit">Create Trip</button>
      </form>

      {message && <p className="admin-message">{message}</p>}

      <div className="trips-list">
        {trips.length === 0 ? (
          <p>No trips available.</p>
        ) : (
          trips.map((trip) => (
            <div className="trip-card" key={trip._id}>
              <h3>
                {trip.from} → {trip.to}
              </h3>
              <p>Date: {new Date(trip.date).toLocaleString()}</p>
              <p>Price: ₹{trip.price}</p>
              <p>Total Seats: {trip.totalSeats}</p>
              <p>Reserved: {trip.reservedSeats.length}</p>
              <button onClick={() => handleDelete(trip._id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminTrip;
