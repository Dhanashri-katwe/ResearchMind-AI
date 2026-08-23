function StatsCards({ result }) {
  if (!result) return null;

  const paperCount = result.papers.length;

  const years = result.papers
    .map((paper) => Number(paper.year))
    .filter((year) => !isNaN(year));

  const oldestYear =
    years.length > 0 ? Math.min(...years) : "-";

  const latestYear =
    years.length > 0 ? Math.max(...years) : "-";

  const topicCount = result.recommended_topics.length;

  const cards = [
    {
      icon: "📄",
      title: "Research Papers",
      value: paperCount,
    },
    {
      icon: "📅",
      title: "Years Covered",
      value: `${oldestYear} - ${latestYear}`,
    },
    {
      icon: "🤖",
      title: "AI Summary",
      value: "Generated",
    },
    {
      icon: "🔥",
      title: "Recommended Topics",
      value: topicCount,
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "25px",
        marginBottom: "50px",
      }}
    >
      {cards.map((card, index) => (
        <div
          key={index}
          style={{
            background: "rgba(17,24,39,0.8)",
            border: "1px solid rgba(96,165,250,0.25)",
            borderRadius: "18px",
            padding: "28px",
            color: "white",
            textAlign: "center",
            transition: "0.3s",
          }}
        >
          <div
            style={{
              fontSize: "42px",
              marginBottom: "15px",
            }}
          >
            {card.icon}
          </div>

          <h3
            style={{
              color: "#60A5FA",
              marginBottom: "12px",
            }}
          >
            {card.title}
          </h3>

          <h2>{card.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;