"use client";

import { personalInfo } from "@/lib/data";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-muted">
          &copy; {new Date().getFullYear()} Shashank Shekhar Singh. Built with Next.js &amp; Framer Motion.
        </div>
        <div className="flex items-center gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-foreground transition-colors"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-foreground transition-colors"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-muted hover:text-foreground transition-colors"
          >
            <FiMail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
