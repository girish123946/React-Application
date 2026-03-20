import { useContext } from "react";
import { AppContext } from "./AppContext";
import { useNavigate } from "react-router-dom";

export default function Payment() {
  const { placeOrder } = useContext(AppContext);
  const navigate = useNavigate();

  const handlePayment = () => {
    placeOrder();
    alert("Payment Successful ✅");
    navigate("/orders");
  };

  return (
    <div className="page">
      <h1>Payment 💳</h1>
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
}