import { useContext } from "react";
import { AppContext } from "./AppContext";

export default function Orders() {
  const { orders } = useContext(AppContext);

  return (
    <div className="orders-page">
      <h1>Your Orders 🧾</h1>

      {orders.length === 0 ? (
        <p>No orders yet 😔</p>
      ) : (
        orders.map((order, i) => (
          <div key={i} className="order-card">
            {order.map((item, j) => (
              <p key={j}>🍔 {item.name}</p>
            ))}
          </div>
        ))
      )}
    </div>
  );
}