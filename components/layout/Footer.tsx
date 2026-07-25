"use client";

import { Github, Linkedin, Mail, Twitter, ArrowUp } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/[0.06]">
      <svg
        viewBox="0 0 1440 80"
        className="absolute -top-16 left-0 w-full text-void"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,32 C240,80 480,0 720,24 C960,48 1200,96 1440,40 L1440,80 L0,80 Z"
        />
      </svg>

      <div className="section-container relative flex flex-col items-center gap-6 py-12 text-center">
        <a href="#hero" className="font-display text-lg font-semibold text-white">
          <span className="text-gradient">Data</span>Analyst
          <span className="text-signal-cyan">.</span>
        </a>
        <p className="max-w-md font-body text-sm text-muted">{SITE.tagline}</p>

        <div className="flex items-center gap-3">
          <a
            href={SITE.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full glass text-muted transition-colors hover:text-white"
          >
            <Github size={16} />
          </a>
          <a
            href={SITE.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full glass text-muted transition-colors hover:text-white"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={SITE.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="flex h-10 w-10 items-center justify-center rounded-full glass text-muted transition-colors hover:text-white"
          >
            <Twitter size={16} />
          </a>
          <a
            href={`mailto:${SITE.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full glass text-muted transition-colors hover:text-white"
          >
            <Mail size={16} />
          </a>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 font-body text-xs text-muted transition-colors hover:text-white"
        >
          Back to top <ArrowUp size={12} />
        </button>

        <p className="font-mono text-[11px] text-muted/70">
          © {new Date().getFullYear()} {SITE.name}. Built with Next.js, Tailwind & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
