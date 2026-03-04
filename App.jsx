import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contct";
import Footer from "./Components/footer";

function App() {
  return (
    <Router>
      {/* Navbar always visible */}
      <Navbar />

      {/* Routes define which page to render */}
      <Routes>
        <Route path="/" element={<Home />} />        {/* Home page */}
        <Route path="/about" element={<About />} />
        <Route path="/contct" element={<Contact />} />{/* About page */}
      </Routes>
      <Footer />

      {/* Footer always visible */}
     
    </Router>
  );
}

export default App;
