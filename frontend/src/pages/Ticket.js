// frontend/src/pages/Ticket.js
import { useLocation } from "react-router-dom";
import jsPDF from "jspdf";

function Ticket() {
  const location = useLocation();
  const { booking } = location.state || {};

  if (!booking) return <p>No ticket data found!</p>;

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("🎟 Booking Ticket", 20, 20);

    doc.setFontSize(12);
    doc.text(`Booking ID: ${booking._id}`, 20, 40);
    doc.text(`From: ${booking.trip.from}`, 20, 50);
    doc.text(`To: ${booking.trip.to}`, 20, 60);
    doc.text(`Date: ${new Date(booking.trip.date).toLocaleString()}`, 20, 70);
    doc.text(`Seats: ${booking.seats.join(", ")}`, 20, 80);
    doc.text(`Total Price: ₹${booking.totalPrice}`, 20, 90);
    doc.text(`Status: ${booking.status}`, 20, 100);

    doc.save("ticket.pdf");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎟 Ticket Confirmation</h2>
      <p><b>Booking ID:</b> {booking._id}</p>
      <p><b>From:</b> {booking.trip.from}</p>
      <p><b>To:</b> {booking.trip.to}</p>
      <p><b>Date:</b> {new Date(booking.trip.date).toLocaleString()}</p>
      <p><b>Seats:</b> {booking.seats.join(", ")}</p>
      <p><b>Total Price:</b> ₹{booking.totalPrice}</p>
      <p><b>Status:</b> {booking.status}</p>

      <button onClick={downloadPDF} style={{ marginTop: "15px" }}>
        📥 Download Ticket (PDF)
      </button>
    </div>
  );
}

export default Ticket;
