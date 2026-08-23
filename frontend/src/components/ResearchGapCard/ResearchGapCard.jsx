import "./ResearchGapCard.css";

function ResearchGapCard({ gap }) {

  if (!gap) return null;

  return (
    <div className="gap-card">

      <h2>🧠 AI Research Gap Analysis</h2>

      <div className="gap-box">
        <h3>📚 Current Research</h3>
        <p>{gap.current_research}</p>
      </div>

      <div className="gap-box">
        <h3>🔍 Research Gap</h3>
        <p>{gap.research_gap}</p>
      </div>

      <div className="gap-box">
        <h3>🚀 Future Scope</h3>
        <p>{gap.future_scope}</p>
      </div>

    </div>
  );
}

export default ResearchGapCard;