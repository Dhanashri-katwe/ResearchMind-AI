import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Stats from "../components/Stats/Stats";
import Features from "../components/Features/Features";

import Footer from "../components/Footer/Footer";


function Home() {

  return (

    <div
      style={{
        minHeight: "100vh",

        background: "#020617",

        color: "white",

        position: "relative",

        overflow: "hidden"
      }}
    >

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <Navbar />


      {/* =====================================================
          FLOATING RESEARCH BACKGROUND
      ===================================================== */}

      <div
        style={{
          position: "fixed",

          inset: 0,

          pointerEvents: "none",

          overflow: "hidden",

          zIndex: 0
        }}
      >

        {/* Research books */}

        <img
          src="/images/research-books.png"

          alt=""

          style={{
            position: "absolute",

            width: "120px",

            left: "2%",

            top: "18%",

            opacity: 0.18,

            filter:
              "drop-shadow(0 10px 25px rgba(59,130,246,0.2))"
          }}
        />


        {/* Open book */}

        <img
          src="/images/open-book-research.png"

          alt=""

          style={{
            position: "absolute",

            width: "180px",

            right: "2%",

            top: "35%",

            opacity: 0.12,

            filter:
              "drop-shadow(0 10px 25px rgba(59,130,246,0.2))"
          }}
        />


        {/* Research team */}

        <img
          src="/images/research-team.png"

          alt=""

          style={{
            position: "absolute",

            width: "130px",

            left: "3%",

            top: "68%",

            opacity: 0.12,

            filter:
              "drop-shadow(0 10px 25px rgba(139,92,246,0.2))"
          }}
        />


        {/* =================================================
            SMALL RESEARCH SYMBOLS
        ================================================= */}

        <span
          style={{
            position: "absolute",

            top: "25%",

            right: "8%",

            fontSize: "28px",

            opacity: 0.18
          }}
        >
          📄
        </span>


        <span
          style={{
            position: "absolute",

            top: "48%",

            left: "10%",

            fontSize: "25px",

            opacity: 0.15
          }}
        >
          🔍
        </span>


        <span
          style={{
            position: "absolute",

            top: "58%",

            right: "7%",

            fontSize: "30px",

            opacity: 0.15
          }}
        >
          📚
        </span>


        <span
          style={{
            position: "absolute",

            top: "75%",

            left: "15%",

            fontSize: "25px",

            opacity: 0.13
          }}
        >
          📝
        </span>


        <span
          style={{
            position: "absolute",

            top: "85%",

            right: "15%",

            fontSize: "28px",

            opacity: 0.14
          }}
        >
          📊
        </span>


        <span
          style={{
            position: "absolute",

            top: "12%",

            left: "22%",

            fontSize: "24px",

            opacity: 0.12
          }}
        >
          💡
        </span>


        <span
          style={{
            position: "absolute",

            top: "45%",

            right: "22%",

            fontSize: "25px",

            opacity: 0.13
          }}
        >
          🔬
        </span>


        <span
          style={{
            position: "absolute",

            top: "82%",

            left: "45%",

            fontSize: "24px",

            opacity: 0.1
          }}
        >
          📖
        </span>


        {/* =================================================
            BACKGROUND GLOWS
        ================================================= */}

        <div
          style={{
            position: "absolute",

            width: "450px",

            height: "450px",

            borderRadius: "50%",

            background:
              "rgba(37,99,235,0.08)",

            filter:
              "blur(120px)",

            left: "-200px",

            top: "30%"
          }}
        />


        <div
          style={{
            position: "absolute",

            width: "500px",

            height: "500px",

            borderRadius: "50%",

            background:
              "rgba(124,58,237,0.07)",

            filter:
              "blur(140px)",

            right: "-220px",

            top: "55%"
          }}
        />


        <div
          style={{
            position: "absolute",

            width: "350px",

            height: "350px",

            borderRadius: "50%",

            background:
              "rgba(59,130,246,0.06)",

            filter:
              "blur(120px)",

            left: "35%",

            top: "75%"
          }}
        />

      </div>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main
        style={{
          position: "relative",

          zIndex: 1,

          width: "100%"
        }}
      >

        <Hero />

        <Stats />

        <Features />

        

      </main>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <div
        style={{
          position: "relative",

          zIndex: 2
        }}
      >

        <Footer />

      </div>

    </div>

  );

}


export default Home;