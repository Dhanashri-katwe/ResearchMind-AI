import { useNavigate } from "react-router-dom";

function QuickAction({ icon, title, description, route }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(route)}
      style={{
        background: "#111827",
        border: "1px solid rgba(255,255,255,.08)",
        borderRadius: "18px",
        padding: "25px",
        cursor: "pointer",
        transition: ".3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.borderColor = "#3B82F6";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor =
          "rgba(255,255,255,.08)";
      }}
    >
      <div
        style={{
          fontSize: "40px",
          marginBottom: "18px",
        }}
      >
        {icon}
      </div>

      <h2
        style={{
          color: "white",
          marginBottom: "10px",
        }}
      >
        {title}
      </h2>

      <p
        style={{
          color: "#94A3B8",
          lineHeight: "1.6",
        }}
      >
        {description}
      </p>
    </div>
  );
}

export default QuickAction;