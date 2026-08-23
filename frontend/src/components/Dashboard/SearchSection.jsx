import { useState } from "react";

function SearchSection() {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!query.trim()) return;

    console.log(query);

    // Later:
    // navigate("/search?q=" + query)
  };

  return (
    <div
      style={{
        marginTop: "45px",
        marginBottom: "55px",
      }}
    >
      <h2
        style={{
          color: "white",
          fontSize: "32px",
          marginBottom: "10px",
        }}
      >
        What would you like to research today?
      </h2>

      <p
        style={{
          color: "#94A3B8",
          marginBottom: "25px",
        }}
      >
        Search millions of research papers with AI assistance.
      </p>

      <div
        style={{
          display: "flex",
          background: "#111827",
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,.08)",
          overflow: "hidden",
        }}
      >
        <input
          type="text"
          placeholder="Search research papers..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
          style={{
            flex: 1,
            padding: "20px",
            background: "transparent",
            border: "none",
            color: "white",
            fontSize: "18px",
            outline: "none",
          }}
        />

        <button
          onClick={handleSearch}
          style={{
            padding: "0 28px",
            background: "#2563EB",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          🔍
        </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "18px",
          flexWrap: "wrap",
        }}
      >
        {[
          "Machine Learning",
          "Healthcare AI",
          "Computer Vision",
          "Robotics",
          "Cyber Security",
        ].map((item) => (
          <button
            key={item}
            onClick={() => setQuery(item)}
            style={{
              background: "#0F172A",
              border: "1px solid rgba(255,255,255,.08)",
              color: "#94A3B8",
              padding: "8px 16px",
              borderRadius: "25px",
              cursor: "pointer",
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchSection;