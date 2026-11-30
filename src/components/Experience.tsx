"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { experiences } from "@/lib/data";
import { FiChevronDown } from "react-icons/fi";

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [expanded, setExpanded] = useState(index < 3);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative pl-8 pb-12 last:pb-0 group"
    >
      {/* Timeline dot and line */}
      <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-accent/30 border-2 border-accent group-hover:bg-accent transition-colors duration-300" />
      {index < experiences.length - 1 && (
        <div className="absolute left-[5px] top-5 w-[2px] h-full bg-gradient-to-b from-accent/20 to-transparent" />
      )}

      <div className="rounded-2xl bg-card border border-card-border p-6 card-hover">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-4">
            <img src={exp.logo} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain p-1" />
            <div>
              <h4 className="text-lg font-semibold text-foreground">{exp.company}</h4>
              <p className="text-sm text-accent">{exp.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted font-mono shrink-0">
            <span>{exp.location}</span>
            <span className="text-muted/30">|</span>
            <span>{exp.period}</span>
          </div>
        </div>

        <motion.div
          initial={false}
          animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <ul className="space-y-2 mt-3">
            {exp.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-muted leading-relaxed">
                <span className="text-accent mt-1.5 shrink-0">&#9656;</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <button
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="mt-3 flex items-center gap-1 text-xs text-muted hover:text-accent transition-colors"
        >
          {expanded ? "Show less" : "Show more"}
          <FiChevronDown
            className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
            size={12}
          />
        </button>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 relative">
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-accent mb-3">
            Experience
          </h2>
          <h3 className="text-3xl sm:text-5xl font-bold mb-12">
            Where I&apos;ve <span className="gradient-text">worked</span>
          </h3>
        </motion.div>

        <div className="relative">
          {experiences.map((exp, i) => (
            <ExperienceCard key={`${exp.company}-${exp.role}`} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
