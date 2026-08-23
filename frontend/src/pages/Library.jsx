import { useEffect, useState } from "react";
import API from "../services/api";

function MyLibrary() {
  const [papers, setPapers] = useState([]);
  const [filteredPapers, setFilteredPapers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedSummary, setSelectedSummary] = useState(null);

  useEffect(() => {
    fetchLibrary();
  }, []);

  const fetchLibrary = async () => {
    try {
      const response = await API.get("/library/");

      setPapers(response.data);
      setFilteredPapers(response.data);

    } catch (err) {
      console.error(err);
      alert("Failed to load library.");
    }
  };

  useEffect(() => {

    const filtered = papers.filter((paper) =>
      paper.title.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredPapers(filtered);

  }, [search, papers]);

  const removePaper = async (id) => {

    if (!window.confirm("Remove this paper from your library?"))
      return;

    try {

      await API.delete(`/library/${id}`);

      fetchLibrary();

    } catch (err) {

      console.error(err);

      alert("Unable to remove paper.");

    }

  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        padding: "120px 60px 60px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "42px",
          marginBottom: "40px",
        }}
      >
        📚 My Library
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "45px",
        }}
      >
        <input
          placeholder="🔍 Search saved papers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "600px",
            padding: "16px 22px",
            borderRadius: "12px",
            border: "1px solid #374151",
            background: "#111827",
            color: "white",
            outline: "none",
            fontSize: "16px",
          }}
        />
      </div>

      {filteredPapers.length === 0 ? (
        <h3
          style={{
            textAlign: "center",
            color: "#94A3B8",
          }}
        >
          No saved papers yet.
        </h3>
      ) : (
        filteredPapers.map((paper) => (
          <div
            key={paper.id}
            style={{
              background: "#111827",
              border: "1px solid #374151",
              borderRadius: "16px",
              padding: "28px",
              marginBottom: "25px",
            }}
          >
            <h2
              style={{
                color: "#60A5FA",
                marginBottom: "15px",
              }}
            >
              📄 {paper.title}
            </h2>

            <p>
              <strong>👤 Authors:</strong> {paper.authors}
            </p>

            <p>
              <strong>📅 Published:</strong> {paper.year}
            </p>

            <p>
              <strong>⭐ Saved On:</strong> {paper.saved_at}
            </p>

            <div
              style={{
                display: "flex",
                gap: "15px",
                marginTop: "25px",
              }}
            >
              <button
                onClick={() => setSelectedSummary(paper.summary)}
                style={buttonStyle}
              >
                📑 Summary
              </button>

              <button
                onClick={() => window.open(paper.url, "_blank")}
                style={buttonStyle}
              >
                🔗 Open Paper
              </button>

              <button
                onClick={() => removePaper(paper.id)}
                style={{
                  ...buttonStyle,
                  background: "#DC2626",
                }}
              >
                🗑 Remove
              </button>
            </div>
          </div>
        ))
      )}

      {selectedSummary && (
        <div
          onClick={() => setSelectedSummary(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "700px",
              background: "#111827",
              padding: "35px",
              borderRadius: "18px",
              border: "1px solid #374151",
            }}
          >
            <h2
              style={{
                color: "#60A5FA",
                marginBottom: "20px",
              }}
            >
              📑 AI Summary
            </h2>

            <p
              style={{
                lineHeight: "1.8",
                color: "#E5E7EB",
              }}
            >
              {selectedSummary}
            </p>

            <button
              onClick={() => setSelectedSummary(null)}
              style={{
                marginTop: "25px",
                ...buttonStyle,
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const buttonStyle = {
  background: "#2563EB",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "600",
};

export default MyLibrary;