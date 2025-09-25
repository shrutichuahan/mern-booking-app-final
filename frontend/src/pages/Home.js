import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="overlay">
        <h1 className="title">🚍 Welcome to Booking App</h1>
        <p className="subtitle">
          Book your trips easily, select seats, and download tickets instantly!
        </p>
        <button
          className="home-btn"
          onClick={() => (window.location.href = "/trips")}
        >
          Explore Trips
        </button>
      </div>
    </div>
  );
}

export default Home;
