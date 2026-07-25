"use client";

import FadeIn from "@/components/animations/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import CircularProgress from "@/components/ui/CircularProgress";
import { SKILLS, SKILL_RADAR } from "@/lib/data";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="section-container">
        <FadeIn>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-signal-cyan">
            Skills
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
            Tools I reach for every day.
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <StaggerContainer className="grid grid-cols-2 gap-y-10 sm:grid-cols-4">
            {SKILLS.map((skill) => (
              <StaggerItem key={skill.name} className="flex justify-center">
                <CircularProgress value={skill.value} label={skill.name} size={110} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn direction="left" className="h-[340px] rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={SKILL_RADAR} outerRadius="70%">
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis
                  dataKey="category"
                  tick={{ fill: "#8A93A6", fontSize: 11 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={false}
                  axisLine={false}
                />
                <Radar
                  dataKey="value"
                  stroke="#4F8CFF"
                  fill="#4F8CFF"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
