import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Add token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// Auth
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// Trips
export const fetchTrips = () => API.get("/trips");
export const createTrip = (data) => API.post("/trips", data);
export const deleteTrip = (id) => API.delete(`/trips/${id}`);

// Booking
export const createBooking = (data) => API.post("/bookings", data);
export const getMyBookings = () => API.get("/bookings/me");
export const cancelBooking = (id) => API.delete(`/bookings/${id}`);

export default API;
