import { useEffect, useState } from "react";

const steps = [
  "🔍 Searching Research Papers...",
  "📄 Downloading Papers...",
  "🤖 Generating AI Summaries...",
  "📈 Analyzing Research Trends...",
  "🧠 Finding Research Gaps...",
  "🎯 Generating Recommendations...",
];

function LoadingScreen() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) =>
        prev < steps.length - 1 ? prev + 1 : prev
      );
    }, 700);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        background: "#020617",
        padding: "70px",
        color: "white",
        borderRadius: "20px",
        marginTop: "40px",
        border: "1px solid rgba(96,165,250,.25)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#60A5FA",
          marginBottom: "40px",
        }}
      >
        🤖 AI Research Assistant
      </h2>

      {steps.map((step, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px",
            fontSize: "20px",
          }}
        >
          <span>{step}</span>

          <span>
            {index < currentStep
              ? "✅"
              : index === currentStep
              ? "⏳"
              : "⬜"}
          </span>
        </div>
      ))}

      <h3
        style={{
          textAlign: "center",
          marginTop: "50px",
          color: "#94A3B8",
        }}
      >
        Please wait...
      </h3>
    </div>
  );
}

export default LoadingScreen;