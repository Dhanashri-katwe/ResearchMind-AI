import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import API from "../../services/api";

import PaperCard from "../PaperCard/PaperCard";
import RecommendationCard from "../RecommendationCard/RecommendationCard";
import TrendChart from "../TrendChart/TrendChart";
import ResearchGapCard from "../ResearchGapCard/ResearchGapCard";
import ComparisonSection from "../ComparisonSection/ComparisonSection";
import LoadingScreen from "../LoadingScreen/LoadingScreen";

import { useAuth } from "../../context/AuthContext";


function Hero() {

// =========================================================
// STATE
// =========================================================

const [query, setQuery] = useState("");
const [loading, setLoading] = useState(false);
const [result, setResult] = useState(null);

const [demoOpen, setDemoOpen] = useState(false);
const [demoStep, setDemoStep] = useState(0);

const [selectedPapers, setSelectedPapers] = useState([]);
const [comparison, setComparison] = useState(null);
const [savedPapers, setSavedPapers] = useState([]);


// =========================================================
// AUTH
// =========================================================

const { isAuthenticated } = useAuth();

const navigate = useNavigate();
const location = useLocation();


// =========================================================
// DEMO ANIMATION
// =========================================================

useEffect(() => {

  if (!demoOpen) {
    return;
  }

  if (demoStep >= 7) {
    return;
  }

  const timer = setTimeout(() => {

    setDemoStep(
      (previousStep) =>
        previousStep + 1
    );

  }, 1400);

  return () => {
    clearTimeout(timer);
  };

}, [demoOpen, demoStep]);

  // =========================================================
  // SELECT PAPERS FOR COMPARISON
  // =========================================================

  const handleCompareChange = (paper) => {

    const exists = selectedPapers.find(
      (p) => p.url === paper.url
    );

    if (exists) {

      setSelectedPapers(
        selectedPapers.filter(
          (p) => p.url !== paper.url
        )
      );

      return;
    }

    if (selectedPapers.length >= 2) {

      alert("You can compare only two papers.");

      return;
    }

    setSelectedPapers([
      ...selectedPapers,
      paper
    ]);

  };


  // =========================================================
  // SAVE PAPER
  // =========================================================

  const handleSavePaper = async (paper) => {

    if (!isAuthenticated) {

      alert("Please login to save papers.");


      return;
    }

    const exists = savedPapers.find(
      (p) => p.url === paper.url
    );

    if (exists) {
      return;
    }

    const paperToSave = {
      ...paper,
      saved_at: new Date().toLocaleString()
    };

    try {

      await API.post(
        "/library/",
        paperToSave
      );

      setSavedPapers([
        ...savedPapers,
        paperToSave
      ]);

      alert("Paper saved to your library.");

    } catch (err) {

      console.error(
        "Save paper error:",
        err
      );

      alert("Failed to save paper.");
    }

  };


  // =========================================================
  // SEARCH PAPERS
  // =========================================================

  const handleSearch = async (
    searchQuery = query
  ) => {

    if (!searchQuery.trim()) {

      alert(
        "Please enter a research topic."
      );

      return;
    }

    try {

      setLoading(true);

      setResult(null);

      setComparison(null);

      setSelectedPapers([]);


      console.log(
        "======================================"
      );

      console.log(
        "SEARCH STARTED"
      );

      console.log(
        "Query:",
        searchQuery
      );


      const response = await API.post(
        "/research/",
        null,
        {
          params: {
            query: searchQuery
          }
        }
      );


      console.log(
        "========== SEARCH RESPONSE =========="
      );

      console.log(
        "Complete response:",
        response
      );

      console.log(
        "Response data:",
        response.data
      );


      if (response.data) {

        console.log(
          "Query:",
          response.data.query
        );

        console.log(
          "Papers:",
          response.data.papers
        );

        console.log(
          "Paper Count:",
          response.data.papers?.length
        );

        console.log(
          "Recommended Topics:",
          response.data.recommended_topics
        );

        console.log(
          "Research Gap:",
          response.data.research_gap
        );

        console.log(
          "Trend:",
          response.data.trend
        );

      }


      console.log(
        "======================================"
      );


      setResult(response.data);

    } catch (err) {

      console.error(
        "Research search error:",
        err
      );

      console.error(
        "Error response:",
        err.response
      );

      console.error(
        "Error data:",
        err.response?.data
      );

      alert(
        "Backend connection failed."
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================================================
  // SEARCH AGAIN FROM HISTORY
  // =========================================================

  useEffect(() => {

    if (location.state?.query) {

      const searchQuery =
        location.state.query;

      setQuery(searchQuery);

      handleSearch(searchQuery);

      window.history.replaceState(
        {},
        document.title
      );

    }

  }, [location.state]);


  // =========================================================
  // COMPARE TWO PAPERS
  // =========================================================

  const handleComparison = async () => {

    if (selectedPapers.length !== 2) {

      alert(
        "Please select exactly two papers."
      );

      return;
    }


    try {

      setLoading(true);


      console.log(
        "========== COMPARISON =========="
      );

      console.log(
        "Paper 1:",
        selectedPapers[0]
      );

      console.log(
        "Paper 2:",
        selectedPapers[1]
      );


      const response = await API.post(
        "/compare/",
        {
          paper1: selectedPapers[0],
          paper2: selectedPapers[1]
        }
      );


      console.log(
        "Comparison response:",
        response.data
      );


      setComparison(
        response.data
      );


    } catch (err) {

      console.error(
        "Comparison failed:",
        err
      );

      console.error(
        "Comparison error response:",
        err.response
      );

      console.error(
        "Comparison error data:",
        err.response?.data
      );

      alert(
        "Comparison failed."
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================================================
  // PAGE
  // =========================================================

  return (

    <>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
  style={{
    minHeight: "620px",
    paddingTop: "90px",
    paddingBottom: "70px",

    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    position: "relative",
    overflow: "hidden",

    background:
      "radial-gradient(circle at 50% 0%, #172554 0%, #020617 45%, #020617 100%)",

    boxSizing: "border-box"
  }}
>

        {/* Background glow */}

        <div
          style={{
            position: "absolute",

            width: "500px",
            height: "500px",

            borderRadius: "50%",

            background:
              "rgba(59,130,246,0.18)",

            filter:
              "blur(140px)",

            top: "-200px",
            left: "-150px",

            pointerEvents: "none"
          }}
        />


        <div
          style={{
            position: "absolute",

            width: "500px",
            height: "500px",

            borderRadius: "50%",

            background:
              "rgba(139,92,246,0.15)",

            filter:
              "blur(150px)",

            bottom: "-250px",
            right: "-150px",

            pointerEvents: "none"
          }}
        />


        {/* Hero content */}

        <div
          style={{
            width: "100%",
            maxWidth: "1000px",

            margin: "0 auto",

            padding:
              "0 24px",

            textAlign: "center",

            position: "relative",
            zIndex: 2,

            boxSizing: "border-box"
          }}
        >

          <div
            style={{
              color: "#60A5FA",

              fontSize: "14px",

              fontWeight: "600",

              letterSpacing: "4px",

              marginBottom: "24px"
            }}
          >
            AI POWERED RESEARCH ASSISTANT
          </div>


          <h1
            style={{
              margin: 0,

              color: "white",

              fontSize:
                "clamp(48px, 7vw, 82px)",

              lineHeight: "1.05",

              fontWeight: "800",

              letterSpacing: "-2px"
            }}
          >
            Search Smarter.
            <br />
            Research Faster.
          </h1>


          <p
            style={{
              maxWidth: "800px",

              margin:
                "35px auto 0",

              color: "#94A3B8",

              fontSize:
                "clamp(17px, 2vw, 21px)",

              lineHeight: "1.8"
            }}
          >
            Search millions of research papers,
            generate AI summaries, compare
            publications, identify research gaps,
            and analyze research trends.
          </p>


          {/* SEARCH */}

          <div
            style={{
              width: "100%",

              maxWidth: "700px",

              margin:
                "45px auto 0"
            }}
          >

            <input
              value={query}

              onChange={(e) =>
                setQuery(e.target.value)
              }

              onKeyDown={(e) => {

                if (
                  e.key === "Enter" &&
                  !loading
                ) {

                  handleSearch();

                }

              }}

              placeholder="🔍 Search Research Topic..."

              style={{
                width: "100%",

                padding:
                  "20px 24px",

                boxSizing: "border-box",

                borderRadius: "16px",

                border:
                  "1px solid rgba(255,255,255,0.15)",

                background:
                  "rgba(15,23,42,0.85)",

                color: "white",

                fontSize: "18px",

                outline: "none",

                boxShadow:
                  "0 15px 50px rgba(0,0,0,0.25)"
              }}
            />

          </div>


          {/* BUTTONS */}

          <div
            style={{
              display: "flex",

              justifyContent: "center",

              gap: "18px",

              flexWrap: "wrap",

              marginTop: "28px"
            }}
          >

            <button
              type="button"

              onClick={() =>
                handleSearch()
              }

              disabled={loading}

              style={{
                padding:
                  "16px 34px",

                border: "none",

                borderRadius: "12px",

                background:
                  loading
                    ? "#64748B"
                    : "linear-gradient(135deg,#3B82F6,#6366F1)",

                color: "white",

                fontSize: "17px",

                fontWeight: "700",

                cursor:
                  loading
                    ? "not-allowed"
                    : "pointer",

                boxShadow:
                  "0 12px 35px rgba(59,130,246,0.25)"
              }}
            >

              {loading
                ? "Searching..."
                : "Start Research"}

            </button>


            <button
  onClick={() => {
    setDemoStep(0);
    setDemoOpen(true);
  }}
  style={{
    padding: "16px 35px",
    background: "transparent",
    color: "white",
    border: "1px solid rgba(255,255,255,.2)",
    borderRadius: "12px",
    fontWeight: "600",
    fontSize: "17px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "rgba(59,130,246,0.12)";
    e.currentTarget.style.borderColor = "#3B82F6";
    e.currentTarget.style.transform = "translateY(-2px)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = "transparent";
    e.currentTarget.style.borderColor = "rgba(255,255,255,.2)";
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
  🎬 Watch Demo
</button>

          </div>

        </div>

      </section>


      {/* =====================================================
          LOADING
      ===================================================== */}

      {loading && (
        <LoadingScreen />
      )}


      {/* =====================================================
          RESEARCH RESULTS
      ===================================================== */}

      {result && (

        <section
          id="research-results"

          style={{
            width: "100%",

            background:
              "#020617",

            padding:
              "80px 20px 120px",

            boxSizing: "border-box"
          }}
        >

          <div
            style={{
              width: "100%",

              maxWidth: "1000px",

              margin: "0 auto"
            }}
          >


            {/* RESULTS HEADER */}

            <div
              style={{
                marginBottom: "45px"
              }}
            >

              <div
                style={{
                  color: "#60A5FA",

                  fontSize: "15px",

                  fontWeight: "600",

                  letterSpacing: "2px",

                  marginBottom: "12px"
                }}
              >
                📚 AI RESEARCH ASSISTANT
              </div>


              <h2
                style={{
                  margin: 0,

                  color: "white",

                  fontSize:
                    "clamp(32px,5vw,48px)"
                }}
              >
                Research Results
              </h2>


              <p
                style={{
                  color: "#94A3B8",

                  fontSize: "17px",

                  marginTop: "14px"
                }}
              >
                Results for{" "}

                <strong
                  style={{
                    color: "#60A5FA"
                  }}
                >
                  "{result.query || query}"
                </strong>
              </p>


              <p
                style={{
                  color: "#94A3B8",

                  marginTop: "10px"
                }}
              >
                📄 Number of Papers Found:{" "}

                <strong
                  style={{
                    color: "white"
                  }}
                >
                  {result.papers?.length || 0}
                </strong>
              </p>

            </div>


            {/* =================================================
                PAPERS — ONE BELOW ANOTHER
            ================================================= */}

            <div
              style={{
                display: "flex",

                flexDirection: "column",

                gap: "28px",

                width: "100%"
              }}
            >

              {result.papers?.map(
                (paper, index) => (

                  <div
                    key={
                      paper.url || index
                    }

                    style={{
                      width: "100%"
                    }}
                  >

                    <PaperCard

                      paper={paper}

                      selected={
                        selectedPapers.some(
                          (p) =>
                            p.url === paper.url
                        )
                      }

                      onCompareChange={
                        handleCompareChange
                      }

                      saved={
                        savedPapers.some(
                          (p) =>
                            p.url === paper.url
                        )
                      }

                      onSavePaper={
                        handleSavePaper
                      }

                    />

                  </div>

                )
              )}

            </div>


            {/* =================================================
                NO RESULTS
            ================================================= */}

            {result.papers?.length === 0 && (

              <div
                style={{
                  padding: "70px 20px",

                  textAlign: "center",

                  color: "#94A3B8"
                }}
              >

                <h3
                  style={{
                    color: "white",

                    fontSize: "28px"
                  }}
                >
                  No research papers found
                </h3>

                <p>
                  Try searching for another
                  research topic.
                </p>

              </div>

            )}


            {/* =================================================
                COMPARE BUTTON
            ================================================= */}

            {selectedPapers.length === 2 && (

              <div
                style={{
                  display: "flex",

                  justifyContent: "center",

                  marginTop: "45px"
                }}
              >

                <button
                  type="button"

                  onClick={
                    handleComparison
                  }

                  style={{
                    padding:
                      "17px 34px",

                    border: "none",

                    borderRadius: "12px",

                    background:
                      "linear-gradient(135deg,#2563EB,#7C3AED)",

                    color: "white",

                    fontSize: "17px",

                    fontWeight: "700",

                    cursor: "pointer",

                    boxShadow:
                      "0 12px 35px rgba(37,99,235,0.25)"
                  }}
                >
                  📊 Compare Selected Papers
                </button>

              </div>

            )}


            {/* =================================================
                COMPARISON
            ================================================= */}

            {comparison && (

              <div
                style={{
                  width: "100%",

                  marginTop: "70px"
                }}
              >

                <ComparisonSection
                  comparison={
                    comparison
                  }
                />

              </div>

            )}


            {/* =================================================
                RECOMMENDATIONS
            ================================================= */}

            {result.recommended_topics && (

              <div
                style={{
                  width: "100%",

                  marginTop: "70px"
                }}
              >

                <RecommendationCard
                  topics={
                    result.recommended_topics
                  }
                />

              </div>

            )}


            {/* =================================================
                RESEARCH TRENDS
            ================================================= */}

            {result.trend && (

              <div
                style={{
                  width: "100%",

                  marginTop: "70px"
                }}
              >

                <TrendChart
                  trend={
                    result.trend
                  }
                />

              </div>

            )}


            {/* =================================================
                RESEARCH GAP
            ================================================= */}

            {result.research_gap && (

              <div
                style={{
                  width: "100%",

                  marginTop: "70px"
                }}
              >

                <ResearchGapCard
                  gap={
                    result.research_gap
                  }
                />

              </div>

            )}

          </div>

        </section>

      )}
      {/* =====================================================
          WATCH DEMO MODAL
      ===================================================== */}

      {demoOpen && (

        <div
          style={{
            position: "fixed",
            inset: 0,

            zIndex: 9999,

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            padding: "20px",

            background:
              "rgba(2, 6, 23, 0.82)",

            backdropFilter:
              "blur(12px)",

            WebkitBackdropFilter:
              "blur(12px)"
          }}
        >

          {/* =================================================
              MODAL
          ================================================= */}

          <div
            style={{
              width: "100%",
              maxWidth: "720px",

              maxHeight: "90vh",

              overflowY: "auto",

              position: "relative",

              padding: "35px",

              boxSizing: "border-box",

              borderRadius: "24px",

              background:
                "linear-gradient(145deg, rgba(15,23,42,0.97), rgba(17,24,39,0.94))",

              border:
                "1px solid rgba(255,255,255,0.12)",

              boxShadow:
                "0 30px 100px rgba(0,0,0,0.6)"
            }}
          >

            {/* =================================================
                CLOSE BUTTON
            ================================================= */}

            <button
              type="button"

              onClick={() => {
                setDemoOpen(false);
                setDemoStep(0);
              }}

              style={{
                position: "absolute",

                top: "18px",
                right: "18px",

                width: "38px",
                height: "38px",

                borderRadius: "50%",

                border:
                  "1px solid rgba(255,255,255,0.12)",

                background:
                  "rgba(255,255,255,0.06)",

                color: "#CBD5E1",

                fontSize: "20px",

                cursor: "pointer"
              }}
            >
              ×
            </button>


            {/* =================================================
                HEADER
            ================================================= */}

            <div
              style={{
                textAlign: "center",

                marginBottom: "30px"
              }}
            >

              <div
                style={{
                  fontSize: "42px",

                  marginBottom: "10px"
                }}
              >
                🧠
              </div>


              <h2
                style={{
                  margin: 0,

                  color: "white",

                  fontSize: "30px",

                  fontWeight: "800"
                }}
              >
                ResearchMind
                <span
                  style={{
                    color: "#3B82F6"
                  }}
                >
                  {" "}AI
                </span>
              </h2>


              <p
                style={{
                  color: "#94A3B8",

                  margin:
                    "10px 0 0",

                  fontSize: "15px"
                }}
              >
                See how ResearchMind AI
                transforms your research workflow.
              </p>

            </div>


            {/* =================================================
                DEMO STEPS
            ================================================= */}

            <div
              style={{
                display: "flex",

                flexDirection: "column",

                gap: "12px"
              }}
            >

              {[
                {
                  icon: "🔍",
                  text: "Searching arXiv papers..."
                },

                {
                  icon: "📄",
                  text: "10 research papers found"
                },

                {
                  icon: "🤖",
                  text: "Generating AI summaries..."
                },

                {
                  icon: "⚖️",
                  text: "Comparing papers..."
                },

                {
                  icon: "📈",
                  text: "Analyzing research trends..."
                },

                {
                  icon: "💡",
                  text: "Detecting research gaps..."
                },

                {
                  icon: "📚",
                  text: "Saving papers to your library"
                }
              ].map((step, index) => {

                const completed =
                  demoStep > index;

                const active =
                  demoStep === index;

                return (

                  <div
                    key={index}

                    style={{
                      display: "flex",

                      alignItems: "center",

                      gap: "15px",

                      padding:
                        "15px 18px",

                      borderRadius: "14px",

                      background:
                        active
                          ? "rgba(59,130,246,0.12)"
                          : completed
                            ? "rgba(34,197,94,0.07)"
                            : "rgba(255,255,255,0.035)",

                      border:
                        active
                          ? "1px solid rgba(59,130,246,0.4)"
                          : completed
                            ? "1px solid rgba(34,197,94,0.18)"
                            : "1px solid rgba(255,255,255,0.06)",

                      opacity:
                        demoStep >= index
                          ? 1
                          : 0.42,

                      transition:
                        "all 0.4s ease",

                      boxShadow:
                        active
                          ? "0 0 25px rgba(59,130,246,0.12)"
                          : "none"
                    }}
                  >

                    {/* Icon */}

                    <div
                      style={{
                        width: "42px",
                        height: "42px",

                        flexShrink: 0,

                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",

                        borderRadius: "12px",

                        background:
                          active
                            ? "rgba(59,130,246,0.18)"
                            : "rgba(255,255,255,0.06)",

                        fontSize: "21px"
                      }}
                    >
                      {step.icon}
                    </div>


                    {/* Text */}

                    <div
                      style={{
                        flex: 1,

                        color:
                          active || completed
                            ? "white"
                            : "#94A3B8",

                        fontSize: "16px",

                        fontWeight:
                          active
                            ? "600"
                            : "500"
                      }}
                    >
                      {step.text}
                    </div>


                    {/* Status */}

                    <div
                      style={{
                        width: "28px",
                        height: "28px",

                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",

                        borderRadius: "50%",

                        background:
                          completed
                            ? "rgba(34,197,94,0.15)"
                            : active
                              ? "rgba(59,130,246,0.15)"
                              : "rgba(255,255,255,0.05)",

                        color:
                          completed
                            ? "#4ADE80"
                            : active
                              ? "#60A5FA"
                              : "#64748B",

                        fontSize: "14px",

                        fontWeight: "700"
                      }}
                    >

                      {completed
                        ? "✓"
                        : active
                          ? "..."
                          : "○"}

                    </div>

                  </div>

                );

              })}

            </div>


            {/* =================================================
                PROGRESS BAR
            ================================================= */}

            <div
              style={{
                marginTop: "28px"
              }}
            >

              <div
                style={{
                  display: "flex",

                  justifyContent:
                    "space-between",

                  color: "#64748B",

                  fontSize: "13px",

                  marginBottom: "8px"
                }}
              >

                <span>
                  Demo Progress
                </span>

                <span>
                  {Math.min(
                    demoStep,
                    7
                  )} / 7
                </span>

              </div>


              <div
                style={{
                  height: "7px",

                  width: "100%",

                  borderRadius: "20px",

                  overflow: "hidden",

                  background:
                    "rgba(255,255,255,0.08)"
                }}
              >

                <div
                  style={{
                    height: "100%",

                    width:
                      `${Math.min(
                        (demoStep / 7) * 100,
                        100
                      )}%`,

                    borderRadius: "20px",

                    background:
                      "linear-gradient(90deg,#3B82F6,#8B5CF6)",

                    transition:
                      "width 0.6s ease"
                  }}
                />

              </div>

            </div>


            {/* =================================================
                COMPLETION
            ================================================= */}

            {demoStep >= 7 && (

              <div
                style={{
                  marginTop: "30px",

                  padding: "25px",

                  textAlign: "center",

                  borderRadius: "18px",

                  background:
                    "linear-gradient(135deg, rgba(34,197,94,0.10), rgba(59,130,246,0.08))",

                  border:
                    "1px solid rgba(74,222,128,0.18)"
                }}
              >

                <div
                  style={{
                    width: "65px",
                    height: "65px",

                    margin:
                      "0 auto 15px",

                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    borderRadius: "50%",

                    background:
                      "rgba(34,197,94,0.12)",

                    color: "#4ADE80",

                    fontSize: "32px"
                  }}
                >
                  ✓
                </div>


                <h3
                  style={{
                    color: "white",

                    margin:
                      "0 0 8px",

                    fontSize: "24px"
                  }}
                >
                  Research Complete
                </h3>


                <p
                  style={{
                    color: "#94A3B8",

                    margin:
                      "0 0 20px"
                  }}
                >
                  ResearchMind AI is ready
                  to help with your next topic.
                </p>


                <div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap"
  }}
>

  {/* Try It Yourself */}

  <button
    type="button"

    onClick={() => {

      setDemoOpen(false);
      setDemoStep(0);

      setTimeout(() => {

        const searchInput =
          document.querySelector(
            'input[placeholder="🔍 Search Research Topic..."]'
          );

        if (searchInput) {

          searchInput.focus();

          searchInput.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });

        }

      }, 200);

    }}

    style={{
      padding: "13px 26px",

      border: "none",

      borderRadius: "10px",

      background:
        "linear-gradient(135deg,#3B82F6,#6366F1)",

      color: "white",

      fontWeight: "700",

      fontSize: "15px",

      cursor: "pointer",

      boxShadow:
        "0 8px 25px rgba(59,130,246,0.25)"
    }}
  >
    🚀 Try It Yourself
  </button>


  {/* Close */}

  <button
    type="button"

    onClick={() => {

      setDemoOpen(false);
      setDemoStep(0);

    }}

    style={{
      padding: "13px 26px",

      border:
        "1px solid rgba(255,255,255,0.15)",

      borderRadius: "10px",

      background:
        "rgba(255,255,255,0.05)",

      color: "white",

      fontWeight: "600",

      fontSize: "15px",

      cursor: "pointer"
    }}
  >
    Close Demo
  </button>

</div>

              </div>

            )}

          </div>

        </div>

      )}
    </>

  );

}


export default Hero;