import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import gsap from "gsap";
import Lenis from "@studio-freight/lenis";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ContactSection from "./pages/Contact";
import Navbar from "./components/Navigation/Navbar";
import FullScreenNav from "./components/Navigation/FullScreenNav";

const App = () => {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth easing
      smooth: true,
    });

    // RAF loop for Lenis + GSAP
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // ✅ Sync Lenis with GSAP's ticker (for scroll-based animations)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    return () => {
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <FullScreenNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<ContactSection />} />
      </Routes>
    </div>
  );
};

export default App;
