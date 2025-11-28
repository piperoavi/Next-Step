import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import HeroSection from "./Hero";
import PropertiesSection from "./Properties";
import AgentsSection from "./Agent";
import AboutSection from "./Aboutpage";
import Ofertat from "./Ofertat";
import Footer from "./Footer";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <Routes>
          <Route path="/" element={
            <>
              <HeroSection />
              <PropertiesSection />
              <AgentsSection />
              <AboutSection />
            </>
          } />
          <Route path="/ofertat" element={<Ofertat />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}