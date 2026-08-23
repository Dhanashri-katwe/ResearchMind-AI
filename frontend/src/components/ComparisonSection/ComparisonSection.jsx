function ComparisonSection({ comparison }) {

  if (!comparison) return null;

  const rows = [
    ["🎯 Objective", comparison.objective || {}],
    ["⚙️ Methodology", comparison.methodology || {}],
    ["✅ Strengths", comparison.strengths || {}],
    ["⚠️ Limitations", comparison.limitations || {}],
    ["💡 Novelty", comparison.novelty || {}],
    ["🚀 Best Use Case", comparison.best_use_case || {}],
  ];

  return (
    <div
      style={{
        marginTop: "50px",
        marginBottom: "50px",
        padding: "30px",
        background: "#111827",
        border: "1px solid #374151",
        borderRadius: "18px",
        color: "white",
      }}
    >

      <h2
        style={{
          textAlign: "center",
          color: "#60A5FA",
          marginBottom: "35px",
        }}
      >
        📊 AI Paper Comparison
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "25px",
          gap: "20px",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "#1F2937",
            padding: "18px",
            borderRadius: "12px",
          }}
        >
          <strong style={{ color: "#60A5FA" }}>📄 Paper 1</strong>

          <p style={{ marginTop: "10px" }}>
            {comparison.paper1_title}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            background: "#1F2937",
            padding: "18px",
            borderRadius: "12px",
          }}
        >
          <strong style={{ color: "#60A5FA" }}>📄 Paper 2</strong>

          <p style={{ marginTop: "10px" }}>
            {comparison.paper2_title}
          </p>
        </div>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>

          <tr>

            <th
              style={{
                padding: "15px",
                textAlign: "left",
                borderBottom: "1px solid #374151",
                width: "20%",
              }}
            >
              Feature
            </th>

            <th
              style={{
                padding: "15px",
                textAlign: "left",
                borderBottom: "1px solid #374151",
                width: "40%",
              }}
            >
              Paper 1
            </th>

            <th
              style={{
                padding: "15px",
                textAlign: "left",
                borderBottom: "1px solid #374151",
                width: "40%",
              }}
            >
              Paper 2
            </th>

          </tr>

        </thead>

        <tbody>

          {rows.map(([feature, value]) => (

            <tr key={feature}>

              <td
                style={{
                  padding: "18px",
                  color: "#60A5FA",
                  fontWeight: "bold",
                  borderBottom: "1px solid #374151",
                  verticalAlign: "top",
                }}
              >
                {feature}
              </td>

              <td
                style={{
                  padding: "18px",
                  borderBottom: "1px solid #374151",
                  lineHeight: "1.7",
                }}
              >
                {value.paper1}
              </td>

              <td
                style={{
                  padding: "18px",
                  borderBottom: "1px solid #374151",
                  lineHeight: "1.7",
                }}
              >
                {value.paper2}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
        }}
      >

        <div
          style={{
            flex: 1,
            background: "#1F2937",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3
            style={{
              color: "#60A5FA",
            }}
          >
            📈 Similarity
          </h3>

          <h2>
            {comparison.similarity_score}%
          </h2>
        </div>

        <div
          style={{
            flex: 1,
            background: "#1F2937",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3
            style={{
              color: "#60A5FA",
            }}
          >
            🏆 Recommended Paper
          </h3>

          <h2>
            {comparison.recommended_paper}
          </h2>
        </div>

      </div>

      <div
        style={{
          marginTop: "30px",
          background: "#1F2937",
          padding: "25px",
          borderRadius: "12px",
        }}
      >

        <h3
          style={{
            color: "#60A5FA",
          }}
        >
          🤖 Overall Verdict
        </h3>

        <p
          style={{
            marginTop: "15px",
            lineHeight: "1.8",
          }}
        >
          {comparison.overall_verdict}
        </p>

      </div>

    </div>
  );
}

export default ComparisonSection;