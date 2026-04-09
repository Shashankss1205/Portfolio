"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personalInfo } from "@/lib/data";
import { FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-accent/[0.03] to-transparent" />
      <div className="mx-auto max-w-4xl px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-accent mb-3">
            Contact
          </h2>
          <h3 className="text-3xl sm:text-5xl font-bold mb-6">
            Let&apos;s <span className="gradient-text">connect</span>
          </h3>
          <p className="text-muted max-w-lg mx-auto mb-12">
            Interested in collaborating, have an ML idea, or just want to say hi?
            I&apos;m always open to interesting conversations and opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid sm:grid-cols-2 gap-6 mb-12"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="group flex items-center gap-4 p-6 rounded-2xl bg-card border border-card-border card-hover"
          >
            <div className="p-3 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
              <FiMail className="text-accent" size={20} />
            </div>
            <div>
              <div className="text-sm text-muted">Email</div>
              <div className="text-foreground font-medium text-sm sm:text-base break-all">
                {personalInfo.email}
              </div>
            </div>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-6 rounded-2xl bg-card border border-card-border card-hover"
          >
            <div className="p-3 rounded-xl bg-blue-400/10 group-hover:bg-blue-400/20 transition-colors">
              <FiLinkedin className="text-blue-400" size={20} />
            </div>
            <div>
              <div className="text-sm text-muted">LinkedIn</div>
              <div className="text-foreground font-medium">Shashank Shekhar Singh</div>
            </div>
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-6 rounded-2xl bg-card border border-card-border card-hover"
          >
            <div className="p-3 rounded-xl bg-white/10 group-hover:bg-white/15 transition-colors">
              <FiGithub className="text-foreground" size={20} />
            </div>
            <div>
              <div className="text-sm text-muted">GitHub</div>
              <div className="text-foreground font-medium">@Shashankss1205</div>
            </div>
          </a>

          <div className="flex items-center gap-4 p-6 rounded-2xl bg-card border border-card-border">
            <div className="p-3 rounded-xl bg-emerald-400/10">
              <FiMapPin className="text-emerald-400" size={20} />
            </div>
            <div>
              <div className="text-sm text-muted">Location</div>
              <div className="text-foreground font-medium">{personalInfo.location}</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium rounded-full bg-gradient-to-r from-accent to-accent-2 text-black hover:opacity-90 transition-opacity duration-300 glow"
          >
            <FiMail size={18} />
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
