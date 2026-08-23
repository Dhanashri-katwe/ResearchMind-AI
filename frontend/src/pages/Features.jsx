import "./Features.css";
import { useEffect } from "react";
const features = [
  {
    icon: "🔍",
    title: "AI Paper Search",
    description:
      "Search millions of research papers from arXiv using intelligent keyword-based search.",
  },
  {
    icon: "📄",
    title: "AI Summaries",
    description:
      "Generate concise AI-powered summaries to quickly understand research papers.",
  },
  {
    icon: "⚖️",
    title: "Paper Comparison",
    description:
      "Compare multiple research papers side by side to identify similarities and differences.",
  },
  {
    icon: "📈",
    title: "Research Trends",
    description:
      "Analyze research trends to discover emerging topics and popular areas of study.",
  },
  {
    icon: "💡",
    title: "Research Gap Detection",
    description:
      "Identify unexplored research opportunities and potential gaps in existing literature.",
  },
  {
    icon: "📚",
    title: "Personal Library",
    description:
      "Save your favorite research papers in your personal library for easy access anytime.",
  },
  {
    icon: "🕘",
    title: "Search History",
    description:
      "Automatically keep track of your previous searches and revisit them whenever needed.",
  },
];

export default function Features() {
    useEffect(() => {
  const move = (e) => {
    document.documentElement.style.setProperty(
      "--mouse-x",
      `${e.clientX}px`
    );

    document.documentElement.style.setProperty(
      "--mouse-y",
      `${e.clientY}px`
    );
  };

  window.addEventListener("mousemove", move);

  return () => window.removeEventListener("mousemove", move);
}, []);
  return (
    <div className="features-page">

      {/* Floating Background Papers */}
      <div className="floating-paper paper1"></div>
      <div className="floating-paper paper2"></div>
      <div className="floating-paper paper3"></div>
      <div className="floating-paper paper4"></div>
      <div className="floating-paper paper5"></div>
      <div className="floating-paper paper6"></div>

      <div className="floating-book book1">📚</div>
<div className="floating-book book2">📘</div>
<div className="floating-book book3">📙</div>
<div className="floating-book book4">📗</div>

<div className="particle p1"></div>
<div className="particle p2"></div>
<div className="particle p3"></div>
<div className="particle p4"></div>
<div className="particle p5"></div>
<div className="particle p6"></div>
<div className="particle p7"></div>
<div className="particle p8"></div>
<div className="particle p9"></div>
<div className="particle p10"></div>

      {/* Hero */}
      <section className="hero">
        <h1>
          Explore Powerful <span>AI Features</span>
        </h1>

        <p>
          Everything you need to search, analyze, organize and understand
          research papers faster using AI.
        </p>
      </section>

      {/* Feature Cards */}
      <section className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="icon">{feature.icon}</div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
          </div>
        ))}
      </section>

    </div>
  );
}