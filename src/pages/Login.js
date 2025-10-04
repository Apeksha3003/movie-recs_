import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [form, setForm] = useState({ name: "", email: "", username: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      ...form,
      joined: new Date().toLocaleDateString(),
    };

    // Save user to state + localStorage
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));

    // Redirect to profile
    navigate("/profile");
  };

  return (
    <main className="login-page">
      <h2>Login / Register 👤</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Name:
          <input type="text" name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Email:
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Username:
          <input type="text" name="username" value={form.username} onChange={handleChange} required />
        </label>
        <button type="submit">Submit</button>
      </form>
    </main>
  );
}
