import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await API.post("/auth/login", {
        email,
        password,
      });

      login(response.data);

      console.log("Navigating to HOME...");
navigate("/");
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail || "Login failed. Please try again."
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
          Welcome Back 👋
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94A3B8",
            marginBottom: "35px",
            lineHeight: "1.6",
          }}
        >
          Login to save papers, manage your library and access your research
          history.
        </p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            required
          />

          {error && (
            <p
              style={{
                color: "#F87171",
                marginBottom: "15px",
                textAlign: "center",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            style={buttonStyle}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <button
          style={guestButton}
          onClick={() => navigate("/")}
        >
          Continue as Guest
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#CBD5E1",
          }}
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "#60A5FA",
              textDecoration: "none",
            }}
          >
            Register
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

const guestButton = {
  width: "100%",
  padding: "15px",
  marginTop: "15px",
  borderRadius: "10px",
  background: "transparent",
  border: "1px solid rgba(255,255,255,.15)",
  color: "white",
  cursor: "pointer",
};

export default Login;