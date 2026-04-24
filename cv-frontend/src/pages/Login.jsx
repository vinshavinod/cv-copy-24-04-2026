import { useState } from "react";
import API from "../api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import './css/login.css'

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/internsdetails/login/", {
        username,
        password,
      });

      // save tokens
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      toast.success("Login successful!");

      // redirect
      window.location.href = "/dashboard";
    } catch (err) {
      toast.error("Invalid credentials");
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="login-container">
  <form onSubmit={handleSubmit}>
    <h2>Login</h2>

    <input
      type="text"
      placeholder="Email / Username"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      required
    />

    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />

    <button type="submit">Login</button>
  </form>
</div>

    </>
  );
}

export default Login;
