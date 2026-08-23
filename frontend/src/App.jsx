import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Search from "./pages/Search";

import Summarizer from "./pages/Summarizer";
import Compare from "./pages/Compare";
import MyLibrary from "./pages/Library";
import SearchHistory from "./pages/SearchHistory";
import Features from "./pages/Features";
import About from "./pages/About";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/search" element={<Search />} />

<Route path="/summarizer" element={<Summarizer />} />
<Route path="/compare" element={<Compare />} />
<Route path="/library" element={<MyLibrary />} />
<Route
  path="/history"
  element={<SearchHistory />}
/>
<Route path="/features" element={<Features />} />
<Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;