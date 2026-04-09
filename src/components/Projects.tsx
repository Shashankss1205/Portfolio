"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/lib/data";
import { FiExternalLink, FiGithub } from "react-icons/fi";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group rounded-2xl bg-card border border-card-border p-8 card-hover relative overflow-hidden ${
        project.featured ? "sm:col-span-2 lg:col-span-1" : ""
      }`}
    >
      {project.featured && (
        <div className="absolute top-4 right-4 px-2 py-0.5 text-[10px] font-mono tracking-wider uppercase text-accent border border-accent/20 rounded-full bg-accent/5">
          Featured
        </div>
      )}

      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <h4 className="text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
        {project.title}
      </h4>

      <p className="text-sm text-muted leading-relaxed mb-5">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-xs font-mono rounded-md bg-white/5 text-muted border border-white/5"
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors duration-200"
      >
        <FiGithub size={14} />
        View Source
        <FiExternalLink size={12} />
      </a>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 relative">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-accent mb-3">
            Projects
          </h2>
          <h3 className="text-3xl sm:text-5xl font-bold mb-4">
            Things I&apos;ve <span className="gradient-text">built</span>
          </h3>
          <p className="text-muted mb-12 max-w-xl">
            From knowledge graph engines to OCR pipelines — building tools that solve real problems.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
