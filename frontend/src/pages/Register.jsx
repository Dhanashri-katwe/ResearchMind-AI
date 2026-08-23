import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      await API.post("/auth/register", {
        name,
        email,
        password,
      });

      setSuccess("Registration successful! Redirecting to Login...");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.detail || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(circle at top,#1E3A8A 0%,#020617 45%,#020617 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "450px",
          height: "450px",
          background: "#3B82F6",
          filter: "blur(180px)",
          opacity: 0.18,
          borderRadius: "50%",
          top: "-120px",
          left: "-120px",
        }}
      />

      <div
        style={{
          width: "420px",
          background: "rgba(17,24,39,0.85)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(96,165,250,.25)",
          borderRadius: "20px",
          padding: "40px",
          color: "white",
          boxShadow: "0 15px 40px rgba(0,0,0,.4)",
          zIndex: 2,
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#60A5FA",
            marginBottom: "10px",
          }}
        >
          Create Account 🚀
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94A3B8",
            marginBottom: "35px",
            lineHeight: "1.6",
          }}
        >
          Join ResearchMind AI and save your research journey.
        </p>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          {error && (
            <p
              style={{
                color: "#F87171",
                textAlign: "center",
                marginBottom: "15px",
              }}
            >
              {error}
            </p>
          )}

          {success && (
            <p
              style={{
                color: "#4ADE80",
                textAlign: "center",
                marginBottom: "15px",
              }}
            >
              {success}
            </p>
          )}

          <button
            type="submit"
            style={buttonStyle}
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#CBD5E1",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#60A5FA",
              textDecoration: "none",
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "18px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,.15)",
  background: "rgba(255,255,255,.05)",
  color: "white",
  fontSize: "16px",
  outline: "none",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "15px",
  borderRadius: "10px",
  border: "none",
  background: "#2563EB",
  color: "white",
  fontWeight: "600",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "10px",
};

export default Register;