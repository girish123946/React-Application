import { useState } from "react";

export default function Login() {
  const [user, setUser] = useState({ email: "", password: "" });

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login 🔐</h2>

        <input
          placeholder="Email"
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
        />

        <button className="login-btn">Login</button>
      </div>
    </div>
  );
}