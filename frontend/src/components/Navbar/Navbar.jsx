import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 1000,
        backdropFilter: "blur(20px)",
        background: "rgba(2,6,23,0.75)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: "1300px",
          margin: "auto",
          padding: "18px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            textDecoration: "none",
          }}
        >
          <div style={{ fontSize: "30px" }}>🧠</div>

          <h2
            style={{
              color: "white",
              fontWeight: "700",
              margin: 0,
            }}
          >
            ResearchMind
            <span style={{ color: "#3B82F6" }}> AI</span>
          </h2>
        </Link>

        {/* Navigation Menu */}
        <div
          style={{
            display: "flex",
            gap: "35px",
            color: "white",
            fontWeight: "500",
          }}
        >
          <Link style={linkStyle} to="/">
            Home
          </Link>

          <Link style={linkStyle} to="/features">
            Features
          </Link>

          <Link style={linkStyle} to="/about">
            About
          </Link>

          
        </div>

        {/* Right Side */}
        {!isAuthenticated ? (
          <div
            style={{
              display: "flex",
              gap: "15px",
            }}
          >
            <button
              style={loginButton}
              onClick={() => navigate("/login")}
            >
              Login
            </button>

            <button
              style={registerButton}
              onClick={() => navigate("/register")}
            >
              Get Started
            </button>
          </div>
        ) : (
          <div
            style={{
              position: "relative",
            }}
          >
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "transparent",
                border: "none",
                color: "white",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              👤 {user?.name} ▼
            </button>

            {menuOpen && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: "50px",
                  width: "230px",
                  background: "#111827",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,.1)",
                  overflow: "hidden",
                  boxShadow: "0 15px 35px rgba(0,0,0,.4)",
                }}
              >
                <div
                  style={{
                    padding: "18px",
                    borderBottom: "1px solid rgba(255,255,255,.08)",
                  }}
                >
                  <div
                    style={{
                      color: "#60A5FA",
                      fontWeight: "700",
                    }}
                  >
                    👤 {user?.name}
                  </div>
                </div>

                <MenuItem
                  text="📚 My Library"
                  to="/library"
                  onClick={() => setMenuOpen(false)}
                />

                <MenuItem
                  text="🕘 Search History"
                  to="/history"
                  onClick={() => setMenuOpen(false)}
                />

                <div
                  onClick={handleLogout}
                  style={{
                    padding: "14px 18px",
                    cursor: "pointer",
                    color: "#F87171",
                    transition: "0.25s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "#1F2937";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "transparent";
                  }}
                >
                  🚪 Logout
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

function MenuItem({ text, to, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      style={{
        display: "block",
        padding: "14px 18px",
        color: "white",
        textDecoration: "none",
        transition: "0.25s",
      }}
      onMouseEnter={(e) => {
        e.target.style.background = "#1F2937";
      }}
      onMouseLeave={(e) => {
        e.target.style.background = "transparent";
      }}
    >
      {text}
    </Link>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "white",
  transition: "0.25s",
};

const loginButton = {
  padding: "10px 22px",
  background: "transparent",
  color: "white",
  border: "1px solid #3B82F6",
  borderRadius: "10px",
  cursor: "pointer",
};

const registerButton = {
  padding: "10px 24px",
  background: "linear-gradient(90deg,#3B82F6,#8B5CF6)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontWeight: "600",
  cursor: "pointer",
};

export default Navbar;