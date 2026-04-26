import { useState } from "react";
import { loginUser } from "../services/api";

const Login = ({ onLogin, onSwitch }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await loginUser(formData);

    if (res.token) {
      localStorage.setItem("token", res.token);
      onLogin();
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className="auth-container">
    <form className="auth-card" onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <button type="submit">Login</button>

      <p className="auth-switch" onClick={onSwitch} style={{ cursor: "pointer", color: "blue" }}>
        New user? Register
      </p>
    </form>
    </div>
  );
};

export default Login;