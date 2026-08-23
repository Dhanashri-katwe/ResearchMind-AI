function StatsCard({ icon, title, value, color }) {
  return (
    <div
      style={{
        background: "rgba(17,24,39,.85)",
        border: "1px solid rgba(255,255,255,.08)",
        borderRadius: "18px",
        padding: "25px",
        transition: ".3s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.borderColor = color;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,.08)";
      }}
    >
      <div
        style={{
          fontSize: "34px",
          marginBottom: "18px",
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          color: "#CBD5E1",
          fontWeight: "500",
          marginBottom: "12px",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          color: color,
          fontSize: "38px",
          margin: 0,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default StatsCard;