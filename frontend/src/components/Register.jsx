import { useState } from "react";
import { registerUser } from "../services/api";

const Register = ({ onSwitch }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerUser(formData);

    if (res.message) {
      alert("Registered successfully. Please login.");
      onSwitch();
    } else {
      alert("Registration failed");
    }
  };

  return (
    <div className="auth-container">
    <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <button type="submit">Register</button>
      <p className="auth-switch" onClick={onSwitch}>Already have an account? Login</p>
    </form>
    </div>
  );
};

export default Register;