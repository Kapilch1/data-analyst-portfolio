"use client";

import { useState } from "react";
import PageLoader from "@/components/ui/PageLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import Skills from "@/components/sections/Skills";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <PageLoader onComplete={() => setLoaded(true)} />
      <div style={{ opacity: loaded ? 1 : 0 }} className="transition-opacity duration-700">
        <Navbar />
        <Hero />
        <About />
        <Expertise />
        <Skills />
        <ExperienceTimeline />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
