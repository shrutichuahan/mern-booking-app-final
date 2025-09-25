// frontend/src/pages/Trips.js
import { useEffect, useState } from "react";
import { fetchTrips } from "../services/api";
import { useNavigate } from "react-router-dom";

function Trips() {
  const [trips, setTrips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getTrips = async () => {
      try {
        const res = await fetchTrips();
        setTrips(res.data);
      } catch (err) {
        console.error("Error fetching trips:", err);
      }
    };
    getTrips();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Trips</h2>
      {trips.length === 0 ? (
        <p>No trips found</p>
      ) : (
        <ul>
          {trips.map((trip) => (
            <li key={trip._id}>
              <b>{trip.from} → {trip.to}</b> | Date: {new Date(trip.date).toLocaleDateString()} | Price: ₹{trip.price}
              <button 
                style={{ marginLeft: "10px" }} 
                onClick={() => navigate(`/trips/${trip._id}`)}
              >
                View Details
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Trips;
