import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api";

function ResetPassword() {
  const { uid, token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        `/internsdetails/reset-password/${uid}/${token}/`,
        {
          new_password: password,
        }
      );

      alert("Password reset successful");
      navigate("/login");
    } catch (err) {
      console.log(err.response?.data);
      setError("Reset failed. Invalid or expired link.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Set New Password</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="password"
        placeholder="New password"
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default ResetPassword;