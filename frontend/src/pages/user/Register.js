import React, { useState } from "react";
import { registerUser } from "../../api/userApi";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [passwordMatch, setPasswordMatch] = useState(true);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setPasswordMatch(false);
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const res = await registerUser({ name, email, password });
      setMessage(res.data.message || "User registered successfully!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage(err.response?.data?.error || "Registration failed");
    }
  };

  // ✅ live password match check
  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    setPasswordMatch(password === e.target.value);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Register</h2>
      <form onSubmit={handleRegister} style={styles.form}>
        {/* Name */}
        <input
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {/* Email */}
        <input
          style={styles.input}
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password */}
        <div style={styles.passwordContainer}>
          <input
            style={styles.input}
            placeholder="Password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            style={styles.eyeButton}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        {/* Confirm Password */}
        <div style={styles.passwordContainer}>
          <input
            style={styles.input}
            placeholder="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            required
          />
          <button
            type="button"
            style={styles.eyeButton}
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? "🙈" : "👁️"}
          </button>
        </div>

        {/* Password Mismatch Warning */}
        {/* {!passwordMatch && (
          <p style={styles.error}>⚠️ Passwords do not match</p>
        )} */}

        {confirmPassword && (
          <p
            style={{
              ...styles.passwordStatus,
              color: passwordMatch ? "green" : "red",
            }}
          >
            {passwordMatch ? "✅ Passwords match" : "❌ Passwords do not match"}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            ...styles.button,
            backgroundColor: passwordMatch ? "#007BFF" : "#aaa",
            cursor: passwordMatch ? "pointer" : "not-allowed",
          }}
          disabled={!passwordMatch}
        >
          Register
        </button>
      </form>

      {message && (
        <p
          style={{
            ...styles.message,
            color: message.includes("match") ? "red" : "green",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
};

// ✅ Inline Styles (uniform widths & clean layout)
const styles = {
  container: {
    padding: "2rem",
    maxWidth: "400px",
    margin: "3rem auto",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  title: {
    marginBottom: "1rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    alignItems: "center",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    width: "100%", // ✅ uniform width for all fields
    boxSizing: "border-box",
  },
  passwordContainer: {
    position: "relative",
    width: "100%", // ✅ keeps same width as other inputs
  },
  eyeButton: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "18px",
  },
  button: {
    padding: "10px",
    backgroundColor: "#007BFF",
    color: "#fff",
    fontSize: "16px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    width: "100%", // ✅ uniform width for button too
  },
  error: {
    color: "red",
    fontSize: "14px",
    marginTop: "-0.5rem",
  },
  message: {
    marginTop: "1rem",
    color: "green",
    fontWeight: "500",
  },
};

export default Register;
