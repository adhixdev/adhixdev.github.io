import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Globe, Briefcase, Atom, Music, Palette, Code, GraduationCap } from "lucide-react";
import "./index.css";

const projects = [
  {
    id: 1,
    title: "People-Facing Tech Platform",
    description: "A full-stack web application enabling client interaction and process optimization, built with React, Node.js, and PostgreSQL.",
    tags: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    image: "/placeholder.svg?height=400&width=600&text=Platform",
    github: "#",
    live: "#",
  },
  {
    id: 2,
    title: "Operations Dashboard",
    description: "Interactive dashboard for business analysis and project coordination, featuring real-time data visualization and drag-and-drop workflow builder.",
    tags: ["React", "D3.js", "TypeScript", "REST API"],
    image: "/placeholder.svg?height=400&width=600&text=Dashboard",
    github: "#",
    live: "#",
  },
  {
    id: 3,
    title: "Business Analysis Toolkit",
    description: "A CLI and web tool for extracting insights from academic research, leveraging Python and machine learning for predictive analysis.",
    tags: ["Python", "scikit-learn", "Pandas", "Streamlit"],
    image: "/placeholder.svg?height=400&width=600&text=Toolkit",
    github: "#",
    live: "#",
  },
];

const skills = [
  { name: "React", prof: 92 },
  { name: "Tailwind CSS", prof: 85 },
  { name: "Framer Motion", prof: 78 },
  { name: "Node.js", prof: 70 },
  { name: "Python", prof: 80 },
  { name: "SQL", prof: 88 },
  { name: "Git", prof: 95 },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-12" data-testid="hero">
          <div className="relative w-full max-w-4xl mx-auto text-center opacity-0">
            <motion.div
              className="relative transform transform-gpu"
              style={{transition: "transform 0.2s ease-out"}}
            >
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4 gradient-text">
                Hi, I'm <span className="text-[var(--accent)]">Adithyan Santhakumar</span>
              </h1>
              <p className="text-xl md:text-2xl text-[var(--muted)] max-w-xl mx-auto leading-relaxed">
                Computer Science Graduate | People-Facing Tech & Operations Enthusiast
              </p>
            </motion.div>
          </div>

          {/* CTA Buttons */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-md px-6 py-3 font-medium transition-all duration-200 bg-[var(--accent)] text-[var(--bg)] shadow-lg shadow-[var(--accent)/20]"
            >
              View Projects
            </motion.a>
            <motion.a
              href="mailto:adithyankmr@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-md px-6 py-3 font-medium transition-all duration-200 bg-[var(--bg-elevated)] text-[var(--fg)] border border-[var(--border)]"
            >
              Contact
            </motion.a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="px-6 md:px-12 py-20 md:py-32 opacity-0">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6 gradient-text"
              animate={{ opacity: [0, 1], y: [20, 0] }}
            >
              About Me
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl text-[var(--muted)] leading-relaxed"
              animate={{ opacity: [0, 1], y: [20, 0] }}
              transition={{ delay: 0.1 }}
            >
              Recent Computer Science graduate from Sheffield Hallam University (BSc Hons, 2:1).
              Bridging technical insight with people-focused tech roles, operations, and business analysis.
              I build applications that solve real user problems while maintaining clean, maintainable code.
            </motion.p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              {["linkedin", "github", "email"].map((icon) => (
                <motion.a
                  key={icon}
                  whileHover={{ scale: 1.1, y: -4 }}
                  className="flex items-center gap-2 rounded-full px-4 py-2 bg-[var(--card)] text-[var(--muted)] border border-[var(--border)] transition-all duration-200"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M16 21v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.5m3.5 4.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" />
                    <path d="M8 12l-4-4 4-4m8 8l4-4-4" />
                  </svg>
                  <span className="text-sm font-medium">{icon === "linkedin" ? "LinkedIn" : icon === "github" ? "GitHub" : "Email"}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="px-6 md:px-12 py-20 md:py-32 opacity-0">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6 gradient-text"
              animate={{ opacity: [0, 1], y: [20, 0] }}
            >
              Education
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-[var(--card)] rounded-2xl border border-[var(--border)]">
                <motion.div
                  className="flex items-start gap-3"
                  animate={{ opacity: [0, 1], x: [20, 0] }}
                  transition={{ delay: 0.1 }}
                >
                  <GraduationCap className="text-[var(--accent)] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold">BSc Hons Computer Science (2:1)</h3>
                    <p className="text-[var(--muted)]">Sheffield Hallam University</p>
                  </div>
                </motion.div>
              </div>
              <div className="p-6 bg-[var(--card)] rounded-2xl border border-[var(--border)]">
                <motion.div
                  className="flex items-start gap-3"
                  animate={{ opacity: [0, 1], x: [20, 0] }}
                  transition={{ delay: 0.15 }}
                >
                  <Atom className="text-[var(--accent)] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold">A-Levels</h3>
                    <p className="text-[var(--muted)]">Sheffield College</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Focus Section */}
        <section id="focus" className="px-6 md:px-12 py-20 md:py-32 bg-[var(--bg-elevated)] opacity-0">
          <div className="max-w-2xl mx-auto">
            <motion.h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-6 gradient-text"
              animate={{ opacity: [0, 1], y: [20, 0] }}
            >
              Professional Focus
            </motion.h2>
            <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed mb-8">
              I specialize in building people-facing tech solutions and optimizing business operations.
              My sweet spot is at the intersection of technical implementation and user experience design.
            </p>
            <div className="space-y-3">
              {["People-facing tech roles and client interaction", "Operations and process optimization", "Business analysis and project coordination", "Leveraging academic background for non-technical business contexts"].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 px-4 py-2 rounded-xl bg-[var(--card)] border border-[var(--border)] transition-all duration-200"
                  animate={{
                    opacity: [0, 1],
                    y: [20, 0],
                    transition: { delay: i * 0.05 }
                  }}
                >
                  <Atom className="text-[var(--accent)] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="px-6 md:px-12 py-24 md:py-32 opacity-0">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-8 gradient-text"
              animate={{ opacity: [0, 1], y: [20, 0] }}
            >
              Featured Projects
            </motion.h2>
            <p className="text-lg md:text-xl text-[var(--muted)] mb-12 max-w-2xl">
              Here are some of the projects I've built that best demonstrate my skills in full-stack development,
              data visualization, and business tooling.
            </p>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              animate={{ opacity: [0, 1], y: [20, 0] }}
              transition={{ delay: 0.2 }}
            >
              {projects.map((project) => (
                <motion.a
                  key={project.id}
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    transform: "translateY(-8px) scale(1.02)",
                    boxShadow: "0 20px 40px rgba(0, 212, 170, 0.15)",
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition-all duration-500"
                >
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{height: 250}}
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                    <p className="text-[var(--muted)] line-clamp-2 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-medium bg-[var(--accent)]/10 text-[var(--accent)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <motion.div
                    className="absolute top-3 right-3 flex gap-2"
                    animate={{ opacity: [0, 1], y: [10, 0], transition: { delay: 0.1 } }}
                  >
                    <a href={project.github} className="p-2 rounded-md hover:bg-[var(--accent)]/10 transition-colors" aria-label="GitHub repo">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                        <rect x="3" y="3" width="20" height="20" rx="2" ry="2" />
                        <polygon points="9 9 15 12 9 15" />
                      </svg>
                    </a>
                  </motion.div>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="px-6 md:px-12 py-24 md:py-32 bg-[var(--bg-elevated)] opacity-0">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-12 gradient-text"
              animate={{ opacity: [0, 1], y: [20, 0] }}
            >
              Skills
            </motion.h2>

            <motion.div
              className="grid grid-cols-2 gap-6"
              animate={{ opacity: [0, 1], y: [20, 0] }}
              transition={{ delay: 0.1 }}
            >
              {skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  className="flex flex-col gap-3"
                  animate={{ opacity: [0, 1], x: [20, 0] }}
                  transition={{ delay: 0.15 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[var(--muted)]">{skill.name}</span>
                    <span className="text-sm font-bold" style={{color: 'var(--accent)'}}>{skill.prof}%</span>
                  </div>
                  <div className="w-full bg-[var(--border)] rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-[var(--accent)] rounded-full transition-width duration-1.5"
                      style={{width: `${skill.prof}%`}}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="px-6 md:px-12 py-24 md:py-32 opacity-0">
          <div className="max-w-xl mx-auto text-center">
            <motion.h2
              className="text-4xl md:text-5xl font-bold tracking-tight mb-8 gradient-text"
              animate={{ opacity: [0, 1], y: [20, 0] }}
            >
              Contact
            </motion.h2>
            <p className="text-lg md:text-xl text-[var(--muted)] mb-12 max-w-2xl mx-auto">
              Ready to collaborate or just say hi? I'd love to hear about your next project or opportunity.
            </p>

            <form className="space-y-4 max-w-md mx-auto">
              {["name", "email", "message"].map((field, i) => (
                <motion.div
                  key={field}
                  animate={{ opacity: [0, 1], y: [20, 0] }}
                  transition={{ delay: i * 0.05 }}
                >
                  {field === "name" && (
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full rounded-lg px-4 py-3 bg-[var(--card)] border border-[var(--border)] text-[var(--fg)] placeholder-[var(--muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                  )}
                  {field === "email" && (
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full rounded-lg px-4 py-3 bg-[var(--card)] border border-[var(--border)] text-[var(--fg)] placeholder-[var(--muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                    />
                  )}
                  {field === "message" && (
                    <textarea
                      rows={4}
                      placeholder="Your Message"
                      className="w-full rounded-lg px-4 py-3 bg-[var(--card)] border border-[var(--border)] text-[var(--fg)] placeholder-[var(--muted)] transition-colors focus:border-[var(--accent)] focus:outline-none resize-none"
                    />
                  )}
                </motion.div>
              ))}
              <motion.button
                type="submit"
                className="w-full rounded-md px-6 py-3 font-medium transition-all duration-200 bg-[var(--accent)] text-[var(--bg)] hover:bg-[var(--accent-hover)] focus:outline-none focus:ring-2 focus-ring-[var(--accent)] focus:ring-offset-2"
                animate={{ whileHover: { scale: 1.02 } }}
              >
                Send Message
              </motion.button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 md:px-12 py-8 border-t border-[var(--border)] text-center opacity-0">
          <motion.p
            className="text-[var(--muted)]"
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ delay: 0.2 }}
          >
            © {new Date().getFullYear()} Adithyan Santhakumar. All rights reserved.
          </motion.p>
        </footer>

        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 h-16 bg-[var(--bg)]/80 backdrop-blur-md transition-colors duration-300">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <motion.h1
              className="font-bold text-xl tracking-widest uppercase text-[var(--accent)]"
              animate={{ y: [20, 0], opacity: [0, 1] }}
            >
              Adithyan
            </motion.h1>
            <motion.div
              className="hidden md:flex items-center gap-8"
              animate={{ y: [20, 0], opacity: [0, 1] }}
            >
              <motion.a
                href="#about"
                className="text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                whileHover={{ y: -2 }}
              >
                About
              </motion.a>
              <motion.a
                href="#projects"
                className="text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                whileHover={{ y: -2 }}
              >
                Projects
              </motion.a>
              <motion.a
                href="#skills"
                className="text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                whileHover={{ y: -2 }}
              >
                Skills
              </motion.a>
              <motion.a
                href="#contact"
                className="text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                whileHover={{ y: -2 }}
              >
                Contact
              </motion.a>
            </motion.div>
          </div>
        </nav>
    </div>
  );
}