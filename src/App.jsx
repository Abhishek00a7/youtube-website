import React from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Subjects from "./components/Subjects";
import Videos from "./components/Videos";
import WhyLove from "./components/WhyLove";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

import useScrollReveal from "./hooks/useScrollReveal";

function App() {
  useScrollReveal();

  return (
    <div className="app bg-black">
      <Navbar />

      <div className="reveal">
        <Hero />
      </div>

      <div className="reveal reveal-delay-1">
        <About />
      </div>

      <div className="reveal reveal-delay-2">
        <Subjects />
      </div>

      <div className="reveal reveal-delay-3">
        <Videos />
      </div>

      <div className="reveal reveal-delay-1">
        <WhyLove />
      </div>

      <div className="reveal reveal-delay-2">
        <CTA />
      </div>

      <Footer />
    </div>
  );
}

export default App;
