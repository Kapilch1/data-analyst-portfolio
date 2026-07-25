"use client";

import FadeIn from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { STATS, ABOUT_HIGHLIGHTS } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="section-container">
        <FadeIn>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal-blue">
            About
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            I help teams stop guessing and start deciding.
          </h2>
          <p className="mt-5 max-w-2xl font-body text-muted">
          I'm Kapil Chauhan, a Data Analyst with a Master of Computer Applications (MCA) in Computer Software Engineering from GL Bajaj Institute of Technology and Management and a Bachelor of Computer Applications (BCA) in Computer Software Engineering from Chaudhary Charan Singh (CCS) University.

I specialize in Power BI, SQL, Python, Advanced Excel, Power Query, DAX, ETL, Azure Data Factory, and PySpark, with hands-on experience in building interactive dashboards, automating reports, and transforming raw data into actionable business insights. Currently, I work as a Data Analyst at Udayan Care, helping organizations make data-driven decisions through analytics and business intelligence.
          </p>
        </FadeIn>

        <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.08}>
              <div className="text-center">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  className="font-display text-4xl font-semibold text-gradient sm:text-5xl"
                />
                <p className="mt-2 font-body text-xs uppercase tracking-wide text-muted sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <StaggerContainer className="mt-16 grid gap-6 md:grid-cols-3">
          {ABOUT_HIGHLIGHTS.map((item) => (
            <StaggerItem key={item.title}>
              <GlassCard className="h-full">
                <h3 className="font-display text-lg font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
