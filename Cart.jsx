import { useContext } from "react";
import { AppContext } from "./AppContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart } = useContext(AppContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="page">
      <h1>Cart 🛒</h1>

      {cart.map((item, i) => (
        <p key={i}>{item.name} - ₹{item.price}</p>
      ))}

      <h2>Total: ₹{total}</h2>

      <button onClick={() => navigate("/payment")}>
        Proceed to Payment
      </button>
    </div>
  );
}