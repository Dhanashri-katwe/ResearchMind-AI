import "./About.css";

export default function About() {
  return (
    <div className="about-page">
        {[...Array(35)].map((_, i) => (
  <div
    key={i}
    className="star"
    style={{
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 4}s`,
    }}
  />
))}

      {/* Background */}
      <div className="bg-circle circle1"></div>
      <div className="bg-circle circle2"></div>

      <div className="floating-paper paper1">📄</div>
      <div className="floating-paper paper2">📄</div>
      <div className="floating-paper paper3">📄</div>
      <div className="floating-paper paper4">📄</div>
      <div className="floating-paper paper5">📄</div>
      <div className="floating-paper paper6">📄</div>
      <div className="floating-paper paper7">📄</div>
      <div className="floating-paper paper8">📄</div>
      <div className="floating-paper paper9">📄</div>
      <div className="floating-paper paper10">📄</div>

      {[...Array(25)].map((_, i)=>(

<div

key={i}

className="particle"

style={{

left:`${Math.random()*100}%`,

top:`${Math.random()*100}%`,

animationDuration:`${15+Math.random()*20}s`,

animationDelay:`${Math.random()*10}s`

}}

></div>

))}

      {/* Hero */}

      <section className="about-hero">

        <div className="brain">🧠</div>

        <h1>
          Empowering Researchers with
          <span> Artificial Intelligence</span>
        </h1>

        <p>
          ResearchMind AI is an intelligent research assistant designed to
          simplify literature exploration through AI-powered paper search,
          summarization, comparison, research gap detection, trend analysis,
          and personal knowledge management.
        </p>

      </section>
      {/* HOW IT WORKS */}

<section className="workflow-section">

    <h2>
        How ResearchMind AI Works
    </h2>

    <p className="workflow-subtitle">
        From discovering papers to organizing your research,
        ResearchMind AI simplifies every step of your research journey.
    </p>

    <div className="workflow">

        <div className="workflow-card">
            <div className="workflow-icon">🔍</div>
            <h3>Search Papers</h3>
            <p>
                Search millions of research papers from arXiv
                using intelligent keyword search.
            </p>
        </div>

        <div className="workflow-line"></div>

        <div className="workflow-card">
            <div className="workflow-icon">📄</div>
            <h3>AI Summarization</h3>
            <p>
                Instantly generate concise summaries to
                understand research faster.
            </p>
        </div>

        <div className="workflow-line"></div>

        <div className="workflow-card">
            <div className="workflow-icon">⚖️</div>
            <h3>Paper Comparison</h3>
            <p>
                Compare multiple papers to identify
                similarities and differences.
            </p>
        </div>

        <div className="workflow-line"></div>

        <div className="workflow-card">
            <div className="workflow-icon">💡</div>
            <h3>Research Gap</h3>
            <p>
                Discover unexplored opportunities
                using AI-powered gap detection.
            </p>
        </div>

        <div className="workflow-line"></div>

        <div className="workflow-card">
            <div className="workflow-icon">📈</div>
            <h3>Trend Analysis</h3>
            <p>
                Analyze current research trends
                and emerging topics.
            </p>
        </div>

        <div className="workflow-line"></div>

        <div className="workflow-card">
            <div className="workflow-icon">📚</div>
            <h3>Save to Library</h3>
            <p>
                Save important papers to your
                personal library for future reference.
            </p>
        </div>

    </div>

</section>
{/* WHY CHOOSE US */}

<section className="why-section">

    <h2>Why Choose ResearchMind AI?</h2>

    <div className="why-grid">

        <div className="why-card">
            <div className="why-icon">🧠</div>
            <h3>AI Powered</h3>
            <p>
                Advanced AI assists you in understanding
                research papers quickly and efficiently.
            </p>
        </div>

        <div className="why-card">
            <div className="why-icon">⚡</div>
            <h3>Fast Analysis</h3>
            <p>
                Save hours of reading by generating
                summaries and comparisons instantly.
            </p>
        </div>

        <div className="why-card">
            <div className="why-icon">📄</div>
            <h3>Millions of Papers</h3>
            <p>
                Access a vast collection of research
                papers from arXiv.
            </p>
        </div>

        <div className="why-card">
            <div className="why-icon">📚</div>
            <h3>Personal Library</h3>
            <p>
                Save, organize and revisit important
                research papers anytime.
            </p>
        </div>

    </div>

</section>

{/* STATISTICS */}

<section className="stats-section">

    <h2>ResearchMind AI in Numbers</h2>

    <div className="stats-grid">

        <div className="stat-card">
            <h1>2M+</h1>
            <p>Research Papers</p>
        </div>

        <div className="stat-card">
            <h1>7</h1>
            <p>AI Features</p>
        </div>

        <div className="stat-card">
            <h1>24/7</h1>
            <p>Availability</p>
        </div>

        <div className="stat-card">
            <h1>100%</h1>
            <p>Free to Use</p>
        </div>

    </div>





</section>
{/* CTA */}

<section className="cta-section">

    <h2>Ready to Transform Your Research?</h2>

    <p>
        Discover papers faster, understand them better,
        and organize your research effortlessly with ResearchMind AI.
    </p>

    <a href="/">
        <button className="cta-btn">
            🚀 Start Research
        </button>
    </a>

</section>

    </div>
  );
}