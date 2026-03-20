import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <div className="overlay"></div>

      <div className="hero-content">
        <h1>Delicious Food Delivered 🍕</h1>
        <p>Order from your favorite restaurants instantly</p>

        <button
          className="hero-btn"
          onClick={() => navigate("/menu")}
        >
          Explore Menu 🚀
        </button>
      </div>
    </div>
  );
}