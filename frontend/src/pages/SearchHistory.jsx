import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function SearchHistory() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await API.get("/history/");
      setHistory(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load history.");
    }
  };

  const deleteHistory = async (id) => {
    if (!window.confirm("Delete this history?")) return;

    try {
      await API.delete(`/history/${id}`);
      loadHistory();
    } catch {
      alert("Failed to delete.");
    }
  };

  const clearHistory = async () => {
    if (!window.confirm("Clear entire history?")) return;

    try {
      await API.delete("/history/");
      loadHistory();
    } catch {
      alert("Failed to clear history.");
    }
  };

  const searchAgain = (query) => {
    navigate("/", {
      state: {
        query,
      },
    });
  };

  const filtered = history.filter((item) =>
    item.query.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        background: "#020617",
        minHeight: "100vh",
        color: "white",
        paddingTop: "120px",
        paddingBottom: "60px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
        }}
      >
        <h1
          style={{
            color: "#60A5FA",
            marginBottom: "30px",
          }}
        >
          🕘 Search History
        </h1>

        <input
          placeholder="🔍 Search history..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "16px",
            background: "#111827",
            color: "white",
            border: "1px solid #374151",
            borderRadius: "12px",
            marginBottom: "30px",
            fontSize: "16px",
          }}
        />

        {filtered.length === 0 ? (
          <p
            style={{
              color: "#9CA3AF",
              textAlign: "center",
            }}
          >
            No search history found.
          </p>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#111827",
                border: "1px solid #374151",
                borderRadius: "15px",
                padding: "20px",
                marginBottom: "18px",
              }}
            >
              <h3
                style={{
                  marginBottom: "10px",
                }}
              >
                🔍 {item.query}
              </h3>

              <p
                style={{
                  color: "#9CA3AF",
                }}
              >
                📅 {item.searched_at}
              </p>

              <div
                style={{
                  marginTop: "18px",
                  display: "flex",
                  gap: "12px",
                }}
              >
                <button
                  onClick={() => searchAgain(item.query)}
                  style={buttonStyle}
                >
                  🔁 Search Again
                </button>

                <button
                  onClick={() => deleteHistory(item.id)}
                  style={deleteStyle}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))
        )}

        {history.length > 0 && (
          <div
            style={{
              textAlign: "center",
              marginTop: "35px",
            }}
          >
            <button
              onClick={clearHistory}
              style={clearStyle}
            >
              🗑 Clear All History
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const buttonStyle = {
  background: "#2563EB",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
};

const deleteStyle = {
  background: "#DC2626",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  cursor: "pointer",
};

const clearStyle = {
  background: "#B91C1C",
  color: "white",
  border: "none",
  padding: "14px 30px",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "16px",
};

export default SearchHistory;